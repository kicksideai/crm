-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The CRM's own copies of record files (#1640). uploads asks the caller to
-- reserve a copy's id and lease before it makes the copy and to keep that
-- reservation until the copy is collected; a row here is that reservation.
-- A copy is referenced while an active attachment edge of a record that still
-- exists names its download (file:<upload_id>). Every function answers
-- (value, err).
local sql = require("sql")

local M = {}

type Executor = sql.DB | sql.Transaction
type Row = { [string]: unknown }
type Asset = { crm_id: string, asset_id: string, upload_id: string }

M.EDGE_TYPE = "attachment"

local function rows_of(value: unknown): { Row }
    return type(value) == "table" and value :: { Row } or {}
end

-- reserve(...) -> the copy is held until lease_until, made or not; a repeated
-- reservation moves the lease.
function M.reserve(db: Executor, crm_id: string, asset_id: string, upload_id: string,
    lease_until: string, now: string): (boolean?, string?)
    local _, err = db:execute([[INSERT INTO kickside_crm_file_asset
        (crm_id, asset_id, upload_id, lease_until, created_at) VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (crm_id, asset_id) DO UPDATE SET lease_until = excluded.lease_until]],
        { crm_id, asset_id, upload_id, lease_until, now })
    if err then return nil, tostring(err) end
    return true, nil
end

-- unreferenced(db, now, limit) -> copies past their lease that no record
-- references any more, oldest lease first.
function M.unreferenced(db: Executor, now: string, limit: integer): ({ Asset }?, string?)
    local rows, err = db:query([[SELECT a.crm_id, a.asset_id, a.upload_id FROM kickside_crm_file_asset a
        WHERE a.lease_until <= $1 AND NOT EXISTS (
            SELECT 1 FROM kickside_crm_ref r JOIN kickside_crm_record_locator l
                ON l.crm_id = r.crm_id AND l.record_id = substr(r.from_ref, 5)
            WHERE r.crm_id = a.crm_id AND r.to_ref = 'file:' || a.upload_id
                AND r.edge_type = $2 AND r.active = $3 AND substr(r.from_ref, 1, 4) = 'crm:')
        ORDER BY a.lease_until, a.crm_id, a.asset_id LIMIT $4]], { now, M.EDGE_TYPE, true, limit })
    if err then return nil, tostring(err) end
    local out: { Asset } = {}
    for _, row in ipairs(rows_of(rows)) do
        out[#out + 1] = { crm_id = tostring(row.crm_id), asset_id = tostring(row.asset_id), upload_id = tostring(row.upload_id) }
    end
    return out, nil
end

function M.forget(db: Executor, crm_id: string, asset_id: string): (boolean?, string?)
    local _, err = db:execute("DELETE FROM kickside_crm_file_asset WHERE crm_id = $1 AND asset_id = $2", { crm_id, asset_id })
    if err then return nil, tostring(err) end
    return true, nil
end

-- next_lease(db, now) -> the earliest lease still running, or nil.
function M.next_lease(db: Executor, now: string): (string?, string?)
    local rows, err = db:query([[SELECT lease_until FROM kickside_crm_file_asset
        WHERE lease_until > $1 ORDER BY lease_until LIMIT 1]], { now })
    if err then return nil, tostring(err) end
    local row = rows_of(rows)[1]
    return row and tostring(row.lease_until) or nil, nil
end

return M
