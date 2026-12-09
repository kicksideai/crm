-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- record.files / record.file_image (ATN-98) through the registered functions a
-- module without a CRM dependency calls, on a real CRM, uploads store and the
-- test provider's attachment.fetcher declaration.
local channel = require("channel")
local contract = require("contract")
local actors = require("actors")
local funcs = require("funcs")
local json = require("json")
local registry = require("registry")
local security = require("security")
local sql = require("sql")
local test = require("test")
local time = require("time")
local uuid = require("uuid")
local trusted_reader = require("trusted_reader")

type Map = { [string]: unknown }
type Executor = { async: any, call: (self: Executor, target: string, input: Map) -> (unknown?, unknown?) }

local CREATE = "app:create_probe"
local SCHEMA = "app:schema_probe"
local WRITER = "app:writer_probe"
local TOOLS = "kickside.crm.traits:"

local function map(value: unknown): Map return type(value) == "table" and value :: Map or {} end
local function list(value: unknown): { unknown } return type(value) == "table" and value :: { unknown } or {} end

local function executor(): Executor
    local scope = assert(security.new_scope({ assert(security.policy("app:user")) }))
    return funcs.new():with_actor(actors.make(uuid.v4())):with_scope(scope) :: Executor
end

local function declaration(provider: string?): Map
    return {
        version = "record-files-v1",
        objects = { { id = "person", type = "person", label = "Contact", plural = "Contacts" } },
        attributes = {
            { id = "person-name", object_type = "person", attr = "name", data_type = "text", config = {} },
            { id = "person-files", object_type = "person", attr = "file_url", data_type = "text",
                config = { attachment = { provider = provider or "test" } } },
        },
        pipelines = {}, views = {}, policies = {}, merge_config = {},
    }
end

local function call(execute: Executor, tool: string, input: Map): Map
    local raw, err = execute:call(TOOLS .. tool, input)
    test.is_nil(err, tostring(err))
    return map(raw)
end

-- fixture(provider?) -> executor, crm_id, record_id of a person whose file_url
-- holds "11;22", the field marked for provider (default "test").
local function fixture(provider: string?): (Executor, string, string)
    local execute = executor()
    local created, err = execute:call(CREATE, { title = "Files", idempotency_key = uuid.v4() })
    test.is_nil(err, tostring(err))
    local crm_id = tostring(map(created).component_id)
    local _, schema_err = execute:call(SCHEMA, { crm_id = crm_id, operation = "apply", declaration = declaration(provider) })
    test.is_nil(schema_err, tostring(schema_err))
    local person = call(execute, "create_record", { crm_id = crm_id, object_type = "person",
        values = { name = "Ada", file_url = "11; 22" } })
    test.eq(person.success, true, tostring(person.error))
    return execute, crm_id, tostring(person.record_id)
end

local SINK = "kickside.crm.files:attachments_write"
local ON_COMPLETE = "kickside.crm.files:on_upload_complete"
local BACKFILL = "kickside.crm.files:backfill"
local READ_REFERENCES = "kickside.crm.read:references"

-- deliver(...) -- as kickside.sync delivers: sink_op is the source item's op,
-- upsert or delete (kickside/platform/sync/src/round/consumer.lua).
-- component_id names the provider connection the files are fetched through.
local function deliver(execute: Executor, crm_id: string, record_id: string, sink_op: string?, component_id: string?): Map
    local raw, err = execute:call(SINK, { config = { crm_id = crm_id, component_id = component_id },
        sink_op = sink_op or "upsert", input = { record_id = "crm:" .. record_id } })
    test.is_nil(err, tostring(err))
    return map(raw)
end

local function files_of(execute: Executor, crm_id: string, record_id: string): { Map }
    local answer = call(execute, "record.files", { crm_id = crm_id, record_ref = record_id })
    test.eq(answer.success, true, tostring(answer.error))
    local out: { Map } = {}
    for _, file in ipairs(list(answer.files)) do out[#out + 1] = map(file) end
    return out
end

-- ready_upload(...) -> the upload id of ref "11" once its download settled.
local function ready_upload(execute: Executor, crm_id: string, record_id: string): string
    deliver(execute, crm_id, record_id)
    for _ = 1, 100 do
        local first = files_of(execute, crm_id, record_id)[1]
        if first.status == "ready" then return tostring(first.upload_id) end
        time.sleep("50ms")
    end
    error("ref 11 never became ready")
end

local function concurrent_deliver(execute: Executor, crm_id: string, record_id: string)
    local pending: { any } = {}
    for _ = 1, 2 do
        local cmd, err = execute:async(SINK, { config = { crm_id = crm_id }, sink_op = "upsert",
            input = { record_id = record_id } })
        test.is_nil(err, tostring(err))
        pending[#pending + 1] = cmd
    end
    for _, cmd in ipairs(pending) do
        local response = cmd:response()
        local deadline = time.after("60s")
        local selected = channel.select({ response:case_receive(), deadline:case_receive() })
        test.eq(selected.channel, response, "delivery times out")
        local payload, err = cmd:result()
        test.is_nil(err, tostring(err))
        test.eq(map(payload:data()).success, true)
    end
end

-- edge_to(...) -> the attrs of the record's active attachment edge to the upload.
local function edge_to(execute: Executor, crm_id: string, record_id: string, upload_id: string): Map
    local raw, err = execute:call(READ_REFERENCES, { crm_id = crm_id, from_ref = "crm:" .. record_id, include_inactive = false })
    test.is_nil(err, tostring(err))
    for _, row in ipairs(list(map(raw).rows)) do
        local edge = map(row)
        if edge.to_ref == "file:" .. upload_id then return map(edge.attrs) end
    end
    return {}
end

-- edges_of(...) -> every attachment edge of the record, inactive ones too, as
-- { upload_id, active, attrs }.
local function edges_of(execute: Executor, crm_id: string, record_id: string): { Map }
    local raw, err = execute:call(READ_REFERENCES, { crm_id = crm_id, from_ref = "crm:" .. record_id, include_inactive = true })
    test.is_nil(err, tostring(err))
    local out: { Map } = {}
    for _, row in ipairs(list(map(raw).rows)) do
        local edge = map(row)
        if edge.edge_type == "attachment" then
            out[#out + 1] = { upload_id = tostring(edge.to_ref):sub(6), active = edge.active, attrs = map(edge.attrs) }
        end
    end
    return out
end

local function linked_events(crm_id: string, upload_id: string): { Map }
    local db = assert(sql.get("app:db"))
    local rows, err = db:query("SELECT body FROM kickside_event WHERE thread_id = $1 AND type = $2 ORDER BY seq",
        { crm_id, "kickside.crm.events:reference.linked" })
    db:release()
    test.is_nil(err, tostring(err))
    local out: { Map } = {}
    for _, row in ipairs(rows or {}) do
        local body = type(row.body) == "string" and map(json.decode(row.body)) or map(row.body)
        if body.to_ref == "file:" .. upload_id then out[#out + 1] = body end
    end
    return out
end

-- plant(...) -> the upload id of an attachment edge for ref "11" written as is.
local function plant(execute: Executor, crm_id: string, record_id: string, attrs: Map): string
    local upload_id = uuid.v4()
    local linked, err = execute:call(WRITER, { link_ref = true, crm_id = crm_id,
        from_ref = "crm:" .. record_id, edge_type = "attachment", to_ref = "file:" .. upload_id, attrs = attrs })
    test.is_nil(err, tostring(err))
    test.eq(map(linked).ok, true, tostring(map(linked).error))
    return upload_id
end

-- ref_11(edges, upload_id) -> the old edge to upload_id and the other edges of ref "11".
local function ref_11(edges: { Map }, upload_id: string): (Map, { Map })
    local old: Map = {}
    local others: { Map } = {}
    for _, edge in ipairs(edges) do
        if edge.upload_id == upload_id then old = edge
        elseif map(edge.attrs).ref == "11" then others[#others + 1] = edge end
    end
    return old, others
end

-- reader_of(crm_id, mask) -> an executor and its actor for a new user who
-- holds mask on the CRM (0: none), and nothing on anyone's uploads.
local function reader_of(crm_id: string, mask: integer): (Executor, any)
    local actor = actors.make(uuid.v4())
    if mask > 0 then
        local db = assert(sql.get("app:db"))
        local _, err = db:execute([[INSERT INTO kickside_component_access(access_id,subject_id,subject_type,component_id,
            source_component_id,access_mask,created_at) VALUES($1,$2,'user',$3,$4,$5,CURRENT_TIMESTAMP)]],
            { uuid.v7(), actor:id(), crm_id, crm_id, mask })
        db:release()
        test.is_nil(err, tostring(err))
    end
    local scope = assert(security.new_scope({ assert(security.policy("app:user")) }))
    return funcs.new():with_actor(actor):with_scope(scope) :: Executor, actor
end

-- bytes_as(actor, upload_id) -> the original bytes of an upload as uploads
-- serves them to actor, or its refusal.
local function bytes_as(actor: any, upload_id: string): (string?, unknown?)
    local scope = assert(security.new_scope({ assert(security.policy("app:user")) }))
    local provider, err = assert(contract.get("kickside.contract:content_provider")):with_actor(actor)
        :with_scope(scope):with_context({ upload_id = upload_id }):open("kickside.uploads:content_provider")
    if err then return nil, err end
    local raw, raw_err = provider:get_content({ format = "raw" })
    if raw_err then return nil, raw_err end
    return tostring(map(raw).content), nil
end

-- shared_of(...) -> the CRM's own copy of the upload, once the completion
-- callback wrote it on the edge.
local function shared_of(execute: Executor, crm_id: string, record_id: string, upload_id: string): string
    for _ = 1, 100 do
        local asset = edge_to(execute, crm_id, record_id, upload_id).asset_id
        if type(asset) == "string" and asset ~= "" then return asset end
        time.sleep("50ms")
    end
    error("the CRM kept no copy of upload " .. upload_id)
end

local RETENTION = "kickside.crm.files:asset_retention"

-- collect(crm_id) -- the reservation leases of the CRM's copies run out, then
-- the CRM's retention runs as Core runs it.
local function collect(execute: Executor, crm_id: string)
    local db = assert(sql.get("app:db"))
    local _, err = db:execute("UPDATE kickside_crm_file_asset SET lease_until = $1 WHERE crm_id = $2",
        { "2000-01-01T00:00:00Z", crm_id })
    db:release()
    test.is_nil(err, tostring(err))
    local raw, run_err = execute:call(RETENTION, {})
    test.is_nil(run_err, tostring(run_err))
    test.eq(map(raw).success, true, tostring(map(raw).error))
end

local function delete_record(execute: Executor, crm_id: string, record_id: string)
    local raw, err = execute:call(WRITER, { crm_id = crm_id, commands = {
        { type = "kickside.crm.events:record.deleted", body = { record_id = record_id, object_type = "person" } } } })
    test.is_nil(err, tostring(err))
    test.eq(map(raw).ok, true, tostring(map(raw).error))
end

local function define_tests()
    test.describe("CRM record file downloads", function()
        test.it("reads the upload outcome despite a stale pre-ingest failure", function()
            local execute, crm_id, record_id = fixture()
            local upload_id = ready_upload(execute, crm_id, record_id)
            local result, err = execute:call(WRITER, { link_ref = true, crm_id = crm_id,
                from_ref = "crm:" .. record_id, edge_type = "attachment", to_ref = "file:" .. upload_id,
                attrs = { provider = "test", ref = "11", attempt = 1,
                    error = "no_access", error_detail = "file access denied" } })
            test.is_nil(err, tostring(err))
            test.eq(map(result).ok, true)
            for _ = 1, 100 do
                local file = files_of(execute, crm_id, record_id)[1]
                if file.status == "ready" then
                    test.is_nil(file.error)
                    test.eq(file.text, "file 11")
                    return
                end
                time.sleep("50ms")
            end
            error("the stale delivery hides the completed upload")
        end)

        test.it("fetches every file through the provider connection the destination names", function()
            local execute, crm_id, record_id = fixture()
            test.eq(deliver(execute, crm_id, record_id, "upsert", "connection-a").result, "updated")
            for _ = 1, 100 do
                local downloaded = files_of(execute, crm_id, record_id)
                if downloaded[1].status == "ready" and downloaded[2].status == "ready" then
                    test.eq(downloaded[1].text, "file 11 via connection-a")
                    test.eq(downloaded[2].text, "file 22 via connection-a")
                    return
                end
                time.sleep("50ms")
            end
            error("the files never became ready")
        end)

        test.it("admits one upload per ref under concurrent deliveries", function()
            local execute, crm_id, record_id = fixture()
            concurrent_deliver(execute, crm_id, record_id)
            test.eq(#edges_of(execute, crm_id, record_id), 2)
            local db = assert(sql.get("app:db"))
            local rows, query_err = db:query("SELECT uuid FROM kickside_uploads WHERE metadata LIKE $1", { "%" .. crm_id .. "%" })
            db:release()
            test.is_nil(query_err, tostring(query_err))
            test.eq(#(rows or {}), 2)
            for _ = 1, 100 do
                local out = files_of(execute, crm_id, record_id)
                if out[1].status == "ready" and out[2].status == "ready" then
                    for _, file in ipairs(out) do
                        test.eq(file.upload_id, (uuid.v5("6ba7b811-9dad-11d1-80b4-00c04fd430c8",
                            table.concat({ crm_id, record_id, "test", tostring(file.ref), "1" }, "\0"))))
                    end
                    for _, edge in ipairs(edges_of(execute, crm_id, record_id)) do
                        test.is_nil(map(edge.attrs).status)
                        test.is_nil(map(edge.attrs).error)
                    end
                    return
                end
                time.sleep("50ms")
            end
            error("concurrent uploads never become ready")
        end)

        test.it("retries a failed upload once and ignores its late callbacks and edges", function()
            local execute, crm_id, record_id = fixture()
            local old_id = ready_upload(execute, crm_id, record_id)
            local db = assert(sql.get("app:db"))
            local _, update_err = db:execute("UPDATE kickside_uploads SET storage_state = 'failed' WHERE uuid = $1", { old_id })
            db:release()
            test.is_nil(update_err, tostring(update_err))
            test.eq(files_of(execute, crm_id, record_id)[1].error, "conversion_failed")
            concurrent_deliver(execute, crm_id, record_id)
            local newest = files_of(execute, crm_id, record_id)[1]
            test.eq(newest.upload_id ~= old_id, true)
            local new_id = newest.upload_id
            test.eq(new_id, (uuid.v5("6ba7b811-9dad-11d1-80b4-00c04fd430c8",
                table.concat({ crm_id, record_id, "test", "11", "2" }, "\0"))))
            local old, others = ref_11(edges_of(execute, crm_id, record_id), old_id)
            test.eq(old.active, false)
            test.eq(#others, 1)
            test.eq(map(others[1].attrs).attempt, 2)
            for _, status in ipairs({ "completed", "error", "completed" }) do
                local answer, err = execute:call(ON_COMPLETE, { upload_id = old_id, status = status,
                    params = { crm_id = crm_id, record_id = record_id, upload_id = old_id,
                        attrs = { provider = "test", ref = "11", attempt = 1 } } })
                test.is_nil(err, tostring(err))
                test.eq(map(answer).changed, true)
                test.eq(files_of(execute, crm_id, record_id)[1].upload_id, new_id)
            end
            -- A stale delivery can relink its own identity, never the newer one.
            local linked, link_err = execute:call(WRITER, { link_ref = true, crm_id = crm_id,
                from_ref = "crm:" .. record_id, edge_type = "attachment", to_ref = "file:" .. old_id,
                attrs = { provider = "test", ref = "11", attempt = 1, status = "ready" } })
            test.is_nil(link_err, tostring(link_err))
            test.eq(map(linked).ok, true)
            test.eq(files_of(execute, crm_id, record_id)[1].upload_id, new_id)
            for _, tool in ipairs({ "record.file_image", "record.file_url" }) do
                local answer = call(execute, tool, { crm_id = crm_id, record_ref = record_id, upload_id = old_id })
                test.eq(answer.success, false)
                test.eq(tostring(answer.error):find("not a file of this record", 1, true) ~= nil, true)
            end
            deliver(execute, crm_id, record_id)
            local retired = ref_11(edges_of(execute, crm_id, record_id), old_id)
            test.eq(retired.active, false)
            local upload_db = assert(sql.get("app:db"))
            local rows, query_err = upload_db:query("SELECT uuid FROM kickside_uploads WHERE metadata LIKE $1",
                { "%" .. crm_id .. "%" })
            upload_db:release()
            test.is_nil(query_err, tostring(query_err))
            test.eq(#(rows or {}), 3, "two initial uploads and one retry")
            local retired_new, retire_err = execute:call(WRITER, { link_ref = true, crm_id = crm_id,
                from_ref = "crm:" .. record_id, edge_type = "attachment", to_ref = "file:" .. tostring(new_id),
                attrs = { provider = "test", ref = "11", attempt = 2 }, active = false })
            test.is_nil(retire_err, tostring(retire_err))
            test.eq(map(retired_new).ok, true)
            local stale_old, stale_err = execute:call(WRITER, { link_ref = true, crm_id = crm_id,
                from_ref = "crm:" .. record_id, edge_type = "attachment", to_ref = "file:" .. old_id,
                attrs = { provider = "test", ref = "11", attempt = 1, status = "ready" } })
            test.is_nil(stale_err, tostring(stale_err))
            test.eq(map(stale_old).ok, true)
            local hidden = files_of(execute, crm_id, record_id)[1]
            test.eq(hidden.status, "pending")
            test.is_nil(hidden.upload_id)
            deliver(execute, crm_id, record_id)
            local latest = files_of(execute, crm_id, record_id)[1]
            test.eq(latest.upload_id, (uuid.v5("6ba7b811-9dad-11d1-80b4-00c04fd430c8",
                table.concat({ crm_id, record_id, "test", "11", "3" }, "\0"))))
        end)

        test.it("refuses an unrelated caller's backfill even when no download is needed", function()
            local _, crm_id = fixture()
            local result, err = executor():call(BACKFILL, { crm_id = crm_id, object_type = "absent" })
            test.is_nil(result)
            test.not_nil(err)
        end)

        test.it("refuses an unrelated caller's delivery before creating uploads", function()
            local _, crm_id, record_id = fixture()
            local result = deliver(executor(), crm_id, record_id)
            local db = assert(sql.get("app:db"))
            local rows, query_err = db:query("SELECT uuid FROM kickside_uploads WHERE metadata LIKE $1", { "%" .. crm_id .. "%" })
            db:release()
            test.is_nil(query_err, tostring(query_err))
            test.eq(#(rows or {}), 0)
            test.eq(result.success, false)
            test.eq(map(result.error).code, "permission_denied")
        end)

        -- The real uploads pipeline owns the state returned by record.files.
        test.it("downloads each promised file once", function()
            local execute, crm_id, record_id = fixture()
            local first = deliver(execute, crm_id, record_id)
            test.eq(first.success, true, tostring(map(first.error).message))
            test.eq(first.result, "updated")

            local downloaded = files_of(execute, crm_id, record_id)
            test.eq(#downloaded, 2)
            for _, file in ipairs(downloaded) do
                test.not_nil(file.upload_id)
                test.eq(file.status == "pending" or file.status == "ready", true, tostring(file.status))
                shared_of(execute, crm_id, record_id, tostring(file.upload_id))
            end
            test.eq(deliver(execute, crm_id, record_id).result, "noop")
            test.eq(deliver(execute, crm_id, record_id, "delete").result, "noop")
            test.eq(#files_of(execute, crm_id, record_id), 2)
        end)

        test.it("wakes consumers on completion and failure with identity attributes only", function()
            local execute, crm_id, record_id = fixture()
            local upload_id = ready_upload(execute, crm_id, record_id)
            local callback = { upload_id = upload_id, status = "completed",
                params = { crm_id = crm_id, record_id = record_id, upload_id = upload_id,
                    attrs = { provider = "test", ref = "11", attempt = 1, status = "ready", error = "stale" } } }
            for _, status in ipairs({ "completed", "completed", "error" }) do
                if status == "error" then
                    local db = assert(sql.get("app:db"))
                    local _, err = db:execute("UPDATE kickside_uploads SET storage_state = 'failed' WHERE uuid = $1", { upload_id })
                    db:release()
                    test.is_nil(err, tostring(err))
                end
                local before = #linked_events(crm_id, upload_id)
                callback.status = status
                local answer, err = execute:call(ON_COMPLETE, callback)
                test.is_nil(err, tostring(err))
                test.eq(map(answer).success, true)
                local events = linked_events(crm_id, upload_id)
                test.eq(#events > before, true, "settlement emits reference.linked")
                local body = events[#events]
                test.eq(body.from_ref, "crm:" .. record_id)
                test.eq(body.edge_type, "attachment")
                local attrs = map(body.attrs)
                test.eq(attrs.provider, "test")
                test.eq(attrs.ref, "11")
                test.eq(attrs.attempt, 1)
                local keys = 0
                for _ in pairs(attrs) do keys = keys + 1 end
                if status == "completed" then
                    test.eq(attrs.asset_id, shared_of(execute, crm_id, record_id, upload_id), "a repeated completion keeps the one copy")
                    test.eq(keys, 4)
                else
                    test.eq(keys, 3)
                end
                local file = files_of(execute, crm_id, record_id)[1]
                test.eq(file.upload_id, upload_id)
                test.eq(file.status, status == "error" and "failed" or "ready")
                if status == "error" then test.eq(file.error, "conversion_failed") end
            end
            test.eq(#edges_of(execute, crm_id, record_id), 2)
            test.is_nil(edge_to(execute, crm_id, record_id, upload_id).status)
            test.is_nil(edge_to(execute, crm_id, record_id, upload_id).error)
        end)

        test.it("downloads a failed file again with the next attempt and retires the old edge", function()
            local execute, crm_id, record_id = fixture()
            local old_id = plant(execute, crm_id, record_id, { status = "failed", error = "download_failed",
                provider = "test", ref = "11", attempt = 1, updated_at = "2026-11-04T10:00:00Z" })
            test.eq(deliver(execute, crm_id, record_id).result, "updated")

            local old, others = ref_11(edges_of(execute, crm_id, record_id), old_id)
            test.eq(old.active, false)
            test.eq(#others, 1)
            test.eq(others[1].active, true)
            test.eq(map(others[1].attrs).attempt, 2)
        end)

        test.it("stops downloading a failed file after the last attempt", function()
            local execute, crm_id, record_id = fixture()
            local old_id = plant(execute, crm_id, record_id, { status = "failed", error = "download_failed",
                provider = "test", ref = "11", attempt = 3, updated_at = "2026-11-04T10:00:00Z" })
            deliver(execute, crm_id, record_id)

            local old, others = ref_11(edges_of(execute, crm_id, record_id), old_id)
            test.eq(old.active, true)
            test.eq(#others, 0)
        end)

        test.it("expires a pending edge older than a day and downloads the file again", function()
            local execute, crm_id, record_id = fixture()
            local old_id = plant(execute, crm_id, record_id, { status = "pending",
                provider = "test", ref = "11", attempt = 1, updated_at = "2020-01-01T00:00:00Z" })
            test.eq(deliver(execute, crm_id, record_id).result, "updated")

            local old, others = ref_11(edges_of(execute, crm_id, record_id), old_id)
            test.eq(old.active, false)
            test.eq(map(old.attrs).status, "pending")
            test.is_nil(map(old.attrs).error)
            test.eq(#others, 1)
            test.eq(map(others[1].attrs).attempt, 2)
        end)

        test.it("leaves a young pending edge alone", function()
            local execute, crm_id, record_id = fixture()
            local old_id = plant(execute, crm_id, record_id, { status = "pending",
                provider = "test", ref = "11", attempt = 1, updated_at = os.date("!%Y-%m-%dT%H:%M:%SZ") })
            deliver(execute, crm_id, record_id)

            local old, others = ref_11(edges_of(execute, crm_id, record_id), old_id)
            test.eq(old.active, true)
            test.eq(map(old.attrs).status, "pending")
            test.eq(#others, 0)
        end)

        test.it("downloads nothing again for a file whose duplicate live edge is pending", function()
            local execute, crm_id, record_id = fixture()
            plant(execute, crm_id, record_id, { status = "failed", error = "download_failed",
                provider = "test", ref = "11", attempt = 1, updated_at = "2026-11-04T10:00:00Z" })
            plant(execute, crm_id, record_id, { status = "pending",
                provider = "test", ref = "11", attempt = 1, updated_at = os.date("!%Y-%m-%dT%H:%M:%SZ") })
            deliver(execute, crm_id, record_id)

            local live = 0
            for _, edge in ipairs(edges_of(execute, crm_id, record_id)) do
                if map(edge.attrs).ref == "11" then
                    test.eq(edge.active, true)
                    live = live + 1
                end
            end
            test.eq(live, 2)
        end)

        test.it("records a provider refusal on the edge", function()
            local execute, crm_id, record_id = fixture()
            call(execute, "update_record", { crm_id = crm_id, object_type = "person", record_id = record_id,
                set = { file_url = "403" } })
            deliver(execute, crm_id, record_id)
            local out = files_of(execute, crm_id, record_id)
            test.eq(#out, 1)
            test.eq(out[1].status, "failed")
            test.eq(out[1].error, "no_access")
            test.eq(out[1].error_detail, "file access denied")
        end)

        test.it("fails an archive at once as an unsupported type", function()
            local execute, crm_id, record_id = fixture()
            call(execute, "update_record", { crm_id = crm_id, object_type = "person", record_id = record_id,
                set = { file_url = "zip" } })
            deliver(execute, crm_id, record_id)
            local out = files_of(execute, crm_id, record_id)
            test.eq(#out, 1)
            test.eq(out[1].status, "failed")
            test.eq(out[1].error, "unsupported_type")
            test.eq(deliver(execute, crm_id, record_id).result, "noop")
        end)

        test.it("links no member of an unpacked archive to the record", function()
            local execute, crm_id, record_id = fixture()
            call(execute, "update_record", { crm_id = crm_id, object_type = "person", record_id = record_id,
                set = { file_url = "zip2" } })
            deliver(execute, crm_id, record_id)
            local zip_id = uuid.v5("6ba7b811-9dad-11d1-80b4-00c04fd430c8",
                table.concat({ crm_id, record_id, "test", "zip2", "1" }, "\0"))
            local members: { string } = {}
            for _ = 1, 200 do
                local db = assert(sql.get("app:db"))
                -- metadata is text on both engines (uploads' own migrations).
                local parent = db:type() == sql.type.POSTGRES and "metadata::jsonb->>'parent_upload_id'"
                    or "json_extract(metadata, '$.parent_upload_id')"
                local rows, err = db:query("SELECT uuid FROM kickside_uploads WHERE " .. parent .. " = $1"
                    .. " AND storage_state = 'completed'", { zip_id })
                db:release()
                test.is_nil(err, tostring(err))
                if #(rows or {}) == 2 then
                    for _, row in ipairs(rows) do members[#members + 1] = tostring(row.uuid) end
                    break
                end
                time.sleep("50ms")
            end
            test.eq(#members, 2, "uploads unpacked both members of the archive")
            -- What uploads calls for each member: the archive's token re-bound to the member.
            for _, member_id in ipairs(members) do
                local answer, err = execute:call(ON_COMPLETE, { upload_id = member_id, status = "completed",
                    params = { crm_id = crm_id, record_id = record_id, attrs = { provider = "test", ref = "zip2", attempt = 1 } } })
                test.is_nil(err, tostring(err))
                test.eq(map(answer).changed, false, "a member is not a file of the record")
            end
            local live: { Map } = {}
            for _, edge in ipairs(edges_of(execute, crm_id, record_id)) do
                if edge.active ~= false and edge.attrs.ref == "zip2" then live[#live + 1] = edge end
            end
            test.eq(#live, 1, "one edge for the archive")
            test.eq(live[1].upload_id, zip_id)
            test.is_nil(live[1].attrs.asset_id, "no copy of the archive or its members")
            local out = files_of(execute, crm_id, record_id)
            test.eq(#out, 1)
            test.eq(out[1].upload_id, zip_id)
            test.eq(out[1].status, "failed")
            test.eq(out[1].error, "unsupported_type")
        end)

        test.it("backfills every record with an attachment field", function()
            local execute, crm_id = fixture()
            call(execute, "create_record", { crm_id = crm_id, object_type = "person", values = { name = "Bo", file_url = "33" } })
            call(execute, "create_record", { crm_id = crm_id, object_type = "person", values = { name = "Cy" } })
            local raw, err = execute:call(BACKFILL, { crm_id = crm_id })
            test.is_nil(err, tostring(err))
            local counts = map(raw)
            test.eq(counts.records, 3)
            test.eq(counts.downloaded, 3)
            test.eq(counts.failed, 0)
            test.eq(counts.errors, 0)
        end)

        test.it("goes on past records whose field value the provider cannot parse", function()
            local execute, crm_id = fixture()
            local bad = call(execute, "create_record", { crm_id = crm_id, object_type = "person",
                values = { name = "Bad", file_url = "bad" } })
            local crash = call(execute, "create_record", { crm_id = crm_id, object_type = "person",
                values = { name = "Crash", file_url = "crash" } })
            call(execute, "create_record", { crm_id = crm_id, object_type = "person", values = { name = "Cy", file_url = "33" } })
            local raw, err = execute:call(BACKFILL, { crm_id = crm_id })
            test.is_nil(err, tostring(err))
            local counts = map(raw)
            test.eq(counts.records, 4)
            test.eq(counts.downloaded, 3)
            test.eq(counts.failed, 0)
            test.eq(counts.errors, 2)
            local named: { [string]: string } = {}
            for _, row in ipairs(list(counts.error_records)) do named[tostring(map(row).record_id)] = tostring(map(row).error) end
            test.not_nil(named[tostring(bad.record_id)])
            test.eq(named[tostring(bad.record_id)]:find("value is too long", 1, true) ~= nil, true, named[tostring(bad.record_id)])
            test.not_nil(named[tostring(crash.record_id)])
        end)

        test.it("stops a backfill when the field's provider declares no fetcher", function()
            local execute, crm_id = fixture("ghost")
            local raw, err = execute:call(BACKFILL, { crm_id = crm_id })
            test.is_nil(raw)
            test.not_nil(err)
            test.eq(tostring(err):find("no attachment fetcher for provider ghost", 1, true) ~= nil, true, tostring(err))
        end)
    end)

    test.describe("CRM record files a field no longer names (#1118)", function()
        local function set_files(execute: Executor, crm_id: string, record_id: string, value: string)
            local answer = call(execute, "update_record", { crm_id = crm_id, object_type = "person",
                record_id = record_id, set = { file_url = value } })
            test.eq(answer.success, true, tostring(answer.error))
        end

        local function upload_of(out: { Map }, ref: string): string?
            for _, file in ipairs(out) do
                if file.ref == ref then return file.upload_id :: string? end
            end
            return nil
        end

        test.it("unlinks the edge of a file taken out of the field and keeps its upload", function()
            local execute, crm_id, record_id = fixture()
            deliver(execute, crm_id, record_id)
            local gone_id = upload_of(files_of(execute, crm_id, record_id), "22")
            test.not_nil(gone_id)
            local gone_asset = shared_of(execute, crm_id, record_id, gone_id :: string)
            local reader_actor = select(2, reader_of(crm_id, 1))
            test.eq(bytes_as(reader_actor, gone_asset), "file 22")

            set_files(execute, crm_id, record_id, "11")
            test.eq(deliver(execute, crm_id, record_id).result, "updated")
            collect(execute, crm_id)
            local _, gone_err = bytes_as(reader_actor, gone_asset)
            test.not_nil(gone_err, "the CRM's copy goes once no record references its file")

            local out = files_of(execute, crm_id, record_id)
            test.eq(#out, 1)
            test.eq(out[1].ref, "11")
            for _, edge in ipairs(edges_of(execute, crm_id, record_id)) do
                if edge.upload_id == gone_id then test.eq(edge.active, false) end
            end
            local kept = trusted_reader.provenance(gone_id :: string)
            test.not_nil(kept)
            test.eq(deliver(execute, crm_id, record_id).result, "noop")
        end)

        test.it("leaves out a file taken out of the field before its edge is unlinked", function()
            local execute, crm_id, record_id = fixture()
            deliver(execute, crm_id, record_id)
            local gone_id = upload_of(files_of(execute, crm_id, record_id), "22")
            set_files(execute, crm_id, record_id, "11")

            local out = files_of(execute, crm_id, record_id)
            test.eq(#out, 1)
            test.eq(out[1].ref, "11")
            local image = call(execute, "record.file_image", { crm_id = crm_id, record_ref = record_id,
                upload_id = gone_id })
            test.eq(image.success, false)
            test.eq(tostring(image.error):find("not a file of this record", 1, true) ~= nil, true, tostring(image.error))
        end)

        test.it("downloads a file put back into the field again", function()
            local execute, crm_id, record_id = fixture()
            deliver(execute, crm_id, record_id)
            local first_id = upload_of(files_of(execute, crm_id, record_id), "22")
            set_files(execute, crm_id, record_id, "11")
            deliver(execute, crm_id, record_id)

            set_files(execute, crm_id, record_id, "11; 22")
            test.eq(files_of(execute, crm_id, record_id)[2].status, "pending")
            test.eq(deliver(execute, crm_id, record_id).result, "updated")
            local again_id = upload_of(files_of(execute, crm_id, record_id), "22")
            test.not_nil(again_id)
            test.eq(again_id ~= first_id, true)
        end)

        test.it("keeps an edge of a provider no field of the record belongs to", function()
            local execute, crm_id, record_id = fixture()
            local other_id = plant(execute, crm_id, record_id, { status = "pending",
                provider = "other", ref = "77", attempt = 1, updated_at = "2026-11-04T09:00:00Z" })
            deliver(execute, crm_id, record_id)

            local out = files_of(execute, crm_id, record_id)
            test.eq(#out, 3)
            test.eq(out[3].upload_id, other_id)
            for _, edge in ipairs(edges_of(execute, crm_id, record_id)) do
                if edge.upload_id == other_id then test.eq(edge.active, true) end
            end
        end)
    end)

    test.describe("CRM record file copies follow their records", function()
        -- ready_copies(...) -> the upload id and the CRM's copy of refs 11 and 22.
        local function ready_copies(execute: Executor, crm_id: string, record_id: string): { [string]: Map }
            deliver(execute, crm_id, record_id)
            local out: { [string]: Map } = {}
            for _, file in ipairs(files_of(execute, crm_id, record_id)) do
                local upload_id = tostring(file.upload_id)
                out[tostring(file.ref)] = { upload_id = upload_id, asset_id = shared_of(execute, crm_id, record_id, upload_id) }
            end
            return out
        end

        test.it("reaps the copies of a deleted record's files and keeps the downloads", function()
            local execute, crm_id, record_id = fixture()
            local copies = ready_copies(execute, crm_id, record_id)
            local reader_actor = select(2, reader_of(crm_id, 1))
            test.eq(bytes_as(reader_actor, tostring(copies["11"].asset_id)), "file 11")

            delete_record(execute, crm_id, record_id)
            collect(execute, crm_id)
            for _, ref in ipairs({ "11", "22" }) do
                local _, gone_err = bytes_as(reader_actor, tostring(copies[ref].asset_id))
                test.not_nil(gone_err, "the copy of " .. ref .. " goes with its record")
                test.not_nil(trusted_reader.provenance(tostring(copies[ref].upload_id)), "the download of " .. ref .. " stays")
            end
            collect(execute, crm_id)
        end)

        test.it("keeps a copy while another record references its file, and reaps it with the last", function()
            local execute, crm_id, record_id = fixture()
            local shared = ready_copies(execute, crm_id, record_id)["11"]
            local other = call(execute, "create_record", { crm_id = crm_id, object_type = "person", values = { name = "Bo" } })
            test.eq(other.success, true, tostring(other.error))
            local other_id = tostring(other.record_id)
            local linked, link_err = execute:call(WRITER, { link_ref = true, crm_id = crm_id, from_ref = "crm:" .. other_id,
                edge_type = "attachment", to_ref = "file:" .. tostring(shared.upload_id),
                attrs = { provider = "test", ref = "11", attempt = 1, asset_id = shared.asset_id } })
            test.is_nil(link_err, tostring(link_err))
            test.eq(map(linked).ok, true, tostring(map(linked).error))
            local reader_actor = select(2, reader_of(crm_id, 1))

            delete_record(execute, crm_id, record_id)
            collect(execute, crm_id)
            test.eq(bytes_as(reader_actor, tostring(shared.asset_id)), "file 11", "one of two references removed: the copy stays")

            delete_record(execute, crm_id, other_id)
            collect(execute, crm_id)
            local _, gone_err = bytes_as(reader_actor, tostring(shared.asset_id))
            test.not_nil(gone_err, "the last reference removed: the copy goes")
        end)

        test.it("makes no copy again for a completion that arrives after its record was deleted", function()
            local execute, crm_id, record_id = fixture()
            local copy = ready_copies(execute, crm_id, record_id)["11"]
            local before = #linked_events(crm_id, tostring(copy.upload_id))
            delete_record(execute, crm_id, record_id)
            collect(execute, crm_id)

            local late, late_err = execute:call(ON_COMPLETE, { upload_id = tostring(copy.upload_id), status = "completed",
                params = { crm_id = crm_id, record_id = record_id, attrs = { provider = "test", ref = "11", attempt = 1 } } })
            test.is_nil(late_err, tostring(late_err))
            test.eq(map(late).success, true)
            test.eq(map(late).changed, false)
            test.eq(#linked_events(crm_id, tostring(copy.upload_id)), before, "no edge for a deleted record")
            local _, gone_err = bytes_as(select(2, reader_of(crm_id, 1)), tostring(copy.asset_id))
            test.not_nil(gone_err, "the copy reaped with its record stays gone")
            collect(execute, crm_id)
        end)
    end)

    test.describe("CRM record file links (#1115)", function()
        test.it("hands out a short-lived link to a ready file of the record", function()
            local execute, crm_id, record_id = fixture()
            local upload_id = ready_upload(execute, crm_id, record_id)
            local asset_id = shared_of(execute, crm_id, record_id, upload_id)
            local link = call(execute, "record.file_url", { crm_id = crm_id, record_ref = record_id, upload_id = upload_id })
            test.eq(link.success, true, tostring(link.error))
            test.eq(link.url, "/api/v1/uploads/" .. asset_id .. "/raw")
            test.eq(link.expires_in, 300)
            test.eq(link.filename, "11.txt")
        end)

        -- Since uploads 0.3.21 a download opens to its owner only; the
        -- CRM's own copy opens to READ on the CRM.
        test.it("opens a ready file to a CRM reader who did not download it, and to no one else", function()
            local execute, crm_id, record_id = fixture()
            local upload_id = ready_upload(execute, crm_id, record_id)
            local asset_id = shared_of(execute, crm_id, record_id, upload_id)
            local reader, reader_actor = reader_of(crm_id, 1)
            local link = call(reader, "record.file_url", { crm_id = crm_id, record_ref = record_id, upload_id = upload_id })
            test.eq(link.success, true, tostring(link.error))
            test.eq(link.url, "/api/v1/uploads/" .. asset_id .. "/raw")
            local bytes, read_err = bytes_as(reader_actor, asset_id)
            test.is_nil(read_err, tostring(read_err))
            test.eq(bytes, "file 11")
            local _, personal_err = bytes_as(reader_actor, upload_id)
            test.not_nil(personal_err, "the download itself stays its owner's")
            local _, stranger = reader_of(crm_id, 0)
            local none, none_err = bytes_as(stranger, asset_id)
            test.is_nil(none)
            test.not_nil(none_err)
        end)

        test.it("copies a file downloaded before the CRM kept copies on the next pass, once", function()
            local execute, crm_id, record_id = fixture()
            local upload_id = ready_upload(execute, crm_id, record_id)
            local asset_id = shared_of(execute, crm_id, record_id, upload_id)
            local legacy = edge_to(execute, crm_id, record_id, upload_id)
            legacy.asset_id = nil
            local relinked, link_err = execute:call(WRITER, { link_ref = true, crm_id = crm_id, from_ref = "crm:" .. record_id,
                edge_type = "attachment", to_ref = "file:" .. upload_id, attrs = legacy })
            test.is_nil(link_err, tostring(link_err))
            test.eq(map(relinked).ok, true)
            test.is_nil(edge_to(execute, crm_id, record_id, upload_id).asset_id)
            shared_of(execute, crm_id, record_id, tostring(files_of(execute, crm_id, record_id)[2].upload_id))
            test.eq(deliver(execute, crm_id, record_id).result, "updated")
            test.eq(edge_to(execute, crm_id, record_id, upload_id).asset_id, asset_id)
            test.eq(deliver(execute, crm_id, record_id).result, "noop")
        end)

        test.it("refuses a link to a file taken out of the field", function()
            local execute, crm_id, record_id = fixture()
            local upload_id = ready_upload(execute, crm_id, record_id)
            call(execute, "update_record", { crm_id = crm_id, object_type = "person", record_id = record_id,
                set = { file_url = "22" } })
            local link = call(execute, "record.file_url", { crm_id = crm_id, record_ref = record_id, upload_id = upload_id })
            test.eq(link.success, false)
            test.eq(tostring(link.error):find("not a file of this record", 1, true) ~= nil, true, tostring(link.error))
        end)

        test.it("refuses a link to a caller without access to the CRM", function()
            local execute, crm_id, record_id = fixture()
            local upload_id = ready_upload(execute, crm_id, record_id)
            local link = call(executor(), "record.file_url", { crm_id = crm_id, record_ref = record_id, upload_id = upload_id })
            test.eq(link.success, false)
            test.is_nil(link.url)
        end)

        test.it("refuses a link to a file not downloaded yet", function()
            local execute, crm_id, record_id = fixture()
            local pending_id = plant(execute, crm_id, record_id, { status = "pending",
                provider = "test", ref = "11", attempt = 1, updated_at = "2026-11-04T09:00:00Z" })
            local link = call(execute, "record.file_url", { crm_id = crm_id, record_ref = record_id, upload_id = pending_id })
            test.eq(link.success, false)
        end)
    end)

    test.describe("CRM record attachments port", function()
        -- A port config declares one picker field, its primary selector; every
        -- other field is a schema-form field.
        test.it("selects the CRM with its one picker and takes the provider connection as a form field", function()
            local port = map(map(assert(registry.get("kickside.crm.files:record_attachments"))).data)
            local fields = map(port.config_schema)
            local pickers: { string } = {}
            for key, field in pairs(fields) do
                local picker = map(field).picker
                if type(picker) == "string" and picker ~= "" and picker ~= "wc-schema-form" then pickers[#pickers + 1] = key end
            end
            test.eq(table.concat(pickers, ","), "crm_id")
            local crm_field = map(fields.crm_id)
            test.eq(crm_field.picker, "wc-component-picker")
            test.eq(crm_field.class, "crm")
            test.eq(crm_field.role, "primary")
            test.eq(crm_field.required, true)
            local connection = map(fields.component_id)
            test.eq(connection.picker, "wc-schema-form")
            test.eq(connection.type, "string")
            test.eq(connection.required, false)
            test.is_nil(connection.role)
        end)
    end)

    test.describe("CRM record files surface", function()
        test.it("lists the files the record's marked field promises as pending", function()
            local execute, crm_id, record_id = fixture()
            local answer = call(execute, "record.files", { crm_id = crm_id, record_ref = "crm:" .. record_id })
            test.eq(answer.success, true, tostring(answer.error))
            local files = list(answer.files)
            test.eq(#files, 2)
            test.eq(map(files[1]).ref, "11")
            test.eq(map(files[1]).provider, "test")
            test.eq(map(files[1]).field, "file_url")
            test.eq(map(files[1]).status, "pending")
            test.eq(map(files[2]).ref, "22")
        end)

        test.it("shows one file for two live edges of one file, the one furthest along", function()
            local execute, crm_id, record_id = fixture()
            plant(execute, crm_id, record_id, { status = "failed", error = "download_failed",
                provider = "test", ref = "11", attempt = 1, updated_at = "2026-11-04T10:00:00Z" })
            local pending_id = plant(execute, crm_id, record_id, { status = "pending",
                provider = "test", ref = "11", attempt = 1, updated_at = "2026-11-04T09:00:00Z" })
            plant(execute, crm_id, record_id, { status = "pending",
                provider = "other", ref = "77", attempt = 1, updated_at = "2026-11-04T09:00:00Z" })
            local later_id = plant(execute, crm_id, record_id, { status = "pending",
                provider = "other", ref = "77", attempt = 1, updated_at = "2026-11-04T11:00:00Z" })

            local files = files_of(execute, crm_id, record_id)
            test.eq(#files, 3)
            test.eq(files[1].ref, "11")
            test.eq(files[1].upload_id, pending_id)
            test.eq(files[1].status, "pending")
            test.eq(files[2].ref, "22")
            test.eq(files[3].ref, "77")
            test.eq(files[3].upload_id, later_id)
        end)

        test.it("never serves a ready edge whose upload does not exist", function()
            local execute, crm_id, record_id = fixture()
            local forged = uuid.v4()
            local linked, link_err = execute:call(WRITER, { link_ref = true, crm_id = crm_id,
                from_ref = "crm:" .. record_id, edge_type = "attachment", to_ref = "file:" .. forged,
                attrs = { status = "ready", provider = "test", ref = "11" } })
            test.is_nil(link_err, tostring(link_err))
            test.eq(map(linked).ok, true, tostring(map(linked).error))

            local answer = call(execute, "record.files", { crm_id = crm_id, record_ref = record_id })
            test.eq(answer.success, true, tostring(answer.error))
            local first = map(list(answer.files)[1])
            test.eq(first.upload_id, forged)
            test.eq(first.status, "pending")
            test.is_nil(first.error)
            test.is_nil(first.text)

            local image = call(execute, "record.file_image", { crm_id = crm_id, record_ref = record_id, upload_id = forged })
            test.eq(image.success, false)
        end)

        test.it("answers a caller without access to the CRM with a refusal", function()
            local _, crm_id, record_id = fixture()
            local answer = call(executor(), "record.files", { crm_id = crm_id, record_ref = record_id })
            test.eq(answer.success, false)
            test.is_nil(answer.files)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options: any): any return run_cases(options) end }
