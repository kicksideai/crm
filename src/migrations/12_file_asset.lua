-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The CRM's own copies of record files (#1640): reserved before uploads makes
-- one, kept until the CRM's retention reaps it.

local INDEX = "CREATE INDEX idx_kickside_crm_file_asset_lease ON kickside_crm_file_asset (lease_until)"

local function drop(db)
    local _, err = db:execute("DROP TABLE kickside_crm_file_asset")
    if err then error(tostring(err)) end
end

return require("migration").define(function()
    migration("12 file asset", function()
        database("postgres", function()
            up(function(db)
                local _, err = db:execute([=[
                    CREATE TABLE kickside_crm_file_asset (
                    "crm_id" text NOT NULL,
                    "asset_id" text NOT NULL,
                    "upload_id" text NOT NULL,
                    "lease_until" text NOT NULL,
                    "created_at" text NOT NULL,
                    CONSTRAINT "kickside_crm_file_asset_pkey" PRIMARY KEY (crm_id, asset_id)
                    )
                ]=])
                if err then error(tostring(err)) end
                _, err = db:execute(INDEX)
                if err then error(tostring(err)) end
            end)
            down(drop)
        end)
        database("sqlite", function()
            up(function(db)
                local _, err = db:execute([=[
                    CREATE TABLE kickside_crm_file_asset (crm_id TEXT NOT NULL, asset_id TEXT NOT NULL, upload_id TEXT NOT NULL, lease_until TEXT NOT NULL, created_at TEXT NOT NULL, PRIMARY KEY (crm_id, asset_id))
                ]=])
                if err then error(tostring(err)) end
                _, err = db:execute(INDEX)
                if err then error(tostring(err)) end
            end)
            down(drop)
        end)
    end)
end)
