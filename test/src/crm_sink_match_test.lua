-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- An activity delivery can name its record by an address the CRM knows instead
-- of by id. A source that knows people by address logs activity on the people
-- the CRM holds and on nobody else.
local sql = require("sql")
local test = require("test")
local types = require("types")
local uuid = require("uuid")
local f = require("fixture")

type Map = { [string]: unknown }

local CONTACTS: Map = {
    version = "sink-match-v1",
    objects = { { id = "contact", type = "contact", label = "Contact", plural = "Contacts" } },
    attributes = {
        { id = "name", object_type = "contact", attr = "name", data_type = "text", config = { required = true } },
        { id = "email", object_type = "contact", attr = "email", data_type = "text", config = { alias = "email" } },
    },
}

local function meeting(address: unknown, fields: Map?): Map
    local input: Map = {
        kind = "activity", activity_type = "meeting", activity_id = "calendar:1", object_type = "contact",
        match = { alias_type = "email", alias_value = address }, occurred_at = "2026-03-02T09:00:00Z",
        payload = { title = "Review" },
    }
    for key, value in pairs(fields or {}) do input[key] = value end
    return input
end

local function activities(crm_id: string): { Map }
    return f.query("SELECT activity_id, record_id FROM kickside_crm_activity WHERE crm_id = $1", { crm_id })
end

local function define_tests()
    test.describe("CRM activity addressed by alias", function()
        local crm_id: string, execute: any = "", nil

        test.before_each(function()
            crm_id, execute = f.crm(CONTACTS)
            local made = f.call_sink(execute, f.request(crm_id, "contact:sam", { kind = "record", object_type = "contact",
                record_id = "contact:sam", values = { name = "Sam Roe", email = "sam@client.test" } }))
            test.eq(made.success, true, f.error_text(made))
        end)

        test.it("logs the activity on the record that carries the address", function()
            local logged = f.call_sink(execute, f.request(crm_id, "meeting:1", meeting("Sam@Client.test")))
            test.eq(logged.success, true, f.error_text(logged))
            test.eq(logged.result, "created")
            test.eq(logged.dest_ref.record_id, "contact:sam")
            local rows = activities(crm_id)
            test.eq(#rows, 1)
            test.eq(rows[1].record_id, "contact:sam")
        end)

        test.it("writes nothing for an address the CRM does not hold", function()
            local before = f.event_count(crm_id)
            local skipped = f.call_sink(execute, f.request(crm_id, "meeting:1", meeting("nobody@client.test")))
            test.eq(skipped.success, true, f.error_text(skipped))
            test.eq(skipped.result, "noop")
            test.eq(f.event_count(crm_id), before)
            test.eq(#f.receipt_rows(crm_id, "meeting:1"), 0)
        end)

        test.it("logs the same delivery once the CRM holds the address", function()
            local request = f.request(crm_id, "meeting:1", meeting("kim@client.test"))
            test.eq(f.call_sink(execute, request).result, "noop")
            f.call_sink(execute, f.request(crm_id, "contact:kim", { kind = "record", object_type = "contact",
                record_id = "contact:kim", values = { name = "Kim Lee", email = "kim@client.test" } }))
            local logged = f.call_sink(execute, request)
            test.eq(logged.result, "created", f.error_text(logged))
            test.eq(logged.dest_ref.record_id, "contact:kim")
        end)

        test.it("answers an identity without write access alike for a held and an unknown address, and as for an id", function()
            local owner = f.actor(uuid.v4())
            local shared = uuid.v7()
            f.provision(shared, owner, f.scope(), CONTACTS)
            f.call_sink(f.machine_execute(owner, f.scope()), f.request(shared, "contact:sam", { kind = "record", object_type = "contact",
                record_id = "contact:sam", values = { name = "Sam Roe", email = "sam@client.test" } }))
            local stranger = f.machine_execute(f.actor(uuid.v4()), f.scope())
            local held = f.call_sink(stranger, f.request(shared, "meeting:1", meeting("sam@client.test")))
            local unknown = f.call_sink(stranger, f.request(shared, "meeting:1", meeting("nobody@client.test")))
            local by_id = meeting("")
            by_id.match, by_id.object_type, by_id.record_id = nil, nil, "contact:sam"
            local addressed = f.call_sink(stranger, f.request(shared, "meeting:1", by_id))
            for _, answer in ipairs({ held, unknown, addressed }) do
                test.eq(answer.success, false)
                test.eq(answer.error.code, "permission_denied")
                test.eq(answer.error.message, held.error.message)
            end
            test.eq(#activities(shared), 0)
        end)

        test.it("finds one record, because the CRM refuses an address a second one carries", function()
            local second = f.call_sink(execute, f.request(crm_id, "contact:double", { kind = "record", object_type = "contact",
                record_id = "contact:double", values = { name = "Sam Again", email = "SAM@client.test" } }))
            test.eq(second.success, false)
            test.eq(#f.query("SELECT record_id FROM kickside_crm_alias WHERE crm_id = $1 AND alias_type = 'email'", { crm_id }), 1)
            local row = f.query("SELECT * FROM kickside_crm_alias WHERE crm_id = $1", { crm_id })[1]
            local db = assert(sql.get(types.db_id())) :: sql.DB
            local _, err = db:execute("INSERT INTO kickside_crm_alias (crm_id, object_scope, alias_type, alias_hash, record_id, source, updated_at)"
                .. " VALUES ($1, $2, $3, $4, 'contact:double', 'schema', $5)",
                { crm_id, row.object_scope, row.alias_type, row.alias_hash, row.updated_at })
            db:release()
            test.not_nil(err)
            local logged = f.call_sink(execute, f.request(crm_id, "meeting:1", meeting("sam@client.test")))
            test.eq(logged.dest_ref.record_id, "contact:sam", f.error_text(logged))
        end)

        test.it("refuses an alias type the object does not declare", function()
            local refused = f.call_sink(execute, f.request(crm_id, "meeting:1", meeting("+4930123", { match = { alias_type = "phone", alias_value = "+4930123" } })))
            test.eq(refused.success, false)
            test.eq(refused.error.retriable, false)
            test.contains(refused.error.message, "declares no phone alias")
        end)

        test.it("takes an object type only with a match", function()
            local by_id = meeting("", { record_id = "contact:sam" })
            by_id.match = nil
            local refused = f.call_sink(execute, f.request(crm_id, "meeting:typed", by_id))
            test.eq(refused.success, false)
            test.eq(refused.error.retriable, false)
            test.contains(refused.error.message, "object_type")
            by_id.object_type = nil
            local logged = f.call_sink(execute, f.request(crm_id, "meeting:typed", by_id))
            test.eq(logged.success, true, f.error_text(logged))
        end)

        test.it("refuses a match next to a record id, neither of the two, and a match without its parts", function()
            local neither = meeting("")
            neither.match, neither.object_type = nil, nil
            for _, input in ipairs({ neither, meeting("sam@client.test", { record_id = "contact:sam" }), meeting(""),
                meeting("sam@client.test", { object_type = "" }), meeting("sam@client.test", { match = "sam@client.test" }) }) do
                local refused = f.call_sink(execute, f.request(crm_id, "meeting:refused", input))
                test.eq(refused.success, false)
                test.eq(refused.error.retriable, false)
            end
            test.eq(#activities(crm_id), 0)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
