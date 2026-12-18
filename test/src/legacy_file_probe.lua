-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local security = require("security")
local uuid = require("uuid")
local writer = require("writer")
local identity = require("execution_identity")
local tokens = require("upload_tokens")
local ingest = require("attachment_ingest")

local function run(input: any): (string?, error?)
    local actor = assert(security.actor())
    local captured = assert(identity.capture())
    local row = assert(identity.to_row(captured))
    local id = assert(uuid.v7())
    local attrs = { provider = "test", ref = "11", attempt = 1 }
    local token = assert(tokens.pack({
        upload_id = id, actor_id = row.actor_id, actor_context = row.actor_context,
        function_id = "kickside.crm.files:on_upload_complete",
        params = { crm_id = input.crm_id, record_id = input.record_id, upload_id = id, attrs = attrs },
    }))
    local _, link_err = writer.link_ref(input.crm_id, "crm:" .. input.record_id, "attachment", "file:" .. id, { provider = attrs.provider, ref = attrs.ref, attempt = 1, status = "pending" }, true)
    if link_err then return nil, link_err end
    local _, err = ingest.ingest({ ref = "11", source = "test", actor_id = actor:id(), metadata = {
        __upload_token = token,
        crm_files = { crm_id = input.crm_id, record_id = input.record_id, provider = "test", ref = "11" },
    } })
    if err then return nil, errors.wrap(err, "legacy upload fixture") end
    return id, nil
end

return { run = run }
