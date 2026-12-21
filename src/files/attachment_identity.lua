-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local uuid = require("uuid")

local M = {}

function M.upload_id(crm_id: string, record_id: string, provider: string, ref: string, attempt: integer): (string?, error?)
    return uuid.v5("6ba7b811-9dad-11d1-80b4-00c04fd430c8",
        table.concat({ crm_id, record_id, provider, ref, tostring(attempt) }, "\0"))
end

return M
