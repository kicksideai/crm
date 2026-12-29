-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- from: 0.6.28
-- covers: kickside.crm.migrations:14_name_search_index
local sql = require("sql")

local CRM_ID = "crm-name-index-upgrade"
local OBJECT_ID = "obj-company"
local TABLE_NAME = "crm_obj_upgrade_company"

local function exec(db, query, params)
    local _, err = db:execute(query, params)
    if err then error(tostring(err), 0) end
end

local function rows_of(db, query, params)
    local rows, err = db:query(query, params)
    if err then error(tostring(err), 0) end
    return rows
end

local function assert_eq(actual, expected, label)
    if actual ~= expected then
        error(label .. ": expected " .. tostring(expected) .. ", got " .. tostring(actual), 0)
    end
end

local function assert_true(cond, label)
    if not cond then error(label .. ": expected true", 0) end
end

return {
    seed = function(db)
        local is_pg = db:type() == sql.type.POSTGRES
        local truth = is_pg and true or 1
        local falsity = is_pg and false or 0

        exec(db, [[INSERT INTO kickside_crm_schema_object
            (crm_id, object_id, object_type, table_name, fts_table, label, icon, plural, is_syncable, definition, revision)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)]],
            { CRM_ID, OBJECT_ID, "company", TABLE_NAME, nil, "Company", "tabler:building", "Companies", truth, "{}", "rev-1" })

        exec(db, [[INSERT INTO kickside_crm_schema_attribute
            (crm_id, object_id, field_id, object_type, attr, data_type, column_name, relation_table,
             target_kind, target_type, target_object_id, cardinality, indexed, searchable,
             label, config, sort_order, system, definition, revision)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20)]],
            {
                CRM_ID, OBJECT_ID, "field-name", "company", "name", "text", "v_name", nil,
                nil, nil, nil, nil, falsity, truth,
                "Name", '{"searchable":true,"ui":{"role":"title"}}', 10, truth, "{}", "rev-1",
            })

        exec(db, [[INSERT INTO kickside_crm_schema_attribute
            (crm_id, object_id, field_id, object_type, attr, data_type, column_name, relation_table,
             target_kind, target_type, target_object_id, cardinality, indexed, searchable,
             label, config, sort_order, system, definition, revision)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20)]],
            {
                CRM_ID, OBJECT_ID, "field-about", "company", "about", "text", "v_about", nil,
                nil, nil, nil, nil, falsity, truth,
                "About", '{"searchable":true}', 20, falsity, "{}", "rev-1",
            })

        exec(db, [[CREATE TABLE ]] .. TABLE_NAME .. [[ (
            crm_id TEXT NOT NULL,
            record_id TEXT NOT NULL,
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL,
            v_name TEXT,
            v_about TEXT,
            PRIMARY KEY (crm_id, record_id)
        )]])

        exec(db, [[INSERT INTO ]] .. TABLE_NAME .. [[
            (crm_id, record_id, created_at, updated_at, v_name, v_about)
            VALUES ($1, $2, $3, $4, $5, $6)]],
            { CRM_ID, "company:1", "2026-10-01T00:00:00Z", "2026-10-01T00:00:00Z", "Fern-Point Media", "Robotics" })
    end,

    check = function(db)
        local objects = rows_of(db, [[SELECT object_type, table_name FROM kickside_crm_schema_object
            WHERE crm_id = $1 ORDER BY object_id]], { CRM_ID })
        assert_eq(#objects, 1, "object count")
        assert_eq(objects[1].object_type, "company", "object_type")
        assert_eq(objects[1].table_name, TABLE_NAME, "table_name")

        local attrs = rows_of(db, [[SELECT attr, column_name FROM kickside_crm_schema_attribute
            WHERE crm_id = $1 AND object_id = $2 ORDER BY attr]], { CRM_ID, OBJECT_ID })
        assert_eq(#attrs, 2, "attribute count")
        assert_eq(attrs[1].attr, "about", "first attr")
        assert_eq(attrs[1].column_name, "v_about", "first column_name")
        assert_eq(attrs[2].attr, "name", "second attr")
        assert_eq(attrs[2].column_name, "v_name", "second column_name")

        local records = rows_of(db, [[SELECT record_id, v_name, v_about FROM ]] .. TABLE_NAME .. [[
            WHERE crm_id = $1 ORDER BY record_id]], { CRM_ID })
        assert_eq(#records, 1, "record count")
        assert_eq(records[1].record_id, "company:1", "record_id")
        assert_eq(records[1].v_name, "Fern-Point Media", "v_name")
        assert_eq(records[1].v_about, "Robotics", "v_about")
    end,

    upgraded = function(db)
        local is_pg = db:type() == sql.type.POSTGRES
        local query = is_pg
            and [[SELECT indexname, indexdef FROM pg_indexes
                WHERE schemaname = current_schema() AND tablename = $1 ORDER BY indexname]]
            or [[SELECT name AS indexname, sql AS indexdef FROM sqlite_master
                WHERE type = 'index' AND tbl_name = $1 ORDER BY name]]
        local rows = rows_of(db, query, { TABLE_NAME })
        local matches = 0
        for _, row in ipairs(rows) do
            local name = tostring(row.indexname or "")
            local def = tostring(row.indexdef or ""):lower()
            if name:sub(1, 8) == "idx_crm_" and def:find("replace(", 1, true) and def:find("v_name", 1, true) then
                if is_pg then
                    assert_true(def:find('collate "c"', 1, true) ~= nil, "postgres C collation on name index")
                end
                matches = matches + 1
            end
        end
        assert_eq(matches, 1, "name search index count")

        local records = rows_of(db, [[SELECT record_id, v_name, v_about FROM ]] .. TABLE_NAME .. [[
            WHERE crm_id = $1 ORDER BY record_id]], { CRM_ID })
        assert_eq(#records, 1, "upgraded record count")
        assert_eq(records[1].v_name, "Fern-Point Media", "upgraded v_name")
        assert_eq(records[1].v_about, "Robotics", "upgraded v_about")
    end,
}
