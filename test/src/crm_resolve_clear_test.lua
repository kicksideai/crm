-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local actors = require("actors")
local contract = require("contract")
local funcs = require("funcs")
local json = require("json")
local security = require("security")
local sql = require("sql")
local storage = require("storage")
local test = require("test")
local types = require("types")
local uuid = require("uuid")

type Map = { [string]: any }

local EMAIL = "cleared@example.test"

local function setup(): (string, any)
    local crm_id = uuid.v7()
    local actor = actors.make(uuid.v4())
    local scope = assert(security.new_scope({ assert(security.policy("app:user")) }))
    local threads = assert(contract.get(types.THREADS)):with_actor(actor):with_scope(scope):open()
    local _, err = threads:ensure_thread({ component_id = crm_id, impl_id = types.CRM_IMPL, thread_class = types.THREAD_CLASS })
    test.is_nil(err)
    local db = assert(sql.get(types.db_id())) :: sql.DB
    local _, schema_err = storage.ensure(db, db:type(), crm_id, {
        version = "resolve-clear-v1",
        objects = { { id = "person", type = "person", label = "Person", plural = "People" } },
        attributes = {
            { id = "name", object_type = "person", attr = "name", data_type = "text", config = { required = true } },
            { id = "email", object_type = "person", attr = "email", data_type = "email", config = { alias = "email" } },
            { id = "lead_status", object_type = "person", attr = "lead_status", data_type = "text", config = {} },
            { id = "title", object_type = "person", attr = "title", data_type = "text", config = {} },
        },
    })
    db:release()
    test.is_nil(schema_err)
    return crm_id, funcs.new():with_actor(actor):with_scope(scope):with_context({ runtime_type = "dataflow_function" })
end

local function resolve(execute: any, crm_id: string, values: Map): Map
    local result, err = execute:call("kickside.crm.resolution:resolve", {
        crm_id = crm_id, object_type = "person", record_id = "person:cleared",
        match = { alias_type = "email", alias_value = EMAIL }, values = values,
    })
    test.is_nil(err)
    return result :: Map
end

local function stored(crm_id: string): Map
    local db = assert(sql.get(types.db_id())) :: sql.DB
    local record, err = storage.get(db, assert(storage.load_schema(db, crm_id)), "person", "person:cleared")
    db:release()
    test.is_nil(err)
    return (record :: Map).values :: Map
end

local function updates(crm_id: string): { Map }
    local db = assert(sql.get(types.db_id())) :: sql.DB
    local rows, err = db:query("SELECT body FROM kickside_event WHERE thread_id = $1 AND type = $2 ORDER BY seq",
        { crm_id, types.EVENTS.RECORD_UPDATED })
    db:release()
    test.is_nil(err)
    local out: { Map } = {}
    for _, row in ipairs(rows :: { Map }) do out[#out + 1] = assert(json.decode(tostring(row.body))) :: Map end
    return out
end

local function define()
    test.describe("CRM resolve of a field cleared at the source", function()
        test.it("clears a held field given empty and names it in unset", function()
            local crm_id, execute = setup()
            resolve(execute, crm_id, { name = "Ann", email = EMAIL, lead_status = "UNQUALIFIED", title = "CTO" })
            local result = resolve(execute, crm_id, { name = "Ann", email = EMAIL, lead_status = "", title = "CTO" })
            test.is_nil(result.record.values.lead_status)
            test.is_nil(stored(crm_id).lead_status)
            test.eq(stored(crm_id).title, "CTO")
            local events = updates(crm_id)
            test.eq(#events, 1)
            test.eq(#events[1].unset, 1)
            test.eq(events[1].unset[1], "lead_status")
            test.is_nil(events[1].set.lead_status)
        end)

        test.it("treats a blank value and an empty list as empty", function()
            local crm_id, execute = setup()
            resolve(execute, crm_id, { name = "Ann", email = EMAIL, lead_status = "UNQUALIFIED", title = "CTO" })
            resolve(execute, crm_id, { lead_status = "  ", title = {} })
            test.is_nil(stored(crm_id).lead_status)
            test.is_nil(stored(crm_id).title)
            test.eq(updates(crm_id)[1].unset[2], "title")
        end)

        test.it("appends nothing for an empty value of a field the record does not hold", function()
            local crm_id, execute = setup()
            resolve(execute, crm_id, { name = "Ann", email = EMAIL })
            resolve(execute, crm_id, { lead_status = "", title = "" })
            test.eq(#updates(crm_id), 0)
        end)

        test.it("keeps a required field given empty", function()
            local crm_id, execute = setup()
            resolve(execute, crm_id, { name = "Ann", email = EMAIL, lead_status = "UNQUALIFIED" })
            resolve(execute, crm_id, { name = "", lead_status = "" })
            test.eq(stored(crm_id).name, "Ann")
            test.is_nil(stored(crm_id).lead_status)
        end)

        test.it("stores no empty value on a new record", function()
            local crm_id, execute = setup()
            local result = resolve(execute, crm_id, { name = "Ann", email = EMAIL, lead_status = "" })
            test.eq(result.created, true)
            test.is_nil(stored(crm_id).lead_status)
            local db = assert(sql.get(types.db_id())) :: sql.DB
            local rows = assert(db:query("SELECT body FROM kickside_event WHERE thread_id = $1 AND type = $2",
                { crm_id, types.EVENTS.RECORD_CREATED }))
            db:release()
            test.is_nil((assert(json.decode(tostring((rows :: { Map })[1].body))) :: Map).values.lead_status)
        end)
    end)
end

local run_cases = test.run_cases(define)
return { run = function(options) return run_cases(options) end }
