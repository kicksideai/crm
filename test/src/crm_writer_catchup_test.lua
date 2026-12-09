local test = require("test")
local writer = require("writer")

type Map = { [string]: unknown }

-- A stub threads client: observe seals a fixed token, await answers with the
-- given result or error, and the cursor read returns the given cursor. Every
-- request is recorded, so the writer's wait is exercised without a live worker.
local function stub_client(await_result: unknown, await_err: unknown, cursor: Map?): (any, Map)
    local seen: Map = { cursor_reads = 0 }
    local client = {
        observe_projection = function(_self: any, request: Map): (unknown?, unknown?)
            seen.observe = request
            return { token = "sealed-head" }, nil
        end,
        await_projection = function(_self: any, request: Map): (unknown?, unknown?)
            seen.await = request
            return await_result, await_err
        end,
        get_projection_cursor = function(_self: any, _request: Map): (unknown?, unknown?)
            seen.cursor_reads = (seen.cursor_reads :: number) + 1
            return { cursor = cursor or {} }, nil
        end,
    }
    return client, seen
end

local function stopped(): error
    return errors.new({ kind = errors.CONFLICT, retryable = true, message = "projection cursor is not active",
        details = { reason = "cursor_inactive" } })
end

local function define_tests()
    test.describe("CRM writer projection wait", function()
        test.it("seals the thread head and waits for its token", function()
            local client, seen = stub_client({ covered = true }, nil)
            local result, err = writer._catch_up_for_test(client, "crm-thread", 9)
            test.is_nil(err)
            test.eq((result :: Map).covered, true)
            test.eq((result :: Map).last_seq, 9)
            test.eq(((seen.observe :: Map).through), "head")
            test.eq(((seen.observe :: Map).thread_id), "crm-thread")
            test.eq(((seen.await :: Map).token), "sealed-head")
            test.eq(((seen.await :: Map).thread_id), "crm-thread")
            test.is_nil((seen.await :: Map).deadline)
        end)

        -- A caller with no append sequence (a read, a Resolve that wrote nothing)
        -- still gets an integer position: the cursor's, read after the wait.
        test.it("reports the cursor's committed position when the caller names no sequence", function()
            local client, seen = stub_client({ covered = true }, nil, { last_seq = 42, status = "active" })
            local result, err = writer._catch_up_for_test(client, "crm-thread", nil)
            test.is_nil(err)
            test.eq((result :: Map).last_seq, 42)
            test.is_true(type((result :: Map).last_seq) == "number" and ((result :: Map).last_seq :: number) % 1 == 0)
            test.eq(seen.cursor_reads, 1)
        end)

        test.it("reports the caller's sequence without reading the cursor", function()
            local client, seen = stub_client({ covered = true }, nil, { last_seq = 42, status = "active" })
            local result = writer._catch_up_for_test(client, "crm-thread", 9)
            test.eq((result :: Map).last_seq, 9)
            test.eq(seen.cursor_reads, 0)
        end)

        -- An append's write token makes Core dispatch the projection; a sealed
        -- head does not. The writer waits on its own write by that token.
        test.it("waits on an append's write token without sealing the head", function()
            local client, seen = stub_client({ covered = true }, nil)
            local result, err = writer._catch_up_for_test(client, "crm-thread", 9, nil, "write-token")
            test.is_nil(err)
            test.eq((result :: Map).covered, true)
            test.is_nil(seen.observe)
            test.eq(((seen.await :: Map).token), "write-token")
            test.eq(((seen.await :: Map).kind) ~= nil, true)
        end)

        -- A caller with a deadline (a sync round's work deadline) waits on the
        -- projection only until then; the wait is the threads contract's.
        test.it("bounds the wait by the caller's deadline", function()
            local client, seen = stub_client({ covered = true }, nil)
            local _, err = writer._catch_up_for_test(client, "crm-thread", 9, "2026-10-04T00:12:08Z")
            test.is_nil(err)
            test.eq((seen.await :: Map).deadline, "2026-10-04T00:12:08Z")
        end)

        test.it("refuses success, retryably, when the head is not covered by the deadline", function()
            local client = stub_client({ covered = false }, nil)
            local result, err = writer._catch_up_for_test(client, "crm-thread", 9)
            test.is_nil(result)
            test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
            test.is_true((err :: error):retryable(), tostring(err))
            test.is_true(tostring(err):find("did not catch up before the deadline", 1, true) ~= nil, tostring(err))
        end)

        -- A drain projection that dead-letters records the real failure on its
        -- cursor's last_error. The surfaced write error must carry that cause.
        test.it("surfaces a stopped cursor's recorded cause", function()
            local cause = "projection dead-lettered after max attempts: sink apply rejected record entity:42: value too long"
            local client, seen = stub_client(nil, stopped(), { last_seq = 95635, status = "paused", last_error = cause })
            local result, err = writer._catch_up_for_test(client, "crm-thread", 98456)
            test.is_nil(result)
            test.eq(seen.cursor_reads, 1)
            local message = tostring(err)
            test.is_true(message:find(cause, 1, true) ~= nil, message)
            test.is_true(message:find("projection stopped at last_seq=95635", 1, true) ~= nil, message)
            test.is_true(message:find("(required 98456, status paused)", 1, true) ~= nil, message)
        end)

        test.it("names an empty stop cause explicitly", function()
            local client = stub_client(nil, stopped(), { last_seq = 10, status = "paused", last_error = "" })
            local _, err = writer._catch_up_for_test(client, "crm-thread", 20)
            test.is_true(tostring(err):find("stopped with no recorded cause", 1, true) ~= nil, tostring(err))
        end)

        test.it("passes any other wait failure through without reading the cursor", function()
            local changed = errors.new({ kind = errors.CONFLICT, retryable = true, message = "projection cursor changed",
                details = { reason = "cursor_changed" } })
            local client, seen = stub_client(nil, changed)
            local result, err = writer._catch_up_for_test(client, "crm-thread", 9)
            test.is_nil(result)
            test.eq(seen.cursor_reads, 0)
            test.is_true(errors.is(err, errors.CONFLICT), tostring(err))
            test.is_true((err :: error):retryable(), tostring(err))
            test.is_true(tostring(err):find("projection cursor changed", 1, true) ~= nil, tostring(err))
        end)
    end)
end

return { run = test.run_cases(define_tests) }
