-- Runs the real command path repeatedly; no catch-up, sleep, or retry between
-- create and update. Parking the background slot makes the old race deterministic:
-- the slot stays enabled but its run is deferred far ahead, the state Core leaves
-- an idle projection in, so only the writer's own write token dispatches it.
-- With wait_deadline it only waits for the read model, to show how a wait ends.
local writer = require("writer")
local storage = require("storage")
local sql = require("sql")
local types = require("types")

local M = {}
type Map = { [string]: unknown }

-- The applied schema a storage call works against, loaded at the call.
local function applied(handle: sql.DB | sql.Transaction, crm_id: string): storage.Schema
    return assert(storage.load_schema(handle, crm_id))
end

function M.run(input: Map): Map
    local crm_id = tostring(input.crm_id)
    if input.wait_deadline then
        local caught, wait_err = writer.catch_up_read_model(crm_id, nil, tostring(input.wait_deadline))
        if not wait_err then return { ok = true, last_seq = (caught :: Map).last_seq } end
        return { ok = false, error = tostring(wait_err), kind = (wait_err :: error):kind(),
            retryable = (wait_err :: error):retryable() }
    end
    local db = assert(sql.get(types.db_id())) :: sql.DB
    for iteration = 1, tonumber(input.iterations) or 40 do
        if input.park == true and iteration == 1 then
            local rows, err = db:query([[UPDATE kickside_job
                SET wake_enabled = TRUE, scheduled_at = '2099-01-01T00:00:00Z', dispatch_requested_at = NULL
                WHERE id = (SELECT job_id FROM kickside_projection_cursor
                    WHERE thread_id = $1) AND status = 'pending'
                RETURNING id]], { crm_id })
            if err or not rows or #rows ~= 1 then
                db:release()
                return { ok = false, error = "failed to park idle projection: " .. tostring(err) }
            end
        end
        local record_id = tostring(input.prefix) .. ":" .. tostring(iteration)
        local created, create_err = writer.create_record(crm_id, record_id, "entity", { name = "created" })
        if not created then db:release(); return { ok = false, error = create_err } end
        local updated, update_err = writer.append(crm_id, { {
            type = types.EVENTS.RECORD_UPDATED,
            body = { record_id = record_id, object_type = "entity", set = { name = "updated" } },
        } })
        if not updated then db:release(); return { ok = false, error = update_err, iteration = iteration } end
        local record, read_err = storage.get(db, applied(db, crm_id), "entity", record_id)
        if read_err or not record or ((record :: Map).values :: Map).name ~= "updated" then
            db:release()
            return { ok = false, error = read_err or "update returned before durable record was visible", iteration = iteration }
        end
    end
    db:release()
    return { ok = true, iterations = input.iterations or 40 }
end

return M
