local actors = require("actors")
local contract = require("contract")
local funcs = require("funcs")
local security = require("security")
local sql = require("sql")
local storage = require("storage")
local test = require("test")
local types = require("types")
local uuid = require("uuid")
local writer = require("writer")
local channel = require("channel")
local time = require("time")

type Map = { [string]: unknown }

-- The applied schema a storage call works against, loaded at the call.
local function applied(handle: sql.DB | sql.Transaction, crm_id: string): storage.Schema
    return assert(storage.load_schema(handle, crm_id))
end

local function setup(): (string, any, any)
    local crm_id = uuid.v7()
    local actor = actors.make(uuid.v4())
    local scope = assert(security.new_scope({ assert(security.policy("app:user")) }))
    local threads = assert(contract.get(types.THREADS)):with_actor(actor):with_scope(scope):open()
    local _, thread_err = threads:ensure_thread({
        component_id = crm_id, impl_id = types.CRM_IMPL, thread_class = types.THREAD_CLASS,
    })
    test.is_nil(thread_err)
    local db = assert(sql.get(types.db_id())) :: sql.DB
    local _, schema_err = storage.ensure(db, db:type(), crm_id, {
        version = "raw-v1",
        objects = { { id = "entity", type = "entity", label = "Entity", plural = "Entities" } },
        attributes = {
            { id = "name", object_type = "entity", attr = "name", data_type = "text", config = {} },
            { id = "email", object_type = "entity", attr = "email", data_type = "email", config = { alias = "email" } },
        },
        pipelines = {}, views = {}, policies = {}, merge_config = {},
    })
    db:release()
    test.is_nil(schema_err)
    return crm_id, funcs.new():with_actor(actor):with_scope(scope), threads
end

local function define_tests()
    test.describe("CRM durable read after write", function()
        test.it("Resolve Block returns a committed checkpoint for creates and updates", function()
            local crm_id, execute = setup()
            local record_id = nil
            for index = 1, 2 do
                local output, err = execute:call("kickside.crm.resolution:block_resolve", {
                    config = { crm_id = crm_id },
                    input = { object_type = "entity", match = { alias_type = "email", alias_value = "block@northwind.example" },
                        values = { name = "Resolved " .. tostring(index) } },
                })
                test.is_nil(err)
                test.not_nil(output)
                local result = output :: Map
                test.eq(result.created, index == 1)
                local record = result.record :: Map
                if record_id then test.eq(record.record_id, record_id) end
                record_id = record.record_id
                local checkpoint = result.checkpoint :: Map
                test.not_nil(checkpoint, "Resolve Block lacks projection checkpoint")
                local receipt = result.receipt :: Map
                test.eq(checkpoint.crm_id, crm_id)
                test.eq(checkpoint.appended_seq, receipt.appended_seq)
                test.eq(checkpoint.target_seq, receipt.appended_seq)
                test.eq(checkpoint.last_seq, checkpoint.projected_seq)
                test.is_true(tonumber(checkpoint.projected_seq) >= tonumber(receipt.appended_seq))
                local db = assert(sql.get(types.db_id())) :: sql.DB
                local persisted, read_err = storage.get(db, applied(db, crm_id), "entity", tostring(record_id))
                db:release()
                test.is_nil(read_err)
                test.eq(((persisted :: Map).values :: Map).name, "Resolved " .. tostring(index))
            end
        end)

        test.it("creates then immediately applies 40 times with background projection initially parked", function()
            local crm_id, execute = setup()
            local result, err = execute:call("app:crm_read_after_write_probe", {
                crm_id = crm_id, prefix = "parked", park = true, iterations = 40,
            })
            test.is_nil(err)
            test.eq((result :: Map).ok, true, tostring((result :: Map).error))
        end)

        -- A read with no append sequence reports the cursor's integer position, so a
        -- Resolve that wrote nothing still fills its integer checkpoint fields.
        test.it("reports an integer committed position for a wait with no sequence", function()
            local crm_id, execute = setup()
            local wrote, write_err = execute:call("app:crm_read_after_write_probe", {
                crm_id = crm_id, prefix = "position", iterations = 1,
            })
            test.is_nil(write_err)
            test.eq((wrote :: Map).ok, true, tostring((wrote :: Map).error))
            local result, err = execute:call("app:crm_read_after_write_probe", {
                crm_id = crm_id, wait_deadline = time.now():add("30s"):format_rfc3339(),
            })
            test.is_nil(err)
            test.eq((result :: Map).ok, true, tostring((result :: Map).error))
            local last_seq = (result :: Map).last_seq
            test.is_true(type(last_seq) == "number" and (last_seq :: number) % 1 == 0, tostring(last_seq))
            test.is_true((last_seq :: number) >= 2, tostring(last_seq))
        end)

        -- A slot disabled after a deterministic failure is one Core does not wake for
        -- any waiter. The wait ends at the caller's deadline with a retryable error.
        test.it("ends the wait at the deadline with a retryable error when the slot is disabled", function()
            local crm_id, execute, threads = setup()
            local db = assert(sql.get(types.db_id())) :: sql.DB
            local parked, park_err = db:query([[UPDATE kickside_job SET wake_enabled = FALSE, scheduled_at = NULL
                WHERE id = (SELECT job_id FROM kickside_projection_cursor WHERE thread_id = $1)
                    AND status = 'pending' RETURNING id]], { crm_id })
            db:release()
            test.is_nil(park_err)
            test.eq(#(parked :: { any }), 1)
            local _, append_err = threads:append_events({ thread_id = crm_id, events = { {
                type = types.EVENTS.RECORD_CREATED,
                body = { record_id = "disabled", object_type = "entity", values = { name = "disabled" } },
            } } })
            test.is_nil(append_err)
            local started = time.now()
            local result, err = execute:call("app:crm_read_after_write_probe", {
                crm_id = crm_id, wait_deadline = started:add("1s"):format_rfc3339(),
            })
            test.is_nil(err)
            local waited = time.now():sub(started):milliseconds()
            test.eq((result :: Map).ok, false)
            test.eq((result :: Map).kind, errors.UNAVAILABLE, tostring((result :: Map).error))
            test.eq((result :: Map).retryable, true)
            test.is_true(waited < 10000, "waited " .. tostring(waited) .. "ms")
        end)

        test.it("refuses success when the projection cannot commit the appended create", function()
            local crm_id, execute = setup()
            local db = assert(sql.get(types.db_id())) :: sql.DB
            local _, pause_err = db:execute("UPDATE kickside_projection_cursor SET status = 'paused' WHERE thread_id = $1", { crm_id })
            test.is_nil(pause_err)
            local result, err = execute:call("app:writer_probe", {
                crm_id = crm_id,
                commands = { { type = types.EVENTS.RECORD_CREATED,
                    body = { record_id = "blocked", object_type = "entity", values = { name = "blocked" } } } },
            })
            test.is_nil(err)
            test.eq((result :: Map).ok, false)
            test.is_true(tostring((result :: Map).error):find("projection", 1, true) ~= nil)
            local rows, query_err = db:query("SELECT COUNT(*) AS count FROM kickside_event WHERE thread_id = $1", { crm_id })
            test.is_nil(query_err)
            test.eq(tonumber(rows[1].count), 1)
            db:release()
        end)

        test.it("returns a retryable error if Core resumes after reporting an inactive cursor", function()
            local crm_id, execute, threads = setup()
            local cursor = { thread_id = crm_id, kind = types.PROJECTION_KIND }
            local paused, pause_err = threads:pause_projection(cursor)
            test.is_nil(pause_err)
            test.eq(paused.status, "paused")
            local command = {
                type = types.EVENTS.RECORD_CREATED,
                body = { record_id = "resumed", object_type = "entity", values = { name = "resumed" },
                    occurred_at = types.now() },
                external = { external_source = "crm_resume_test", external_id = "resumed", external_version = "1" },
            }
            local append, append_err = threads:append_events({ thread_id = crm_id, events = { command } })
            test.is_nil(append_err)
            test.is_true(type(append.token) == "string")

            local observed_inactive, read_active = false, false
            local adapter = {
                observe_projection = function(_self: unknown, request: Map): (unknown?, unknown?)
                    return threads:observe_projection(request)
                end,
                await_projection = function(_self: unknown, request: Map): (unknown?, unknown?)
                    local waited, wait_err = threads:await_projection(request)
                    test.is_nil(waited)
                    test.is_true(errors.is(wait_err, errors.CONFLICT), tostring(wait_err))
                    test.eq((wait_err:details() :: Map).reason, "cursor_inactive")
                    observed_inactive = true
                    local resumed, resume_err = threads:resume_projection(cursor)
                    test.is_nil(resume_err)
                    test.eq(resumed.status, "active")
                    return waited, wait_err
                end,
                get_projection_cursor = function(_self: unknown, request: Map): (unknown?, unknown?)
                    local snapshot, read_err = threads:get_projection_cursor(request)
                    test.is_nil(read_err)
                    test.eq(snapshot.cursor.status, "active")
                    read_active = true
                    return snapshot, read_err
                end,
            }
            local result, err = writer._catch_up_for_test(adapter, crm_id, 1, nil, append.token)
            test.is_true(observed_inactive)
            test.is_true(read_active)
            test.is_nil(result)
            test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
            test.is_true((err :: error):retryable(), tostring(err))

            local executor = execute:with_context({ runtime_type = "automation", run_id = "crm-resume-test" })
            local retry, retry_err = executor:call("app:writer_probe", { crm_id = crm_id, commands = { command } })
            test.is_nil(retry_err)
            local replay = retry :: Map
            test.eq(replay.ok, true, tostring(replay.error))
            test.eq((replay.result :: Map).duplicates, 1)
            local db = assert(sql.get(types.db_id())) :: sql.DB
            local rows, count_err = db:query("SELECT COUNT(*) AS count FROM kickside_event WHERE thread_id = $1", { crm_id })
            local record, read_err = storage.get(db, applied(db, crm_id), "entity", "resumed")
            db:release()
            test.is_nil(count_err)
            test.eq(tonumber(rows[1].count), 1)
            test.is_nil(read_err)
            test.eq(((record :: Map).values :: Map).name, "resumed")
        end)

        test.it("creates then immediately applies under eight concurrent writers, 320 records", function()
            local crm_id, execute = setup()
            local pending: { any } = {}
            for worker = 1, 8 do
                local cmd, err = execute:async("app:crm_read_after_write_probe", {
                    crm_id = crm_id, prefix = "worker:" .. tostring(worker), iterations = 40,
                })
                test.is_nil(err)
                pending[#pending + 1] = cmd
            end
            for _, cmd in ipairs(pending) do
                local response = cmd:response()
                local deadline = time.after("90s")
                local selected = channel.select({ response:case_receive(), deadline:case_receive() })
                test.is_false(selected.channel == deadline, "concurrent writer timed out")
                local payload, err = cmd:result()
                test.is_nil(err)
                local result = payload:data()
                test.eq((result :: Map).ok, true, tostring((result :: Map).error))
            end
        end)
    end)
end

return { run = test.run_cases(define_tests) }
