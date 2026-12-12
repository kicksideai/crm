-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local sql = require("sql")
local time = require("time")
local uuid = require("uuid")
local files = require("files")
local file_assets = require("file_assets")
local records = require("upload_query_repo")
local resources = require("uploads_resources")
local content = require("artifact_content_repo")
local uploads = require("uploads")
local attachment_ingest = require("attachment_ingest")

local M = {}
M.OWNER_IMPL = "kickside.crm.binding:crm"
M.LEASE_MS = 5 * 60 * 1000
M.RETRY_MS = 30 * 1000
type Row = { [string]: any }

function M.upload_id(crm_id: string, record_id: string, provider: string, ref: string, attempt: integer): (string?, error?)
    return uuid.v5("6ba7b811-9dad-11d1-80b4-00c04fd430c8",
        table.concat({ crm_id, record_id, provider, ref, tostring(attempt) }, "\0"))
end

local function map(value: any): Row
    return type(value) == "table" and value or {}
end

local function proven(db: sql.DB, key: file_assets.Key, source: Row): (boolean, error?)
    local metadata = map(source.metadata)
    local origin = map(metadata.crm_files)
    if origin.crm_id ~= key.crm_id or type(origin.record_id) ~= "string"
        or type(origin.provider) ~= "string" or type(origin.ref) ~= "string" then return false, nil end
    -- Uploads binds the current download ID to the authenticated CRM token.
    -- Older downloads used a random ID and first projected the originating
    -- record edge. Require that edge and the same provenance CRM reads use.
    local legacy = source.uuid:sub(15, 15) == "4" and metadata.source == origin.provider
        and type(metadata.__upload_token) == "string" and metadata.__upload_token ~= ""
        and metadata.parent_upload_id == nil
    local rows, err = file_assets.references(db, key)
    if err then return false, err end
    for _, row in ipairs(rows or {}) do
        local attrs, decode_err = json.decode(row.attrs)
        if decode_err then return false, decode_err end
        if type(attrs) == "table" and attrs.provider == origin.provider and attrs.ref == origin.ref then
            if legacy and row.from_ref == "crm:" .. origin.record_id then return true, nil end
            local attempt = math.tointeger(tonumber(attrs.attempt) or 1)
            if attempt then
                local expected, id_err = M.upload_id(key.crm_id, origin.record_id, origin.provider, origin.ref, attempt)
                if id_err then return false, id_err end
                if expected == source.uuid then return true, nil end
            end
        end
    end
    return false, nil
end

-- Use the same reserved component-file store as Uploads adoption. Durable
-- CRM provenance authorizes this work even after the callback or uploader's
-- access has expired. Source reads are bounded by attachment ingest's limit.
local function missing_result(message: string): error
    return errors.new({ kind = errors.INTERNAL, message = message, retryable = true,
        details = { code = "asset_copy_failed" } })
end

local function copy(db: sql.DB, key: file_assets.Key, asset_id: string, lease: integer): (string?, error?)
    local source, err = records.get(key.to_ref:sub(6))
    if errors.is(err, errors.NOT_FOUND) then return "ignored", nil end
    if err or not source then return nil, err or missing_result("Uploads returned no source record") end
    local accepted, proof_err = proven(db, key, source)
    if proof_err then return nil, proof_err end
    local filename = map(source.metadata).filename or "attachment"
    local size = tonumber(source.size)
    if not accepted or not size or size < 0 or size > attachment_ingest.MAX_BYTES
        or files.unsupported_type(source.mime_type, filename) or source.storage_state == "failed" then
        return "ignored", nil
    end
    if source.storage_state ~= "completed" then return "pending", nil end

    local backend, storage_err = resources.get_storage(source.storage_id)
    if storage_err or not backend then return nil, storage_err or missing_result("Uploads returned no storage backend") end
    local bytes, read_err = content.read_prefix(backend, source.storage_path, size + 1)
    if read_err then return nil, read_err end
    if type(bytes) ~= "string" or #bytes ~= size then
        return nil, errors.new({ kind = errors.CONFLICT, message = "upload bytes do not match their recorded size",
            details = { code = "upload_size_mismatch" } })
    end
    local stored, store_err = uploads.store_component_file(key.crm_id, asset_id, bytes, filename,
        source.mime_type, M.OWNER_IMPL, lease, source.content_sha256)
    if store_err or not stored then return nil, store_err or missing_result("Uploads returned no stored copy") end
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
