local test = require("test")
local writer = require("writer")
local time = require("time")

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

local function changed(): error
    return errors.new({ kind = errors.CONFLICT, retryable = true, message = "projection cursor changed",
        details = { reason = "cursor_changed" } })
end

-- A threads client whose waits answer in turn from answers: an error, or a
-- result. Each seal gives a new token, so a wait again shows which head it
-- waited for.
local function changing_client(answers: { unknown }, cursor: Map?): (any, Map)
    local seen: Map = { observes = 0, awaits = {} }
    local client = {
        observe_projection = function(_self: any, _request: Map): (unknown?, unknown?)
            seen.observes = (seen.observes :: number) + 1
            return { token = "sealed-head-" .. tostring(seen.observes) }, nil
        end,
        await_projection = function(_self: any, request: Map): (unknown?, unknown?)
            local awaits = seen.awaits :: { Map }
            awaits[#awaits + 1] = request
            local answer = answers[#awaits]
            if type(answer) == "userdata" then return nil, answer end
            return answer, nil
        end,
        get_projection_cursor = function(_self: any, _request: Map): (unknown?, unknown?)
            return { cursor = cursor or {} }, nil
        end,
    }
    return client, seen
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
        end)

        -- A sealed head is waited for no longer than Core's own bound, so a
        -- wait again after a cursor change stays within one wait (#1731).
        test.it("gives a sealed head without a caller's deadline Core's bound from now", function()
            local client, seen = stub_client({ covered = true }, nil)
            local before = time.now():unix()
            writer._catch_up_for_test(client, "crm-thread", 9)
            local deadline = (seen.await :: Map).deadline
            test.eq(writer.WAIT_SECONDS, 30)
            test.is_true(type(deadline) == "string", tostring(deadline))
            local at = (time.parse(time.RFC3339, deadline :: string)):unix()
            test.is_true(at >= before + 29 and at <= time.now():unix() + 30, tostring(deadline))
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
            test.is_nil((seen.await :: Map).deadline, "a write's own wait was given a deadline")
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
            local client, seen = stub_client(nil, stopped(), { last_seq = 95635, status = "invalid", last_error = cause })
            local result, err = writer._catch_up_for_test(client, "crm-thread", 98456)
            test.is_nil(result)
            test.eq(seen.cursor_reads, 1)
            local message = tostring(err)
            test.is_true(message:find(cause, 1, true) ~= nil, message)
            test.is_true(message:find("projection stopped at last_seq=95635", 1, true) ~= nil, message)
            test.is_true(message:find("(required 98456, status invalid)", 1, true) ~= nil, message)
        end)

        -- #1736: an administrator's pause is lifted by resume; the wait is
        -- tried again later rather than failing the write for good.
        test.it("fails retryably on a paused cursor, naming the pause and no stop", function()
            local client, seen = stub_client(nil, stopped(), { last_seq = 7, status = "paused", last_error = "" })
            local result, err = writer._catch_up_for_test(client, "crm-thread", 9)
            test.is_nil(result)
            test.eq(seen.cursor_reads, 1)
            test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
            test.is_true((err :: error):retryable(), tostring(err))
            local message = tostring(err)
            test.is_true(message:find("projection is paused at last_seq=7 (required 9)", 1, true) ~= nil, message)
            test.is_true(message:find("stopped", 1, true) == nil, message)
        end)

        test.it("fails as before, not as one to retry, on an invalid cursor", function()
            local client = stub_client(nil, stopped(), { last_seq = 7, status = "invalid", last_error = "fold rejected event 8" })
            local _, err = writer._catch_up_for_test(client, "crm-thread", 9)
            test.is_true(errors.is(err, errors.INTERNAL), tostring(err))
            test.is_true((err :: error):retryable() ~= true, tostring(err))
        end)

        test.it("names an empty stop cause explicitly", function()
            local client = stub_client(nil, stopped(), { last_seq = 10, status = "invalid", last_error = "" })
            local _, err = writer._catch_up_for_test(client, "crm-thread", 20)
            test.is_true(tostring(err):find("stopped with no recorded cause", 1, true) ~= nil, tostring(err))
        end)

        test.it("passes any other wait failure through without reading the cursor", function()
            local failed = errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "threads unavailable" })
            local client, seen = stub_client(nil, failed)
            local result, err = writer._catch_up_for_test(client, "crm-thread", 9)
            test.is_nil(result)
            test.eq(seen.cursor_reads, 0)
            test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
            test.is_true((err :: error):retryable(), tostring(err))
            test.is_true(tostring(err):find("threads unavailable", 1, true) ~= nil, tostring(err))
        end)

        -- #1731: a cursor reset or replaced while the head was sealed.
        test.it("seals the head anew when its cursor changed, and waits within the same deadline", function()
            local client, seen = changing_client({ changed(), { covered = true } })
            local result, err = writer._catch_up_for_test(client, "crm-thread", 9, "2099-01-01T00:00:00Z")
            test.is_nil(err)
            test.eq((result :: Map).covered, true)
            test.eq(#(seen.awaits :: { Map }), 2)
            test.eq(seen.observes, 2)
            test.eq((seen.awaits :: { Map })[2].token, "sealed-head-2", "the wait again was on the stale head")
            test.eq((seen.awaits :: { Map })[2].deadline, "2099-01-01T00:00:00Z")
        end)

        test.it("waits again within the deadline it gave itself", function()
            local client, seen = changing_client({ changed(), { covered = true } })
            local _, err = writer._catch_up_for_test(client, "crm-thread", 9)
            test.is_nil(err)
            local awaits = seen.awaits :: { Map }
            test.not_nil(awaits[1].deadline)
            test.eq(awaits[2].deadline, awaits[1].deadline, "the wait again had a deadline of its own")
        end)

        -- Core answers a wait past its deadline as not covered: the waits end there.
        test.it("refuses success, retryably, when the cursor changed until the deadline", function()
            local client, seen = changing_client({ changed(), changed(), { covered = false } })
            local result, err = writer._catch_up_for_test(client, "crm-thread", 9, "2099-01-01T00:00:00Z")
            test.is_nil(result)
            test.eq(#(seen.awaits :: { Map }), 3)
            test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
            test.is_true((err :: error):retryable(), tostring(err))
        end)

        -- #1731 review N-1: Core checks the cursor before the deadline, so a
        -- stale seal past it meets cursor_changed again; the local clock ends
        -- the waits again, as Leads does.
        test.it("waits no more once the deadline passed, though the cursor changed", function()
            local client, seen = changing_client({ changed(), { covered = true } })
            local result, err = writer._catch_up_for_test(client, "crm-thread", 9, "2026-01-01T00:00:00Z")
            test.is_nil(result)
            test.eq(#(seen.awaits :: { Map }), 1, "the wait went again past the deadline")
            test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
            test.is_true((err :: error):retryable(), tostring(err))
            test.is_true(tostring(err):find("did not catch up before the deadline (required 9): its cursor changed", 1, true) ~= nil,
                tostring(err))
        end)

        test.it("reseals when the current instant is earlier in the deadline's second", function()
            local now = time.now()
            while now:unix_nano() % time.SECOND > 400 * time.MILLISECOND do
                time.sleep("20ms")
                now = time.now()
            end
            local deadline = time.unix(now:unix(), 950 * time.MILLISECOND):utc():format(time.RFC3339NANO)
            local client, seen = changing_client({ changed(), { covered = true } })
            local result, err = writer._catch_up_for_test(client, "crm-thread", 9, deadline)
            test.is_nil(err)
            test.eq((result :: Map).covered, true)
            test.eq(seen.observes, 2)
            test.eq((seen.awaits :: { Map })[2].deadline, deadline)
        end)

        test.it("does not wait again on an append's write token", function()
            local client, seen = changing_client({ changed(), { covered = true } })
            local result, err = writer._catch_up_for_test(client, "crm-thread", 9, nil, "write-token")
            test.is_nil(result)
            test.eq(#(seen.awaits :: { Map }), 1)
            test.eq(seen.observes, 0)
            test.is_true(errors.is(err, errors.CONFLICT), tostring(err))
            test.is_true(tostring(err):find("projection cursor changed", 1, true) ~= nil, tostring(err))
        end)

        test.it("does not wait again on a stopped cursor", function()
            local client, seen = changing_client({ stopped(), { covered = true } },
                { last_seq = 3, status = "invalid", last_error = "dead-lettered" })
            local result, err = writer._catch_up_for_test(client, "crm-thread", 9, "2099-01-01T00:00:00Z")
            test.is_nil(result)
            test.eq(#(seen.awaits :: { Map }), 1)
            test.is_true(tostring(err):find("dead-lettered", 1, true) ~= nil, tostring(err))
        end)
    end)
end

return { run = test.run_cases(define_tests) }
