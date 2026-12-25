local http = require("http")
local json = require("json")
local api_access = require("api_access")
local files = require("files")
local mutation = require("mutation")
local schema = require("schema")
local writer = require("writer")

local M = {}

local function write(res, status, body)
    res:set_status(status)
    res:write_json(body)
end

function M.get()
    local res, req = http.response(), http.request()
    if not res or not req then return nil, "no http context" end
    res:set_content_type(http.CONTENT.JSON)
    local status, body = api_access.require_actor()
    if status then write(res, status, body); return end
    local crm_id = tostring(req:param("id") or "")
    status, body = api_access.require_read(crm_id)
    if status then write(res, status, body); return end
    local current, err = schema.load(crm_id)
    if not current then
        local err_status, err_body = api_access.error_response(err, "CRM schema read failed", "schema_read_failed")
        write(res, err_status, err_body)
        return
    end
    res:write_json({ success = true, revision = current.revision, declaration = current.declaration,
        attachment_providers = files.attachment_providers() })
end

function M.apply()
    local res, req = http.response(), http.request()
    if not res or not req then return nil, "no http context" end
    res:set_content_type(http.CONTENT.JSON)
    local status, body = api_access.require_actor()
    if status then write(res, status, body); return end
    status, body = api_access.require_schema_admin()
    if status then write(res, status, body); return end
    local crm_id = tostring(req:param("id") or "")
    status, body = api_access.require_write(crm_id)
    if status then write(res, status, body); return end
    local input, decode_err = json.decode(tostring(req:body() or ""))
    if decode_err or type(input) ~= "table" or type(input.declaration) ~= "table" then
        write(res, http.STATUS.BAD_REQUEST, { success = false, code = "invalid_schema_request", error = "declaration is required" })
        return
    end
    local _, checkpoint_err = writer.catch_up_read_model(crm_id)
    if checkpoint_err then
        write(res, http.STATUS.CONFLICT, {
            success = false,
            code = "schema_projection_lag",
            error = "CRM schema change requires a current read model",
        })
        return
    end
    local result, err = mutation.apply(crm_id, input.declaration, input.expected_revision)
    if not result then
        local code = errors.is(err, errors.CONFLICT) and "schema_revision_conflict" or "schema_apply_failed"
        local err_status, err_body = api_access.error_response(err, "CRM schema apply failed", code)
        write(res, err_status, err_body)
        return
    end
    local current, load_err = schema.load(crm_id)
    if not current then
        local err_status, err_body = api_access.error_response(load_err, "CRM schema read failed", "schema_read_failed")
        write(res, err_status, err_body)
        return
    end
    res:write_json({ success = true, changed = result.changed, revision = current.revision,
        source_hash = result.source_hash, declaration = current.declaration })
end

return M
