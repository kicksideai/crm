-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Attachment identity is stable within an attempt; uploads owns its state.
local funcs = require("funcs")
local security = require("security")
local sql = require("sql")
local time = require("time")
local uuid = require("uuid")
local types = require("types")
local file_assets = require("file_assets")
local writer = require("writer")
local files = require("files")
local component = require("component")
local reader = require("reader_internal")
local attachment_ingest = require("attachment_ingest")
local upload_tokens = require("upload_tokens")
local execution_identity = require("execution_identity")

local M = {}

M.ON_COMPLETE = "kickside.crm.files:on_upload_complete"
M.MAX_ATTEMPTS = 3
M.PENDING_TTL_MS = 24 * 60 * 60 * 1000
M.DETAIL_MAX = 200
M.BACKFILL_PAGE = 100
-- How many record errors a backfill names in its answer.
M.ERRORS_SHOWN = 5
-- Errors worth another download: the file may come later or access may return.
M.RETRYABLE = { download_failed = true, no_access = true, expired = true, conversion_failed = true }

-- The CRM's own copy of a downloaded file: uploads opens a personal
-- upload to its owner only, a component-owned one to READ on the component.
-- Each copy is reserved in file_assets before uploads makes it; the CRM's
-- retention (asset_retention) reaps it once no record references it.
M.ADOPT = "kickside.uploads:adopt_component_upload"
M.ASSET_LEASE_SECONDS = 300
-- Copy errors no later pass retries: the copy can never be made.
M.ASSET_FINAL = { asset_too_large = true }

local assets = {
    adopt = function(request: any) return funcs.new():call(M.ADOPT, request) end,
    reserve = function(crm_id: string, asset_id: string, upload_id: string, lease_until: string): (boolean?, string?)
        local db, db_err = sql.get(types.db_id())
        if db_err or not db then return nil, "crm database unavailable: " .. tostring(db_err) end
        local ok, err = file_assets.reserve(db, crm_id, asset_id, upload_id, lease_until,
            os.date("!%Y-%m-%dT%H:%M:%SZ") :: string)
        db:release()
        return ok, err
    end,
}

M.deps = {
    writer = writer, files = files, reader = reader, ingest = attachment_ingest,
    tokens = upload_tokens, identity = execution_identity, assets = assets,
}

type Map = { [string]: any }
type Item = { provider: string, ref: string, field: string }
type Counts = { downloaded: integer, failed: integer, skipped: integer, unlinked: integer, shared: integer,
    share_failed: integer, share_error: string? }

local function trim(value: any): string
    if type(value) == "number" then value = tostring(value) end
    if type(value) ~= "string" then return "" end
    return (value:gsub("^%s*(.-)%s*$", "%1"))
end

local function now(): string
    return os.date("!%Y-%m-%dT%H:%M:%SZ") :: string
end

local function detail(text: any): string
    local value = trim(tostring(text or ""))
    value = value:gsub("https?://%S+", "<url>")
    if #value > M.DETAIL_MAX then value = value:sub(1, M.DETAIL_MAX) end
    return value
end

-- link(crm_id, record_id, upload_id, attrs, active) -> writes the whole edge;
-- attrs replace the stored ones, so every write carries all of them.
function M.link(crm_id: string, record_id: string, upload_id: string, attrs: Map, active: boolean?): (boolean?, error?)
    return M.deps.writer.link_ref(crm_id, "crm:" .. record_id, files.EDGE_TYPE, "file:" .. upload_id, attrs, active ~= false)
end

-- Codes a provider's fetcher may report (contract §1); any other word is not
-- a code the CRM shows and reads as download_failed.
M.FETCH_CODES = {
    too_large = true, no_access = true, not_found = true, download_failed = true,
    unsupported_type = true, upload_failed = true,
}

-- error_code(message) -> the shared attachment error code of an ingest failure.
function M.error_code(message: string): (string, string)
    local provider_code, provider_detail = message:match("^fetch failed: ([%w_]+): (.*)$")
    if provider_code then
        if M.FETCH_CODES[provider_code] then return provider_code, provider_detail or "" end
        return "download_failed", message
    end
    if message == "too large" then return "too_large", message end
    if message:find("^upload failed:") then
        if message:lower():find("unsupported") or message:lower():find("type") then return "unsupported_type", message end
        return "upload_failed", message
    end
    return "download_failed", message
end

local function age_ms(stamp: any): number?
    local parsed, err = time.parse(time.RFC3339, trim(stamp))
    if err or not parsed then return nil end
    return time.now():sub(parsed):milliseconds()
end

M.unsupported_type = files.unsupported_type

-- The token binds all deliveries of one attempt to the same upload identity.
function M.upload_id(crm_id: string, record_id: string, provider: string, ref: string, attempt: integer): (string?, error?)
    return uuid.v5("6ba7b811-9dad-11d1-80b4-00c04fd430c8",
        table.concat({ crm_id, record_id, provider, ref, tostring(attempt) }, "\0"))
end

M.asset_id = files.asset_id

-- share(crm_id, upload_id) -> (asset_id, nil) or (nil, code): copies the
-- download into the CRM component's ownership, so READ on the CRM opens it.
-- Only the identity that downloaded the file may copy it.
function M.share(crm_id: string, upload_id: string): (string?, string?)
    local asset_id, id_err = M.asset_id(upload_id)
    if not asset_id then return nil, tostring(id_err) end
    local lease = time.now():utc():add(M.ASSET_LEASE_SECONDS * time.SECOND):format(time.RFC3339)
    local reserved, reserve_err = M.deps.assets.reserve(crm_id, asset_id, upload_id, lease)
    if not reserved then
        require("logger"):named("kickside.crm.files"):warn("the CRM's copy of a record file was not reserved", {
            crm_id = crm_id, upload_id = upload_id, error = tostring(reserve_err) })
        return nil, "asset_reservation_failed"
    end
    local _, err = M.deps.assets.adopt({ upload_id = upload_id, component_id = crm_id,
        version_id = asset_id, lease_until = lease })
    if err then
        local details = type(err) == "userdata" and err:details() or {}
        local code = trim(type(details) == "table" and details.code or "")
        return nil, code ~= "" and code or "asset_failed"
    end
    return asset_id, nil
end

-- ensure_asset(crm_id, record_id, edge) -> (outcome, code): a ready file
-- downloaded before the CRM kept its own copy gets one on the next pass.
-- "shared": the copy, or an error no retry fixes, is on the edge now;
-- "skipped": the edge needs nothing; "share_failed": the copy failed with
-- code for a reason a retry may fix, and the edge is left as it is.
function M.ensure_asset(crm_id: string, record_id: string, edge: Map): (string?, string?, error?)
    local attrs = type(edge.attrs) == "table" and edge.attrs or {}
    if trim(attrs.asset_id) ~= "" or M.ASSET_FINAL[trim(attrs.asset_error)] then return "skipped", nil, nil end
    local upload_id = trim(edge.to_ref):sub(6)
    local asset_id, code = M.share(crm_id, upload_id)
    if not asset_id and not M.ASSET_FINAL[code] then return "share_failed", code, nil end
    local next_attrs: Map = {}
    for key, value in pairs(attrs) do next_attrs[key] = value end
    next_attrs.asset_id, next_attrs.asset_error = asset_id, code
    local linked, err = M.link(crm_id, record_id, upload_id, next_attrs)
    if not linked then return nil, nil, err end
    return "shared", code, nil
end

-- retire(crm_id, record_id, edge) -> unlinks the edge; the download itself
-- stays. The CRM's copy of its file is reaped by asset_retention
-- once no other record references the file.
function M.retire(crm_id: string, record_id: string, edge: Map): (boolean?, error?)
    local _, err = M.deps.writer.unlink_ref(crm_id, "crm:" .. record_id, files.EDGE_TYPE, trim(edge.to_ref))
    if err then return nil, err end
    return true, nil
end

-- keep_asset(crm_id, record_id, upload_id, attrs) -> ensure_asset on the edge
-- fetch has just linked, when its file is ready already. link replaces the
-- edge's attrs, so a completion callback that ran before it lost its copy
-- there. uploads admits the callback together with the terminal state, so a
-- file not ready yet still has its callback ahead, after this link.
function M.keep_asset(crm_id: string, record_id: string, upload_id: string, attrs: Map): (boolean?, error?)
    local edge: Map = { to_ref = "file:" .. upload_id, attrs = attrs }
    local state, state_err = M.deps.files.state(crm_id, record_id, edge)
    if not state then return nil, state_err end
    if state.status ~= "ready" then return true, nil end
    local outcome, _, err = M.ensure_asset(crm_id, record_id, edge)
    if not outcome then return nil, err end
    return true, nil
end

function M.fetch(crm_id: string, record_id: string, item: Item, component_id: string, attempt: integer): (string?, error?)
    local actor = security.actor()
    if not actor then return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "no actor to download as" }) end
    local identity, capture_err = M.deps.identity.capture()
    if not identity then return nil, capture_err end
    local row, row_err = M.deps.identity.to_row(identity)
    if not row then return nil, row_err end

    local upload_id, id_err = M.upload_id(crm_id, record_id, item.provider, item.ref, attempt)
    if not upload_id then return nil, id_err end
    local attrs: Map = { provider = item.provider, ref = item.ref, attempt = attempt }
    local token, token_err = M.deps.tokens.pack({
        upload_id = upload_id,
        function_id = M.ON_COMPLETE,
        on_error_id = M.ON_COMPLETE,
        actor_id = row.actor_id,
        actor_context = row.actor_context,
        params = { crm_id = crm_id, record_id = record_id, attrs = attrs },
    })
    if token_err then return nil, errors.new({ kind = errors.INTERNAL, message = "upload token: " .. tostring(token_err) }) end

    local upload, ingest_err = M.deps.ingest.ingest({
        ref = item.ref, source = item.provider, component_id = component_id, actor_id = actor:id(),
        metadata = {
            __upload_token = token,
            crm_files = { crm_id = crm_id, record_id = record_id, provider = item.provider, ref = item.ref },
        },
    })
    if upload then
        local linked, link_err = M.link(crm_id, record_id, upload_id, attrs)
        if not linked then return nil, link_err end
        local kept, keep_err = M.keep_asset(crm_id, record_id, upload_id, attrs)
        if not kept then return nil, keep_err end
        local metadata = type(upload.metadata) == "table" and upload.metadata or {}
        return M.unsupported_type(upload.mime_type, metadata.filename) and "failed" or "downloaded", nil
    end
    if errors.is(ingest_err, errors.CONFLICT) then return "skipped", nil end
    local code, why = M.error_code(tostring(ingest_err))
    attrs.error, attrs.error_detail, attrs.updated_at = code, detail(why), now()
    local linked, fail_err = M.link(crm_id, record_id, upload_id, attrs)
    if not linked then return nil, fail_err end
    return "failed", nil
end

-- download_record(crm_id, record_id, component_id) -> counts. Per expected
-- file: no edge -> download; ready or young pending -> skip; pending older than
-- the token lifetime or a retryable failure opens the next attempt. A ready
-- file without the CRM's copy gets one (ensure_asset).
function M.download_record(crm_id: string, record_id: string, component_id: string): (Counts?, error?)
    local allowed, access_err = M.deps.writer.require_access(crm_id, component.ACCESS.WRITE)
    if not allowed then return nil, access_err end
    local counts: Counts = { downloaded = 0, failed = 0, skipped = 0, unlinked = 0, shared = 0, share_failed = 0 }
    local record, read_err = M.deps.reader.internal_get_record(crm_id, record_id)
    if read_err then return nil, read_err end
    if not record then return counts, nil end
    local expected, expected_err = M.deps.files.expected(crm_id, record :: Map)
    if not expected then return nil, expected_err end
    local edges, edge_err = M.deps.files.edges(crm_id, record_id, true)
    if not edges then return nil, edge_err end
    local by_key = M.deps.files.best_edges(edges)

    for _, item in ipairs(expected) do
        local edge = by_key[item.provider .. "\0" .. item.ref]
        local attempt = 1
        local go = edge == nil
        local ready = false
        if edge then
            local attrs = type(edge.attrs) == "table" and edge.attrs or {}
            local tries = math.floor(tonumber(attrs.attempt) or 1)
            if edge.active == false then
                go, attempt = true, tries + 1
            else
                local state, state_err = M.deps.files.state(crm_id, record_id, edge)
                if not state then return nil, state_err end
                local expired = state.status == "pending" and (age_ms(state.updated_at) or 0) > M.PENDING_TTL_MS
                if (expired or (state.status == "failed" and M.RETRYABLE[trim(state.error)])) and tries < M.MAX_ATTEMPTS then
                    go, attempt = true, tries + 1
                end
                ready = state.status == "ready"
            end
        end
        if go then
            local outcome, err = M.fetch(crm_id, record_id, item, component_id, attempt)
            if not outcome then return nil, err end
            counts[outcome] = counts[outcome] + 1
        elseif ready then
            local outcome, code, err = M.ensure_asset(crm_id, record_id, edge :: Map)
            if not outcome then return nil, err end
            counts[outcome] = counts[outcome] + 1
            if outcome == "share_failed" then counts.share_error = code end
        else
            counts.skipped = counts.skipped + 1
        end
    end
    local current, current_err = M.deps.files.edges(crm_id, record_id, true)
    if not current then return nil, current_err end
    local newest = M.deps.files.best_edges(current)
    for _, edge in ipairs(current) do
        local attrs = type(edge.attrs) == "table" and edge.attrs or {}
        local selected = newest[M.deps.files.edge_key(edge)]
        local selected_attrs = selected and type(selected.attrs) == "table" and selected.attrs or {}
        if edge.active ~= false and (tonumber(attrs.attempt) or 1) < (tonumber(selected_attrs.attempt) or 1) then
            local _, err = M.retire(crm_id, record_id, edge)
            if err then return nil, err end
            counts.unlinked = counts.unlinked + 1
            edge.active = false
        end
    end
    local unlinked, unlink_err = M.unlink_unnamed(crm_id, record_id, record :: Map, expected, current)
    if not unlinked then return nil, unlink_err end
    counts.unlinked = counts.unlinked + unlinked
    return counts, nil
end

-- unlink_unnamed(...) -> how many edges it retired: each edge whose file the
-- record's field no longer names (files.unnamed) is retired; the upload stays.
-- reference.unlinked, not a linked write with active=false: the files
-- automation reads a linked ready edge as a file that arrived late.
function M.unlink_unnamed(crm_id: string, record_id: string, record: Map, expected: { Item }, edges: { Map }): (integer?, error?)
    local dropped, err = M.deps.files.unnamed(crm_id, record, expected, edges)
    if not dropped then return nil, err end
    for _, edge in ipairs(dropped) do
        local _, unlink_err = M.retire(crm_id, record_id, edge)
        if unlink_err then return nil, unlink_err end
    end
    return #dropped, nil
end

-- own_upload(params, upload_id) -> true when upload_id is the upload this CRM
-- created for the token's attempt. Uploads hands the token of an archive on to
-- each extracted member, re-bound to the member's own id; a member is not a
-- file of the record, so its completion is not one of ours.
local function own_upload(params: Map, upload_id: string): boolean
    local attrs = type(params.attrs) == "table" and params.attrs or {}
    local expected = M.upload_id(trim(params.crm_id), trim(params.record_id), trim(attrs.provider), trim(attrs.ref),
        math.floor(tonumber(attrs.attempt) or 0))
    return expected == upload_id
end

-- Wake reference consumers after either upload outcome; state stays in uploads.
-- A completed download is copied into the CRM's ownership first; the callback
-- runs as the identity that downloaded it, the one uploads lets copy it.
-- A completion of any other upload (an archive member) changes nothing.
function M.on_upload_complete(args: any): (Map?, error?)
    local input = type(args) == "table" and args or {}
    local params = type(input.params) == "table" and input.params or {}
    if trim(params.crm_id) == "" or trim(params.record_id) == "" or trim(input.upload_id) == "" then
        return nil, errors.new({ kind = errors.INVALID, message = "upload callback without crm_id, record_id or upload_id" })
    end
    if not own_upload(params, trim(input.upload_id)) then
        require("logger"):named("kickside.crm.files"):info("upload callback for an upload the CRM did not create, ignored",
            { crm_id = trim(params.crm_id), record_id = trim(params.record_id), upload_id = trim(input.upload_id) })
        return { success = true, changed = false }, nil
    end
    -- A record deleted while its file was processed gets neither a copy nor an
    -- edge. One deleted after this read leaves an edge no record holds:
    -- asset_retention reaps its copy once the reservation lease runs out.
    local record, read_err = M.deps.reader.internal_get_record(trim(params.crm_id), trim(params.record_id))
    if read_err then return nil, read_err end
    if not record then return { success = true, changed = false }, nil end
    local attrs = type(params.attrs) == "table" and params.attrs or {}
    local edge_attrs: Map = { provider = attrs.provider, ref = attrs.ref, attempt = attrs.attempt }
    if trim(input.status) == "completed" then
        edge_attrs.asset_id, edge_attrs.asset_error = M.share(trim(params.crm_id), trim(input.upload_id))
    end
    local linked, err = M.link(trim(params.crm_id), trim(params.record_id), trim(input.upload_id), edge_attrs)
    if not linked then return nil, err end
    return { success = true, changed = true }, nil
end

-- backfill(crm_id, component_id, opts) -> counts over every record of every
-- object type with an attachment field, page by page. share_failed counts
-- ready files whose copy a retry may still make; share_errors names the
-- first few with their codes. A record whose field
-- value the provider cannot parse is counted in errors (the first few named)
-- and the backfill goes on; any other error stops it.
function M.backfill(crm_id: string, component_id: string, opts: any): (Map?, error?)
    local allowed, access_err = M.deps.writer.require_access(crm_id, component.ACCESS.WRITE)
    if not allowed then return nil, access_err end
    local options = type(opts) == "table" and opts or {}
    local types: { string } = {}
    local objects, objects_err = M.deps.reader.internal_objects(crm_id)
    if objects_err then return nil, objects_err end
    for _, object in ipairs(type(objects) == "table" and objects or {}) do
        local object_type = trim(object.type)
        local fields, fields_err = M.deps.files.file_fields(crm_id, object_type)
        if not fields then return nil, fields_err end
        if #fields > 0 and (trim(options.object_type) == "" or trim(options.object_type) == object_type) then
            types[#types + 1] = object_type
        end
    end
    local total: Map = { records = 0, downloaded = 0, failed = 0, skipped = 0, unlinked = 0, shared = 0, share_failed = 0,
        share_errors = {}, errors = 0, error_records = {}, object_types = types }
    for _, object_type in ipairs(types) do
        local offset = 0
        while true do
            local page, err = M.deps.reader.internal_list_records(crm_id, object_type, { limit = M.BACKFILL_PAGE, offset = offset })
            if not page then return nil, err end
            local rows = type(page.rows) == "table" and page.rows or {}
            for _, record in ipairs(rows) do
                local record_id = trim(record.record_id)
                local counts, download_err = M.download_record(crm_id, record_id, component_id)
                total.records = total.records + 1
                if counts then
                    total.downloaded = total.downloaded + counts.downloaded
                    total.failed = total.failed + counts.failed
                    total.skipped = total.skipped + counts.skipped
                    total.unlinked = total.unlinked + counts.unlinked
                    total.shared = total.shared + counts.shared
                    total.share_failed = total.share_failed + counts.share_failed
                    if counts.share_error and #total.share_errors < M.ERRORS_SHOWN then
                        total.share_errors[#total.share_errors + 1] = { record_id = record_id, code = counts.share_error }
                    end
                elseif M.deps.files.is_value_error(download_err) then
                    total.errors = total.errors + 1
                    if #total.error_records < M.ERRORS_SHOWN then
                        total.error_records[#total.error_records + 1] = { record_id = record_id, error = detail(download_err) }
                    end
                else
                    return nil, download_err
                end
            end
            if #rows < M.BACKFILL_PAGE then break end
            offset = offset + #rows
        end
    end
    return total, nil
end

return M
