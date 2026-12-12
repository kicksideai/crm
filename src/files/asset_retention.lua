-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local time = require("time")
local sql = require("sql")
local asset_copy = require("asset_copy")
local file_assets = require("file_assets")

local M = {}
local PAGE = 25
local UPGRADE_PAGE = 100
local WORK_MS = 2000

local function now_ms(): integer
    return time.now():unix_nano() // 1000000
end

local function collect(db: sql.DB, key: file_assets.Key, asset_id: string, now: integer): (boolean?, error?)
    local reply, err = funcs.call("kickside.uploads:reap_component_upload", { component_id = key.crm_id, version_id = asset_id, owner_impl = asset_copy.OWNER_IMPL })
    local lease = now + asset_copy.LEASE_MS
    if err or type(reply) ~= "table" or type(reply.deleted) ~= "boolean" then
        local _, retry_err = file_assets.finish(db, key, lease, "reaping", now + asset_copy.RETRY_MS)
        return nil, retry_err or err or errors.new({ kind = errors.INTERNAL, message = "Uploads returned no collection result",
            details = { code = "invalid_asset_reap" } })
    end
    local _, finish_err = file_assets.finish(db, key, lease, "collected")
    return reply.deleted, finish_err
end

local function pass(db: sql.DB): (any, error?)
    local upgrade_more, err = file_assets.upgrade_page(db, UPGRADE_PAGE)
    if err then return nil, err end
    local start = now_ms()
    local rows, due_err = file_assets.due(db, start, PAGE)
    if due_err then return nil, due_err end
    local deleted = 0
    local work_err = nil
    for _, key in ipairs(rows or {}) do
        local now = now_ms()
        local result, copy_err = asset_copy.run(db, key, now)
        work_err = work_err or copy_err
        if result and result.state == "reaping" then
            local removed, collect_err = collect(db, key, result.asset_id, now)
            if removed then deleted = deleted + 1 end
            work_err = work_err or collect_err
        end
        if now_ms() - start >= WORK_MS then break end
    end
    local deadline, deadline_err = file_assets.deadline(db)
    if deadline_err then return nil, deadline_err end
    if upgrade_more then deadline = 0 end
    return { success = work_err == nil, error = work_err, deleted = deleted,
        needs_continue = deadline ~= nil and deadline <= now_ms(), deadline_ms = deadline }, nil
end

function M.run(): (any, error?)
    return file_assets.with_db(pass)
end

return M
