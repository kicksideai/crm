-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Core retention owner for the CRM's own copies of record files (#1640).
-- Core runs it after projection progress, on its deadlines and on recovery.
-- A copy no record references any more, once its reservation lease has run
-- out, is reaped through uploads and forgotten. This covers a deleted record,
-- a file a field no longer names, and a copy completed after its record went.
local funcs = require("funcs")
local sql = require("sql")
local time = require("time")
local types = require("types")
local file_assets = require("file_assets")

local M = {}

M.REAP = "kickside.uploads:reap_component_upload"
M.OWNER_IMPL = "kickside.crm.binding:crm"
M.PAGE = 50
-- A copy uploads could not collect yet is looked at again this much later.
M.RETRY_MS = 30000

type Asset = { crm_id: string, asset_id: string, upload_id: string }

M.deps = {
    reap = function(request: any): (any, error?) return funcs.new():call(M.REAP, request) end,
    now = function(): string return os.date("!%Y-%m-%dT%H:%M:%SZ") :: string end,
}

local function failure(message: string): any
    return { success = false, error = errors.new({ message = message, kind = errors.INTERNAL, retryable = true }) }
end

local function with_db(work: (db: sql.DB) -> (any, string?)): (any, string?)
    local db, db_err = sql.get(types.db_id())
    if db_err or not db then return nil, "crm database unavailable: " .. tostring(db_err) end
    local value, err = work(db :: sql.DB)
    db:release()
    return value, err
end

local function code_of(err: any): string
    local details = type(err) == "userdata" and err:details() or {}
    return type(details) == "table" and tostring(details.code or "") or ""
end

local function ms_of(stamp: string): integer?
    local parsed, err = time.parse(time.RFC3339, stamp)
    if err or not parsed then return nil end
    return math.floor(parsed:unix_nano() / 1000000)
end

-- collect(asset) -> "reaped", "kept" (retry later) or nil and the error.
-- A refused reap, which no retry fixes, is logged and the row forgotten.
function M.collect(asset: Asset): (string?, string?)
    local _, reap_err = M.deps.reap({ component_id = asset.crm_id, version_id = asset.asset_id, owner_impl = M.OWNER_IMPL })
    if reap_err then
        if code_of(reap_err) ~= "asset_reap_denied" then
            if errors.is(reap_err, errors.CONFLICT) then return "kept", nil end
            return nil, tostring(reap_err)
        end
        require("logger"):named("kickside.crm.files"):warn("the CRM's copy of a record file was not dropped", {
            crm_id = asset.crm_id, asset_id = asset.asset_id, error = tostring(reap_err) })
    end
    local _, forget_err = with_db(function(db) return file_assets.forget(db, asset.crm_id, asset.asset_id) end)
    if forget_err then return nil, forget_err end
    return "reaped", nil
end

function M.run(): any
    local now = M.deps.now()
    local found, find_err = with_db(function(db) return file_assets.unreferenced(db, now, M.PAGE) end)
    if find_err then return failure("CRM file copy retention failed: " .. tostring(find_err)) end
    local assets = found :: { Asset }
    local deleted, kept = 0, 0
    for _, asset in ipairs(assets) do
        local outcome, err = M.collect(asset)
        if err then return failure("CRM file copy retention failed: " .. err) end
        if outcome == "reaped" then deleted = deleted + 1 else kept = kept + 1 end
    end
    local lease, lease_err = with_db(function(db) return file_assets.next_lease(db, now) end)
    if lease_err then return failure("CRM file copy retention deadline failed: " .. tostring(lease_err)) end
    local deadline_ms: integer? = nil
    if lease then
        local at = ms_of(lease :: string)
        if at then deadline_ms = at + 1000 end
    end
    if kept > 0 then
        local retry = (ms_of(now) or 0) + M.RETRY_MS
        deadline_ms = deadline_ms and math.min(deadline_ms, retry) or retry
    end
    return { success = true, deleted = deleted, needs_continue = deleted > 0 and #assets == M.PAGE,
        deadline_ms = deadline_ms }
end

return M
