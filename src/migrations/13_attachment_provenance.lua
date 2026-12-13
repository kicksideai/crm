-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local uuid = require("uuid")
local identity = require("attachment_identity")

local function upgrade(db)
    local _, alter_err = db:execute("ALTER TABLE kickside_crm_ref ADD COLUMN attachment_provenance TEXT")
    if alter_err then error(alter_err, 0) end

    local cursor = { "", "", "" }
    while true do
        local rows, read_err = db:query([[SELECT crm_id, from_ref, to_ref, attrs FROM kickside_crm_ref
            WHERE edge_type = 'attachment' AND from_ref LIKE 'crm:%' AND to_ref LIKE 'file:%'
                AND (crm_id, from_ref, to_ref) > ($1, $2, $3)
            ORDER BY crm_id, from_ref, to_ref LIMIT 500]], cursor)
        if read_err then error(read_err, 0) end
        for _, row in ipairs(rows) do
            local attrs = json.decode(row.attrs)
            local upload_id = row.to_ref:sub(6)
            if type(attrs) == "table" and type(attrs.provider) == "string" and attrs.provider ~= ""
                and type(attrs.ref) == "string" and attrs.ref ~= "" and uuid.validate(upload_id) then
                local attempt = math.tointeger(tonumber(attrs.attempt) or 1)
                if attempt then
                    local expected, id_err = identity.upload_id(row.crm_id, row.from_ref:sub(5),
                        attrs.provider, attrs.ref, attempt)
                    if id_err then error(id_err, 0) end
                    -- A historical edge supplies the candidate binding. The copy
                    -- still checks the upload's protected source metadata.
                    local provenance = expected == upload_id and "download" or "legacy"
                    local _, write_err = db:execute([[UPDATE kickside_crm_ref SET attachment_provenance = $1
                        WHERE crm_id = $2 AND from_ref = $3 AND to_ref = $4 AND edge_type = 'attachment'
                            AND attachment_provenance IS NULL]], { provenance, row.crm_id, row.from_ref, row.to_ref })
                    if write_err then error(write_err, 0) end
                end
            end
        end
        if #rows < 500 then return end
        local last = rows[#rows]
        cursor = { last.crm_id, last.from_ref, last.to_ref }
    end
end

return require("migration").define(function()
    migration("13 attachment provenance", function()
        database("postgres", function() up(upgrade) end)
        database("sqlite", function() up(upgrade) end)
    end)
end)
