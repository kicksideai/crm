-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local sql = require("sql")
local time = require("time")
local uuid = require("uuid")
local files = require("files")
local file_assets = require("file_assets")
local assets = require("component_assets")
local identity = require("attachment_identity")
local attachment_ingest = require("attachment_ingest")

local M = {}
M.OWNER_IMPL = "kickside.crm.binding:crm"
M.LEASE_MS = 5 * 60 * 1000
M.RETRY_MS = 30 * 1000
type Row = { [string]: any }

local function map(value: any): Row
    return type(value) == "table" and value or {}
end

local function proven(db: sql.DB, key: file_assets.Key, upload_id: string, source: Row): (boolean, error?)
    local metadata = map(source.metadata)
    local origin = map(metadata.crm_files)
    if origin.crm_id ~= key.crm_id or type(origin.record_id) ~= "string"
        or type(origin.provider) ~= "string" or type(origin.ref) ~= "string" then return false, nil end
    local rows, err = file_assets.references(db, key)
    if err then return false, err end
    for _, row in ipairs(rows or {}) do
        local attrs, decode_err = json.decode(row.attrs)
        if decode_err then return false, decode_err end
        if type(attrs) == "table" and attrs.provider == origin.provider and attrs.ref == origin.ref then
            if row.attachment_provenance == "legacy" and row.from_ref == "crm:" .. origin.record_id
                and source.has_root_callback and metadata.source == origin.provider then
                return true, nil
            end
            local attempt = math.tointeger(tonumber(attrs.attempt) or 1)
            if attempt then
                local expected, id_err = identity.upload_id(key.crm_id, origin.record_id, origin.provider, origin.ref, attempt)
                if id_err then return false, id_err end
                if expected == upload_id then return true, nil end
            end
        end
    end
    return false, nil
end

local function copy(db: sql.DB, key: file_assets.Key, asset_id: string, lease: integer): (string?, error?)
    local upload_id = key.to_ref:sub(6)
    local _, err = assets.copy_completed_upload({
        upload_id = upload_id, component_id = key.crm_id, version_id = asset_id,
        owner_impl = M.OWNER_IMPL, lease_ms = lease, max_bytes = attachment_ingest.MAX_BYTES,
    }, function(source)
        if files.unsupported_type(source.mime_type, source.filename) then return false, nil end
        return proven(db, key, upload_id, source)
    end)
    if err then
        local code = (err:details() or {}).code
        if errors.is(err, errors.NOT_FOUND) and code == "upload_not_found"
            or errors.is(err, errors.PERMISSION_DENIED) and code == "upload_source_denied"
            or errors.is(err, errors.INVALID) and code == "asset_too_large" then
            return "ignored", nil
        end
        if errors.is(err, errors.CONFLICT) and code == "upload_pending" then return "pending", nil end
        return nil, err
    end
    return "ready", nil
end

function M.run(db: sql.DB, key: file_assets.Key, now: integer, completed: boolean?): (Row?, error?)
    local lease = now + M.LEASE_MS
    local version, id_err = uuid.v7()
    if not version then return nil, id_err end
    local claim, err = file_assets.claim(db, key, now, lease, version, completed)
    if err or not claim or claim.state == "reaping" then return claim, err end
    local state, copy_err = copy(db, key, claim.asset_id, lease)
    local retry_at = nil
    if not state then
        state, retry_at = "copying", now + M.RETRY_MS
    elseif state == "pending" then
        retry_at = now + M.RETRY_MS
    end
    local _, finish_err = file_assets.finish(db, key, lease, state :: string, retry_at)
    if finish_err then return nil, finish_err end
    if copy_err then return nil, copy_err end
    return { state = state }, nil
end

function M.on_complete(input: any): (boolean?, error?)
    return file_assets.with_db(function(db)
        local now = time.now():unix_nano() // 1000000
        local _, err = M.run(db, { crm_id = input.crm_id, to_ref = "file:" .. input.upload_id }, now, true)
        if err then return nil, err end
        return true, nil
    end)
end

return M
