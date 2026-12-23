-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- from: 0.6.25
-- covers: kickside.crm.migrations:13_attachment_provenance
local sql = require("sql")

-- UUIDv5(DNS, "crm-1\x00rec-1\x00google\x00att-1\x001")
local DOWNLOAD_UPLOAD_ID = "a44900a4-2250-5704-9dbf-4b984dbb94d3"
local LEGACY_UPLOAD_ID = "11111111-1111-4111-8111-111111111111"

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

return {
    seed = function(db)
        local active = db:type() == sql.type.POSTGRES and true or 1
        local attrs = '{"provider":"google","ref":"att-1","attempt":1}'
        exec(db, [[INSERT INTO kickside_crm_ref
            (crm_id, ref_id, from_ref, edge_type, to_ref, attrs, active, source, updated_at)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)]],
            { "crm-1", "ref-download", "crm:rec-1", "attachment", "file:" .. DOWNLOAD_UPLOAD_ID, attrs, active, "sync", "2026-10-01T00:00:00Z" })
        exec(db, [[INSERT INTO kickside_crm_ref
            (crm_id, ref_id, from_ref, edge_type, to_ref, attrs, active, source, updated_at)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)]],
            { "crm-1", "ref-legacy", "crm:rec-1", "attachment", "file:" .. LEGACY_UPLOAD_ID, attrs, active, "sync", "2026-10-01T00:00:00Z" })
        exec(db, [[INSERT INTO kickside_crm_ref
            (crm_id, ref_id, from_ref, edge_type, to_ref, attrs, active, source, updated_at)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)]],
            { "crm-1", "ref-related", "crm:rec-1", "related", "crm:rec-2", "{}", active, "user", "2026-10-01T00:00:00Z" })
    end,

    check = function(db)
        local rows = rows_of(db, [[SELECT ref_id, edge_type, to_ref, source FROM kickside_crm_ref
            WHERE crm_id = 'crm-1' ORDER BY ref_id]])
        assert_eq(#rows, 3, "row count")
        assert_eq(rows[1].ref_id, "ref-download", "download ref_id")
        assert_eq(rows[1].to_ref, "file:" .. DOWNLOAD_UPLOAD_ID, "download to_ref")
        assert_eq(rows[2].ref_id, "ref-legacy", "legacy ref_id")
        assert_eq(rows[2].to_ref, "file:" .. LEGACY_UPLOAD_ID, "legacy to_ref")
        assert_eq(rows[3].ref_id, "ref-related", "related ref_id")
        assert_eq(rows[3].source, "user", "related source")
    end,

    upgraded = function(db)
        local rows = rows_of(db, [[SELECT ref_id, attachment_provenance FROM kickside_crm_ref
            WHERE crm_id = 'crm-1' ORDER BY ref_id]])
        assert_eq(#rows, 3, "upgraded row count")
        assert_eq(rows[1].attachment_provenance, "download", "download provenance")
        assert_eq(rows[2].attachment_provenance, "legacy", "legacy provenance")
        assert_eq(rows[3].attachment_provenance, nil, "related provenance stays null")
    end,
}
