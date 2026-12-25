local http = require("http")
local logger = require("logger")
local security = require("security")
local component = require("component")
local http_errors = require("http_errors")
local reader = require("reader")
local writer = require("writer")
local types = require("types")
local locate = require("locate")

local M = {}

type ErrorBody = {
    success: boolean,
    error: string,
    code: string?,
    candidates: { unknown }?,
}

type NotProvisionedBody = { success: boolean, provisioned: boolean, can_create: boolean }
type BootstrapResolutionBody = ErrorBody | NotProvisionedBody

type ComponentRow = {
    component_id: unknown?,
    meta: unknown?,
}

type BootstrapProjection = {
    objects: unknown?,
    attributes: unknown?,
    pipelines: unknown?,
    views: unknown?,
}

local function trim(v: unknown): string
    if type(v) ~= "string" then return "" end
    return (v:gsub("^%s*(.-)%s*$", "%1"))
end

local function denied(message: string): ErrorBody
    return { success = false, error = message }
end

local function error_message(err: unknown, fallback: string): string
    if type(err) == "userdata" then
        local msg = (err :: error):message()
        if type(msg) == "string" and msg ~= "" then return msg end
    end
    if type(err) == "string" and err ~= "" then return err end
    return fallback
end

function M.error_response(err: unknown, fallback: string, code: string?): (number, ErrorBody)
    local status, classification = http_errors.classify(err)
    if status >= 500 then
        logger:error(fallback, {
            error = tostring(err),
            kind = classification and classification.kind or nil,
            status = status,
        })
        return status, { success = false, code = code, error = fallback }
    end
    return status, { success = false, code = code, error = error_message(err, fallback) }
end

local function workspace_label(crm_id: string): (string?, error?)
    local rows, err = component.query({
        component_ids = { crm_id },
        include = { meta = true },
        limit = 1,
    })
    if err then return nil, errors.wrap(err, "CRM workspace metadata lookup failed") end
    local row = type(rows) == "table" and type(rows[1]) == "table" and rows[1] :: ComponentRow or nil
    if not row then return nil, errors.new({ kind = errors.NOT_FOUND, message = "CRM workspace metadata was not found" }) end
    local label = locate.label(row)
    if label == "" then return nil, errors.new({ kind = errors.INTERNAL, message = "CRM workspace title is missing" }) end
    return label, nil
end

function M.require_actor(): (number?, ErrorBody?)
    if not security.actor() then
        return http.STATUS.UNAUTHORIZED, denied("authentication required")
    end
    return nil, nil
end

local function access_denied_response(err: unknown): (number, ErrorBody)
    local status, classification = http_errors.classify(err)
    if type(err) == "userdata" and status >= 500 then
        logger:error("CRM access check failed", {
            error = tostring(err),
            kind = classification and classification.kind or nil,
            status = status,
        })
        return status, denied("CRM access check failed")
    end
    return http.STATUS.FORBIDDEN, denied(error_message(err, "CRM access denied"))
end

function M.require_read(crm_id: string): (number?, ErrorBody?)
    local ok, err = reader.require_access(crm_id, component.ACCESS.READ)
    if not ok then return access_denied_response(err) end
    return nil, nil
end

function M.require_write(crm_id: string): (number?, ErrorBody?)
    local ok, err = writer.require_access(crm_id, component.ACCESS.WRITE)
    if not ok then return access_denied_response(err) end
    return nil, nil
end

function M.require_delete(crm_id: string): (number?, ErrorBody?)
    if security.can("access", types.SCHEMA_MUTATION_GATE) ~= true then
        return http.STATUS.FORBIDDEN, denied("CRM schema administration access denied")
    end
    local ok, err = reader.require_access(crm_id, component.ACCESS.DELETE)
    if not ok then return access_denied_response(err) end
    return nil, nil
end

function M.require_schema_admin(): (number?, ErrorBody?)
    if security.can("access", types.SCHEMA_MUTATION_GATE) == true then return nil, nil end
    return http.STATUS.FORBIDDEN, denied("CRM schema administration access denied")
end

function M.can_write(crm_id: string): boolean
    local ok = writer.require_access(crm_id, component.ACCESS.WRITE)
    return ok == true
end

function M.can_delete(crm_id: string): boolean
    local status = M.require_delete(crm_id)
    return status == nil
end

function M.bootstrap_payload(crm_id: string): (unknown?, error?)
    local data, err = reader.bootstrap(crm_id)
    if not data then return nil, err end
    local label, label_err = workspace_label(crm_id)
    if not label then return nil, label_err end
    local bootstrap = data :: BootstrapProjection
    return {
        success = true,
        crm_id = crm_id,
        workspace_label = label,
        can_write = M.can_write(crm_id),
        can_delete = M.can_delete(crm_id),
        objects = bootstrap.objects,
        attributes = bootstrap.attributes,
        pipelines = bootstrap.pipelines,
        views = bootstrap.views,
    }, nil
end

function M.resolve_bootstrap_crm_id(explicit_crm_id: string?): (string?, number?, BootstrapResolutionBody?)
    local explicit = trim(explicit_crm_id)
    if explicit ~= "" then
        local status, body = M.require_read(explicit)
        if status then return nil, status, body end
        return explicit, nil, nil
    end

    local crms, err = locate.readable()
    if not crms then
        local status, body = M.error_response(err, "CRM workspace lookup failed")
        return nil, status, body
    end
    if #crms == 0 then
        return nil, http.STATUS.OK, { success = true, provisioned = false,
            can_create = security.can("access", types.SCHEMA_MUTATION_GATE) == true }
    end
    if #crms > 1 then
        local candidates: { unknown } = {}
        for _, crm in ipairs(crms) do
            candidates[#candidates + 1] = { crm_id = crm.crm_id, component_id = crm.crm_id, label = crm.label }
        end
        return nil, http.STATUS.CONFLICT, {
            success = false,
            error = "multiple crm components available",
            code = "multiple_crm_components",
            candidates = candidates,
        }
    end
    return crms[1].crm_id, nil, nil
end

return M
