-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Data Sync logs a meeting on the person the CRM knows by address. A person who
-- joins the CRM later gets it on the next check, though the source item is the same.
local json = require("json")
local test = require("test")
local time = require("time")
local uuid = require("uuid")
local f = require("fixture")

type Map = { [string]: unknown }

local CONTACTS: Map = {
    version = "sync-match-v1",
    objects = { { id = "contact", type = "contact", label = "Contact", plural = "Contacts" } },
    attributes = {
        { id = "name", object_type = "contact", attr = "name", data_type = "text", config = { required = true } },
        { id = "email", object_type = "contact", attr = "email", data_type = "text", config = { alias = "email" } },
    },
}

local MEETING = [[{kind: "activity", activity_type: "meeting", activity_id: payload.id, object_type: "contact",
    match: {alias_type: "email", alias_value: payload.address}, occurred_at: payload.starts_at}]]

local function wait_for(what: string, ready: () -> boolean)
    local deadline = time.now():add(30 * time.SECOND)
    while not ready() do
        if time.now():after(deadline) then error(what .. " did not happen in time") end
        time.sleep("100ms")
    end
end

local function drive(id: string): Map
    return f.query("SELECT round_seq, last_round_at, phase, last_error_json FROM kickside_automation_drive WHERE automation_id = $1 AND drive_key = 'main'", { id })[1] or {}
end

local function define_tests()
    test.describe("Data Sync into the CRM by address", function()
        test.it("logs a meeting on the first check after its person joins the CRM", function()
            local crm_id = uuid.v7()
            local actor = f.actor(uuid.v4())
            f.provision(crm_id, actor, f.scope(), CONTACTS)
            local execute = f.machine_execute(actor, f.scope())

            local made, install_err = execute:call("kickside.automation.agent:automations_manage", { action = "install", type = "kickside.sync:sync", input = {
                title = "Meetings", enabled = true,
                trigger = { v = 2, source = "app:sync_meetings", backfill = "all", config = { address = "kim@client.test" },
                    schedule = { type = "interval", expression = "1s" } },
                sink_port = "kickside.crm.sink:crm_records", sink_config = { crm_id = crm_id },
                transform = { kind = "expr", expr = MEETING },
            } })
            test.is_nil(install_err, tostring(install_err))
            local id = tostring(f.map(made).id)

            wait_for("the first check", function() return drive(id).last_round_at ~= nil end)
            test.eq(drive(id).phase, "active", tostring(json.encode(drive(id))))
            test.eq(#f.query("SELECT activity_id FROM kickside_crm_activity WHERE crm_id = $1", { crm_id }), 0)
            test.eq(#f.query("SELECT state FROM kickside_trigger_item_ledger WHERE owner_id = $1", { id }), 0)

            local joined = f.call_sink(execute, f.request(crm_id, "contact:kim", { kind = "record", object_type = "contact",
                record_id = "contact:kim", values = { name = "Kim Lee", email = "kim@client.test" } }))
            test.eq(joined.success, true, f.error_text(joined))

            wait_for("the meeting on the new contact", function()
                return #f.query("SELECT activity_id FROM kickside_crm_activity WHERE crm_id = $1 AND record_id = 'contact:kim'", { crm_id }) == 1
            end)

            local _, remove_err = execute:call("kickside.automation.agent:automations_manage", { action = "uninstall", id = id })
            test.is_nil(remove_err, tostring(remove_err))
        end)
    end)
end

return { run = test.run_cases(define_tests) }
