-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- DELETE /workspace/crm/{id} -- removes a CRM and its component through the threads
-- contract that created it, so deletion needs nothing beyond this module.
local http = require("http")
local contract = require("contract")
local security = require("security")
local api_access = require("api_access")
local types = require("types")

local M = {}

type Deleted = {
    deleted: unknown?,
    in_progress: unknown?,
    status: unknown?,
    job_id: unknown?,
    cleanup_pending: unknown?,
}
type ThreadsClient = { delete: (self: ThreadsClient, request: { [string]: unknown }) -> (unknown?, unknown?) }

local function write(res: http.Response, status: number, body: unknown)
    res:set_status(status)
    res:write_json(body)
end

local function open_threads(): (ThreadsClient?, error?)
    local def, def_err = contract.get(types.THREADS)
    if def_err then return nil, errors.wrap(def_err, "threads contract unavailable") end
    if not def then return nil, errors.new({ kind = errors.UNAVAILABLE, message = "threads contract unavailable" }) end
    local instance, open_err = def:with_actor(security.actor()):with_scope(security.scope()):open()
    if open_err then return nil, errors.wrap(open_err, "threads open failed") end
    if not instance then return nil, errors.new({ kind = errors.UNAVAILABLE, message = "threads open returned no client" }) end
    return instance :: ThreadsClient, nil
end

function M.delete()
    local res, req = http.response(), http.request()
    if not res or not req then return nil, "no http context" end
    res:set_content_type(http.CONTENT.JSON)
    local status, body = api_access.require_actor()
    if status then write(res, status, body); return end

    local crm_id = tostring(req:param("id") or "")
    status, body = api_access.require_delete(crm_id)
    if status then write(res, status, body); return end

    local threads, open_err = open_threads()
    if not threads then
        local err_status, err_body = api_access.error_response(open_err, "CRM delete unavailable")
        write(res, err_status, err_body)
        return
    end
    local deleted, delete_err = threads:delete({ thread_id = crm_id })
    if delete_err or not deleted then
        local err_status, err_body = api_access.error_response(delete_err, "CRM delete failed")
        write(res, err_status, err_body)
        return
    end
    local result = deleted :: Deleted
    write(res, result.in_progress == true and http.STATUS.ACCEPTED or http.STATUS.OK, {
        success = true,
        deleted = result.deleted == true,
        in_progress = result.in_progress == true,
        status = result.status,
        job_id = result.job_id,
        cleanup_pending = result.cleanup_pending,
    })
end

return M
