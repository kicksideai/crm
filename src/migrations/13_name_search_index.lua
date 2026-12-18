-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migration_api = require("migration")

return migration_api.define(function()
    migration("13 name search index", function()
        database("postgres", function()
            up(function(db) require("compiler").index_names(db, "postgres") end)
        end)
        database("sqlite", function()
            up(function(db) require("compiler").index_names(db, "sqlite") end)
        end)
    end)
end)
