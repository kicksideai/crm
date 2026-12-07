-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- kickside.crm.files:asset_retention on the CRM's tables, uploads
-- stubbed: a copy goes once the last record referencing its file is gone and
-- its reservation lease has run out. The clock stands in 2000, so only the
-- rows these tests write are due.
local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local asset_retention = require("asset_retention")

type Map = { [string]: any }

local NOW = "2000-01-01T00:00:00Z"
local PAST = "1999-12-31T00:00:00Z"
local SOON = "2000-01-01T00:05:00Z"

local function exec(statement: string, args: { any })
    local db = assert(sql.get("app:db"))
    local _, err = db:execute(statement, args)
    db:release()
    test.is_nil(err, tostring(err))
end

local function reserve(crm_id: string, upload_id: string, lease_until: string): string
    local asset_id = uuid.v4()
    exec([[INSERT INTO kickside_crm_file_asset (crm_id, asset_id, upload_id, lease_until, created_at)
        VALUES ($1, $2, $3, $4, $5)]], { crm_id, asset_id, upload_id, lease_until, PAST })
    return asset_id
end

local function record(crm_id: string, record_id: string)
    exec([[INSERT INTO kickside_crm_record_locator (crm_id, record_id, object_type, created_at, updated_at)
        VALUES ($1, $2, 'person', $3, $3)]], { crm_id, record_id, PAST })
end

local function forget_record(crm_id: string, record_id: string)
    exec("DELETE FROM kickside_crm_record_locator WHERE crm_id = $1 AND record_id = $2", { crm_id, record_id })
end

local function link(crm_id: string, record_id: string, upload_id: string, active: boolean)
    exec([[INSERT INTO kickside_crm_ref (crm_id, ref_id, from_ref, edge_type, to_ref, attrs, active, source, updated_at)
        VALUES ($1, $2, $3, 'attachment', $4, '{}', $5, NULL, $6)]],
        { crm_id, uuid.v4(), "crm:" .. record_id, "file:" .. upload_id, active, PAST })
end

local function unlink(crm_id: string, record_id: string, upload_id: string)
    exec("DELETE FROM kickside_crm_ref WHERE crm_id = $1 AND from_ref = $2 AND to_ref = $3",
        { crm_id, "crm:" .. record_id, "file:" .. upload_id })
end

local function held(crm_id: string, asset_id: string): boolean
    local db = assert(sql.get("app:db"))
    local rows, err = db:query("SELECT 1 AS held FROM kickside_crm_file_asset WHERE crm_id = $1 AND asset_id = $2",
        { crm_id, asset_id })
    db:release()
    test.is_nil(err, tostring(err))
    return type(rows) == "table" and #rows == 1
end

local function ms(stamp: string): integer
    local time = require("time")
    return math.floor(assert(time.parse(time.RFC3339, stamp)):unix_nano() / 1000000)
end

local function define_tests()
    test.describe("CRM record file copy retention", function()
        local original = asset_retention.deps
        local reaped: { Map } = {}
        local answer: (request: Map) -> (any, any) = function() return { deleted = true }, nil end

        test.before_each(function()
            reaped = {}
            answer = function() return { deleted = true }, nil end
            asset_retention.deps = {
                now = function() return NOW end,
                reap = function(request: Map)
                    reaped[#reaped + 1] = request
                    return answer(request)
                end,
            }
        end)
        test.after_each(function() asset_retention.deps = original end)

        local function run(): Map
            local result = asset_retention.run()
            test.eq(result.success, true, tostring(result.error))
            return result
        end

        test.it("reaps a copy no record references once its lease ran out, and forgets it", function()
            local crm_id, upload_id = uuid.v4(), uuid.v4()
            local asset_id = reserve(crm_id, upload_id, PAST)
            local result = run()
            test.eq(result.deleted, 1)
            test.eq(#reaped, 1)
            test.eq(reaped[1].component_id, crm_id)
            test.eq(reaped[1].version_id, asset_id)
            test.eq(reaped[1].owner_impl, "kickside.crm.binding:crm")
            test.eq(held(crm_id, asset_id), false)
        end)

        test.it("keeps a copy while another record still references its file, and reaps it after the last", function()
            local crm_id, upload_id = uuid.v4(), uuid.v4()
            local asset_id = reserve(crm_id, upload_id, PAST)
            record(crm_id, "person:a")
            record(crm_id, "person:b")
            link(crm_id, "person:a", upload_id, true)
            link(crm_id, "person:b", upload_id, true)
            run()
            test.eq(#reaped, 0, "two records reference the file")

            unlink(crm_id, "person:a", upload_id)
            forget_record(crm_id, "person:a")
            run()
            test.eq(#reaped, 0, "one of two references removed: the copy stays")
            test.eq(held(crm_id, asset_id), true)

            unlink(crm_id, "person:b", upload_id)
            forget_record(crm_id, "person:b")
            run()
            test.eq(#reaped, 1, "the last reference removed: the copy goes")
            test.eq(held(crm_id, asset_id), false)
        end)

        test.it("counts neither an edge of a deleted record nor an inactive edge", function()
            local crm_id = uuid.v4()
            local late, retired = uuid.v4(), uuid.v4()
            reserve(crm_id, late, PAST)
            reserve(crm_id, retired, PAST)
            -- a completion that linked its edge after the record was deleted
            link(crm_id, "person:gone", late, true)
            record(crm_id, "person:kept")
            link(crm_id, "person:kept", retired, false)
            local result = run()
            test.eq(result.deleted, 2)
            test.eq(#reaped, 2)
        end)

        test.it("leaves a copy alone while its reservation runs and wakes when it ends", function()
            local crm_id, upload_id = uuid.v4(), uuid.v4()
            local asset_id = reserve(crm_id, upload_id, SOON)
            local result = run()
            test.eq(#reaped, 0, "uploads may still be making it")
            test.eq(held(crm_id, asset_id), true)
            test.eq(result.deadline_ms, ms(SOON) + 1000)
            exec("UPDATE kickside_crm_file_asset SET lease_until = $1 WHERE crm_id = $2", { PAST, crm_id })
            run()
            test.eq(#reaped, 1, "the lease ran out and no record took the file")
        end)

        test.it("runs again safely after the copy is gone", function()
            local crm_id, upload_id = uuid.v4(), uuid.v4()
            reserve(crm_id, upload_id, PAST)
            run()
            local again = run()
            test.eq(#reaped, 1)
            test.eq(again.deleted, 0)
        end)

        test.it("asks to continue while a full page was reaped, and stops after the rest", function()
            local crm_id = uuid.v4()
            for _ = 1, asset_retention.PAGE + 1 do reserve(crm_id, uuid.v4(), PAST) end
            local first = run()
            test.eq(first.deleted, asset_retention.PAGE)
            test.eq(first.needs_continue, true)
            local second = run()
            test.eq(second.deleted, 1)
            test.eq(second.needs_continue, false)
        end)

        test.it("keeps a copy uploads cannot collect yet and looks again soon", function()
            local crm_id, upload_id = uuid.v4(), uuid.v4()
            local asset_id = reserve(crm_id, upload_id, PAST)
            answer = function()
                return nil, errors.new({ kind = errors.CONFLICT, retryable = true, message = "asset version is still being stored" })
            end
            local result = run()
            test.eq(result.deleted, 0)
            test.eq(held(crm_id, asset_id), true)
            test.not_nil(result.deadline_ms)
            test.is_true(result.deadline_ms <= ms(NOW) + asset_retention.RETRY_MS)
            exec("DELETE FROM kickside_crm_file_asset WHERE crm_id = $1", { crm_id })
        end)

        test.it("forgets a copy uploads refuses to collect, which no retry fixes", function()
            local crm_id, upload_id = uuid.v4(), uuid.v4()
            local asset_id = reserve(crm_id, upload_id, PAST)
            answer = function()
                return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "asset collection is unavailable",
                    details = { code = "asset_reap_denied" } })
            end
            local result = run()
            test.eq(result.deleted, 1)
            test.eq(held(crm_id, asset_id), false)
        end)

        test.it("fails for a retry on any other uploads error and keeps the copy", function()
            local crm_id, upload_id = uuid.v4(), uuid.v4()
            local asset_id = reserve(crm_id, upload_id, PAST)
            answer = function() return nil, errors.new({ kind = errors.UNAVAILABLE, message = "storage busy" }) end
            local result = asset_retention.run()
            test.eq(result.success, false)
            test.eq(result.error:retryable(), true)
            test.eq(held(crm_id, asset_id), true)
            exec("DELETE FROM kickside_crm_file_asset WHERE crm_id = $1", { crm_id })
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options: any): any return run_cases(options) end }
