-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local types = require("types")

local M = {}
type Executor = sql.DB | sql.Transaction
type Row = { [string]: any }
type Key = { crm_id: string, to_ref: string }

local ATTACHMENT = [[active AND edge_type = 'attachment' AND from_ref LIKE 'crm:%' AND to_ref LIKE 'file:%']]
local ATTACHMENTS_FOR_FILE = [[ FROM kickside_crm_ref WHERE crm_id = $1 AND to_ref = $2 AND ]] .. ATTACHMENT
local LIVE = "SELECT 1" .. ATTACHMENTS_FOR_FILE
local INSERT = [[INSERT INTO kickside_crm_file_asset (crm_id, to_ref, state, due_at)
    VALUES ($1, $2, 'pending', 0) ON CONFLICT (crm_id, to_ref) ]]

function M.with_db(work: (sql.DB) -> (any, error?)): (any, error?)
    local db, err = sql.get(types.db_id())
    if err then return nil, errors.wrap(err, "open CRM file storage") end
    if not db then return nil, errors.new({ kind = errors.UNAVAILABLE, message = "CRM file storage unavailable" }) end
    local result, work_err = work(db)
    db:release()
    return result, work_err
end

function M.in_tx(db: sql.DB, work: (sql.Transaction) -> (any, error?)): (any, error?)
    local tx, err = db:begin()
    if err then return nil, err end
    if not tx then return nil, errors.new({ kind = errors.UNAVAILABLE, message = "CRM file transaction unavailable" }) end
    local result, work_err = work(tx)
    if work_err then tx:rollback(); return nil, work_err end
    local _, commit_err = tx:commit()
    if commit_err then tx:rollback(); return nil, commit_err end
    return result, nil
end

function M.ready(crm_id: string, to_ref: string): (string?, error?)
    return M.with_db(function(db)
        local rows, err = db:query([[SELECT asset_id FROM kickside_crm_file_asset
            WHERE crm_id = $1 AND to_ref = $2 AND state = 'ready' AND due_at IS NULL]], { crm_id, to_ref })
        return rows and rows[1] and rows[1].asset_id, err
    end)
end

-- Reference folds and collection update the same row. Once reaping wins,
-- a new reference waits for a fresh version after the fenced copy is gone.
function M.reference(db: Executor, crm_id: string, to_ref: string): error?
    local _, err = db:execute(INSERT .. [[DO UPDATE SET due_at = CASE
        WHEN kickside_crm_file_asset.state IN ('ready', 'ignored') THEN NULL
        ELSE kickside_crm_file_asset.due_at END]], { crm_id, to_ref })
    return err
end

function M.unreference(db: Executor, crm_id: string, to_ref: string): error?
    local _, err = db:execute([[UPDATE kickside_crm_file_asset SET due_at = 0
        WHERE crm_id = $1 AND to_ref = $2 AND state IN ('pending', 'ready', 'ignored') AND NOT EXISTS (]]
        .. LIVE .. ")", { crm_id, to_ref })
    return err
end

function M.destroy(db: Executor, crm_id: string): error?
    local _, err = db:execute([[UPDATE kickside_crm_file_asset SET due_at = 0
        WHERE crm_id = $1 AND state IN ('pending', 'ready', 'ignored')]], { crm_id })
    return err
end

function M.upgrade_page(db: sql.DB, limit: integer): (boolean?, error?)
    local pending, lookup_err = db:query("SELECT id FROM kickside_crm_file_upgrade WHERE id = 1")
    if lookup_err then return nil, lookup_err end
    if not pending or not pending[1] then return false, nil end
    -- The cursor moves in the same transaction as its enqueues. Lock it before
    -- taking a page so overlapping owner passes cannot advance it out of order.
    return M.in_tx(db, function(tx)
        local cursors, err = tx:query([[UPDATE kickside_crm_file_upgrade SET id = id WHERE id = 1
            RETURNING crm_id, to_ref, from_ref]])
        if err then return nil, err end
        local cursor = cursors and cursors[1]
        if not cursor then return false, nil end
        local page, page_err = tx:query([[SELECT crm_id, to_ref, from_ref FROM kickside_crm_ref WHERE ]]
            .. ATTACHMENT .. [[ AND (crm_id, to_ref, from_ref) > ($1, $2, $3)
            ORDER BY crm_id, to_ref, from_ref LIMIT $4]], { cursor.crm_id, cursor.to_ref, cursor.from_ref, limit })
        if page_err then return nil, page_err end
        for _, row in ipairs(page or {}) do
            local _, insert_err = tx:execute(INSERT .. "DO NOTHING", { row.crm_id, row.to_ref })
            if insert_err then return nil, insert_err end
        end
        local last = page and page[limit]
        if last then
            local _, advance_err = tx:execute([[UPDATE kickside_crm_file_upgrade SET crm_id = $1, to_ref = $2,
                from_ref = $3 WHERE id = 1]], { last.crm_id, last.to_ref, last.from_ref })
            return true, advance_err
        end
        local _, done_err = tx:execute("DELETE FROM kickside_crm_file_upgrade WHERE id = 1")
        return false, done_err
    end)
end

function M.due(db: sql.DB, now: integer, limit: integer): ({ Key }?, error?)
    local rows, err = db:query([[SELECT crm_id, to_ref FROM kickside_crm_file_asset WHERE due_at <= $1
        ORDER BY due_at, crm_id, to_ref LIMIT $2]], { now, limit })
    return rows :: { Key }?, err
end

function M.deadline(db: sql.DB): (integer?, error?)
    local rows, err = db:query([[SELECT due_at FROM kickside_crm_file_asset WHERE due_at IS NOT NULL
        ORDER BY due_at, crm_id, to_ref LIMIT 1]])
    return rows and rows[1] and math.tointeger(tonumber(rows[1].due_at)), err
end

function M.references(db: Executor, key: Key): ({ Row }?, error?)
    return db:query("SELECT from_ref, attrs, attachment_provenance" .. ATTACHMENTS_FOR_FILE, { key.crm_id, key.to_ref })
end

local function live(db: Executor, key: Key): (boolean, error?)
    local rows, err = db:query(LIVE .. " LIMIT 1", { key.crm_id, key.to_ref })
    return rows ~= nil and rows[1] ~= nil, err
end

function M.claim(db: sql.DB, key: Key, now: integer, lease: integer, version: string, completed: boolean?): (Row?, error?)
    return M.in_tx(db, function(tx)
        local predicate = completed and "state = 'pending'" or "due_at <= $3"
        local params = { key.crm_id, key.to_ref }
        if not completed then params[3] = now end
        local rows, err = tx:query([[UPDATE kickside_crm_file_asset SET due_at = due_at WHERE crm_id = $1 AND to_ref = $2
            AND ]] .. predicate .. " RETURNING state, asset_id", params)
        if err then return nil, err end
        local row = rows and rows[1]
        if not row then return nil, nil end
        local active, live_err = live(tx, key)
        if live_err then return nil, live_err end

        local state, asset_id = row.state, row.asset_id
        if state == "reaping" or not active then
            if not asset_id then
                local _, delete_err = tx:execute("DELETE FROM kickside_crm_file_asset WHERE crm_id = $1 AND to_ref = $2",
                    { key.crm_id, key.to_ref })
                return nil, delete_err
            end
            state = "reaping"
        elseif state == "ready" or state == "ignored" then
            local _, protect_err = tx:execute([[UPDATE kickside_crm_file_asset SET due_at = NULL
                WHERE crm_id = $1 AND to_ref = $2]], { key.crm_id, key.to_ref })
            return nil, protect_err
        else
            state, asset_id = "copying", asset_id or version
        end

        local _, update_err = tx:execute([[UPDATE kickside_crm_file_asset SET state = $1, asset_id = $2, due_at = $3
            WHERE crm_id = $4 AND to_ref = $5]], { state, asset_id, lease, key.crm_id, key.to_ref })
        return { state = state, asset_id = asset_id }, update_err
    end)
end

function M.finish(db: sql.DB, key: Key, lease: integer, state: string, retry_at: integer?): (boolean?, error?)
    return M.in_tx(db, function(tx)
        local rows, err = tx:query([[UPDATE kickside_crm_file_asset SET due_at = due_at
            WHERE crm_id = $1 AND to_ref = $2 AND due_at = $3 RETURNING state]],
            { key.crm_id, key.to_ref, lease })
        if err then return nil, err end
        if not rows or not rows[1] then return false, nil end
        local active, live_err = live(tx, key)
        if live_err then return nil, live_err end
        if state == "collected" and not active then
            local _, delete_err = tx:execute("DELETE FROM kickside_crm_file_asset WHERE crm_id = $1 AND to_ref = $2",
                { key.crm_id, key.to_ref })
            return not delete_err, delete_err
        end
        local due = retry_at
        if state == "collected" then
            state, due = "pending", 0
        elseif not active and not due then
            due = 0
        end
        local _, update_err = tx:execute([[UPDATE kickside_crm_file_asset SET state = $1, due_at = NULLIF(CAST($2 AS BIGINT), -1),
            asset_id = CASE WHEN $1 = 'pending' AND $2 = 0 THEN NULL ELSE asset_id END
            WHERE crm_id = $3 AND to_ref = $4]], { state, due or -1, key.crm_id, key.to_ref })
        return not update_err, update_err
    end)
end

return M
