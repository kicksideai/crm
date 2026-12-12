-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local actors = require("actors")
local funcs = require("funcs")
local registry = require("registry")
local security = require("security")
local test = require("test")
local traits = require("traits")
local types = require("types")
local uuid = require("uuid")

type Map = { [string]: unknown }
type Executor = { call: (self: Executor, target: string, input: Map) -> (unknown?, unknown?) }

local function executor(actor: security.Actor): Executor
    local scope = security.new_scope({ assert(security.policy("app:user")) })
    return funcs.new():with_actor(actor):with_scope(scope) :: Executor
end

local function invoke(execute: Executor, name: string, input: Map): (unknown?, unknown?)
    return execute:call("app:invoke_crm_trait", { name = name, input = input })
end

local function success(execute: Executor, name: string, input: Map): Map
    local raw, err = invoke(execute, name, input)
    test.is_nil(err, name .. ": " .. tostring(err))
    return traits.check_output(name, raw, true)
end

local function failure(execute: Executor, name: string, input: Map, kind: string)
    local raw, err = invoke(execute, name, input)
    test.is_nil(raw, name)
    test.is_true(errors.is(err, kind), name .. ": expected " .. kind .. ", got " .. tostring(err))
end

local function define_tests()
    test.describe("CRM trait function contracts", function()
        test.it("returns the declared flat results and typed errors through funcs.call", function()
            local execute = executor(actors.make(uuid.v4()))
            local covered: { [string]: boolean } = {}
            local function call(name: string, input: Map): Map
                local result = success(execute, name, input)
                covered[name] = true
                return result
            end

            local created = call("create_crm", { title = "Trait contract", idempotency_key = uuid.v4() })
            local crm_id = created.crm_id :: string
            test.eq(((call("list_crms", {}).crms :: { Map })[1]).crm_id, crm_id)

            local artifact = call("schema.get", { crm_id = crm_id }).schema :: Map
            local spec = artifact.spec :: Map
            spec.objectTypes = {
                { portableKey = "object/contact", type = "contact", label = "Contacts", icon = "tabler:user" },
            }
            spec.attributes = {
                { portableKey = "attribute/contact/name", object_type = "contact", attr = "name",
                    label = "Name", data_type = "text" },
                { portableKey = "attribute/contact/email", object_type = "contact", attr = "email",
                    label = "Email", data_type = "email", config = { alias = "email" } },
                { portableKey = "attribute/contact/peer", object_type = "contact", attr = "peer",
                    label = "Peer", data_type = "relation",
                    config = { cardinality = "many", target = { kind = "record", object_type = "contact" } } },
            }
            spec.pipelines = {
                { portableKey = "pipeline/contacts", collection_id = "contacts", object_type = "contact",
                    label = "Contacts", stages = { { stage_id = "new", label = "New", order = 1 } } },
            }
            local applied = call("schema.apply", { crm_id = crm_id, artifact = artifact })
            test.eq(applied.changed, true)
            test.eq(type(applied.objects), "table")
            local exported = call("schema.get", { crm_id = crm_id }).schema
            local unchanged = call("schema.apply", { crm_id = crm_id, artifact = exported })
            test.eq(unchanged.changed, false)
            test.is_nil(unchanged.objects)

            local record_id = call("create_record", { crm_id = crm_id, object_type = "contact",
                values = { name = "Ada" } }).record_id :: string
            local batch = call("create_records", { crm_id = crm_id, records = {
                { object_type = "contact", values = { name = "Grace" } },
            } })
            local peer_id = (batch.record_ids :: { string })[1]
            local resolved = call("resolve_record", { crm_id = crm_id, object_type = "contact",
                match = { alias_type = "email", alias_value = "alan@example.test" }, values = { name = "Alan" },
            })
            test.eq(resolved.created, true)

            call("update_record", { crm_id = crm_id, object_type = "contact", record_id = record_id,
                set = { name = "Ada Lovelace" } })
            local page = call("list_records", { crm_id = crm_id, object_type = "contact", limit = 2, offset = 1 })
            test.eq(page.total, 3)
            local record = call("get_record", { crm_id = crm_id, record_id = record_id }).record :: Map
            test.eq((record.values :: Map).name, "Ada Lovelace")

            call("set_membership", { crm_id = crm_id, record_id = record_id, collection_id = "contacts", stage_id = "new" })
            local board = call("get_board", { crm_id = crm_id, collection_id = "contacts" }).board :: Map
            test.eq((board.new :: Map).total, 1)
            local reference = { kind = "record", type = "contact", id = peer_id }
            for _, name in ipairs({ "link_reference", "unlink_reference" }) do
                call(name, { crm_id = crm_id, object_type = "contact", record_id = record_id, attr = "peer",
                    reference = reference })
            end

            local activity_id = call("log_activity", { crm_id = crm_id, activity = {
                record_id = record_id, activity_type = "note", payload = { title = "First" },
            } }).activity_id
            call("log_activity", { crm_id = crm_id, activity = {
                record_id = record_id, activity_type = "note", payload = { title = "Second" },
            } })
            local timeline = call("get_timeline", { crm_id = crm_id, record_id = record_id, limit = 1 })
            test.eq(type(timeline.next_cursor), "string")
            call("delete_activity", { crm_id = crm_id, activity_id = activity_id })

            -- The zero-argument list can fail at caller admission. The record
            -- and schema reads need an inaccessible CRM to exercise typed errors.
            failure(executor(security.new_actor("")), "list_crms", {}, errors.PERMISSION_DENIED)
            failure(execute, "create_crm", { title = "Missing idempotency key" }, errors.INVALID)
            local missing_crm = uuid.v4()
            for _, case in ipairs({
                { name = "list_records", input = { object_type = "unknown" }, kind = errors.INVALID },
                { name = "get_record", input = { crm_id = missing_crm, record_id = record_id }, kind = errors.PERMISSION_DENIED },
                { name = "get_board", input = { collection_id = "unknown" }, kind = errors.NOT_FOUND },
                { name = "get_timeline", input = { cursor = "invalid-cursor" }, kind = errors.INVALID },
                { name = "schema.get", input = { crm_id = missing_crm }, kind = errors.PERMISSION_DENIED },
                { name = "schema.apply", input = { artifact = {} }, kind = errors.INVALID },
                { name = "resolve_record", input = { object_type = "contact", match = {} }, kind = errors.INVALID },
                { name = "create_record", input = { object_type = "unknown", values = {} }, kind = errors.INVALID },
                { name = "create_records", input = { records = {} }, kind = errors.INVALID },
                { name = "update_record", input = { object_type = "contact", record_id = "contact:missing" }, kind = errors.INVALID },
                { name = "set_membership", input = { record_id = record_id, collection_id = "contacts" }, kind = errors.INVALID },
                { name = "log_activity", input = { activity = { record_id = record_id } }, kind = errors.INVALID },
                { name = "delete_activity", input = {}, kind = errors.INVALID },
                { name = "link_reference", input = { record_id = record_id, object_type = "contact", attr = "peer" }, kind = errors.INVALID },
                { name = "unlink_reference", input = { record_id = record_id, object_type = "contact", attr = "peer" }, kind = errors.INVALID },
            }) do
                local input = case.input :: Map
                input.crm_id = input.crm_id or crm_id
                failure(execute, case.name, input, case.kind)
            end

            -- These non-tool functions share the namespace and have live
            -- upload fixtures in crm_record_files_surface_test.
            covered["record.files"] = true
            covered["record.file_image"] = true
            covered["record.file_url"] = true
            local entries, err = registry.find({ [".kind"] = "function.lua" })
            test.is_nil(err, tostring(err))
            for _, entry in ipairs(entries or {}) do
                local id = tostring(entry.id)
                if id:sub(1, #traits.PREFIX) == traits.PREFIX then
                    local name = id:sub(#traits.PREFIX + 1)
                    test.eq(covered[name], true, "missing contract case for " .. id)
                end
            end
        end)

        test.it("appends, replays and catches up through the harness Core threads contract", function()
            local actor = actors.make(uuid.v4())
            local execute = executor(actor)
            local raw, create_err = execute:call("app:create_probe", { title = "Core threads", idempotency_key = uuid.v4() })
            test.is_nil(create_err, tostring(create_err))
            local crm_id = (raw :: Map).component_id
            local _, schema_err = execute:call("app:schema_probe", { crm_id = crm_id, operation = "apply",
                declaration = {
                    version = "core-threads-test",
                    objects = { { id = "contact", type = "contact", label = "Contact", plural = "Contacts" } },
                    attributes = { { id = "name", object_type = "contact", attr = "name", data_type = "text" } },
                },
            })
            test.is_nil(schema_err, tostring(schema_err))

            local scope = security.new_scope({ assert(security.policy("app:user")) })
            local writer = funcs.new():with_actor(actor):with_scope(scope)
                :with_context({ runtime_type = "automation", run_id = "crm-threads-contract" }) :: Executor
            local write = { crm_id = crm_id, commands = {
                { type = types.EVENTS.RECORD_CREATED,
                    body = { record_id = "contact:core", object_type = "contact", values = { name = "Projected" } },
                    external = { external_source = "kickside.crm.sink", external_id = "threads-contract", external_version = "1" } },
            } }
            local written, write_err = writer:call("app:writer_probe", write)
            test.is_nil(write_err, tostring(write_err))
            local append = written :: Map
            test.eq(append.ok, true, tostring(append.error))
            local sequence = (append.result :: Map).max_seq :: number
            test.is_true(sequence > 0)

            local replayed, replay_err = writer:call("app:writer_probe", write)
            test.is_nil(replay_err, tostring(replay_err))
            local replay = replayed :: Map
            test.eq(replay.ok, true, tostring(replay.error))
            test.eq((replay.result :: Map).duplicates, 1)
            test.eq((replay.result :: Map).max_seq, sequence)

            local caught, catch_err = execute:call("app:writer_probe", { crm_id = crm_id, catch_up = true })
            test.is_nil(catch_err, tostring(catch_err))
            local catch_up = caught :: Map
            test.eq(catch_up.ok, true, tostring(catch_up.error))
            test.eq((catch_up.result :: Map).covered, true)
            test.eq((catch_up.result :: Map).last_seq, sequence)
            local record = success(execute, "get_record", { crm_id = crm_id, record_id = "contact:core" }).record :: Map
            test.eq((record.values :: Map).name, "Projected")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
