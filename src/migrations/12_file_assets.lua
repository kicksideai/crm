-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function upgrade(db)
    for _, statement in ipairs({
        [[CREATE TABLE kickside_crm_file_asset (
            crm_id TEXT NOT NULL, to_ref TEXT NOT NULL, asset_id TEXT,
            state TEXT NOT NULL, due_at BIGINT, PRIMARY KEY (crm_id, to_ref)
        )]],
        [[CREATE INDEX idx_crm_file_asset_due ON kickside_crm_file_asset(due_at, crm_id, to_ref)
            WHERE due_at IS NOT NULL]],
        [[CREATE INDEX idx_crm_attachment_page ON kickside_crm_ref(crm_id, to_ref, from_ref)
            WHERE active AND edge_type = 'attachment' AND from_ref LIKE 'crm:%' AND to_ref LIKE 'file:%']],
        [[CREATE TABLE kickside_crm_file_upgrade (
            id INTEGER PRIMARY KEY, crm_id TEXT NOT NULL, to_ref TEXT NOT NULL, from_ref TEXT NOT NULL
        )]],
        [[INSERT INTO kickside_crm_file_upgrade VALUES (1, '', '', '')]],
    }) do
        local _, err = db:execute(statement)
        if err then error(err, 0) end
    end
end

return require("migration").define(function()
    migration("12 file assets", function()
        database("postgres", function() up(upgrade) end)
        database("sqlite", function() up(upgrade) end)
    end)
end)
