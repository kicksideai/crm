-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A writer that mirrors another system gives a field that system holds empty
-- as an empty value: "" (blank) or an empty list. On a new record such a key
-- says nothing and is dropped. On an existing record it clears the field: it
-- goes to `unset` when the record holds a value there and the field is not
-- required, and is dropped otherwise, so clearing an empty field changes
-- nothing and appends nothing.
local sql = require("sql")
local storage = require("storage")
local types = require("types")

local M = {}

type Values = { [string]: unknown }
type Field = { config: { required: boolean?, default: unknown? }? }
type Object = { fields: { [string]: Field } }
type Schema = { objects: { [string]: Object } }
type Stored = { values: Values? }

function M.is_empty(value: unknown): boolean
    if value == nil then return true end
    if type(value) == "string" then return (value :: string):match("^%s*$") ~= nil end
    return type(value) == "table" and next(value :: Values) == nil
end

--- without_empty(values) -> the values without their empty keys.
function M.without_empty(values: Values): Values
    local out: Values = {}
    for key, value in pairs(values) do
        if not M.is_empty(value) then out[key] = value end
    end
    return out
end

local function is_required(schema: Schema, object_type: string, attr: string): boolean
    local object = schema.objects[object_type]
    local field = object and object.fields[attr]
    local config = field and field.config
    return config ~= nil and config.required == true
end

--- split(schema, object_type, held, values) -> set, unset: the update `values`
--- make of a record holding `held`.
function M.split(schema: Schema, object_type: string, held: Values, values: Values): (Values, { string })
    local set: Values, unset: { string } = {}, {}
    for key, value in pairs(values) do
        if not M.is_empty(value) then
            set[key] = value
        elseif not M.is_empty(held[key]) and not is_required(schema, object_type, key) then
            unset[#unset + 1] = key
        end
    end
    table.sort(unset)
    return set, unset
end

local function has_empty(values: Values): boolean
    for _, value in pairs(values) do
        if M.is_empty(value) then return true end
    end
    return false
end

--- update(crm_id, object_type, record_id, values) -> set, unset: the update
--- `values` make of the stored record. A record not stored yet holds nothing.
function M.update(crm_id: string, object_type: string, record_id: string, values: Values,
    merged_ids: { string }?): (Values?, { string }?, error?)
    if not has_empty(values) then return values, {}, nil end
    local db, db_err = sql.get(types.db_id())
    if not db then return nil, nil, db_err end
    local schema, schema_err = storage.load_schema(db, crm_id)
    if schema_err then db:release(); return nil, nil, schema_err end
    local stored, get_err = storage.get(db, schema, object_type, record_id)
    if get_err then db:release(); return nil, nil, get_err end
    local held: Values = stored and (stored :: Stored).values or {}
    if merged_ids then
        -- Creation applies defaults first. Each merge then fills only the
        -- survivor's NULL scalar columns, in the order the commands will run.
        if not stored then
            for key, field in pairs((schema :: Schema).objects[object_type].fields) do
                if field.config then held[key] = field.config.default end
            end
        end
        for _, id in ipairs(merged_ids) do
            local loser, loser_err = storage.get(db, schema, object_type, id)
            if loser_err then db:release(); return nil, nil, loser_err end
            for key, value in pairs(loser and (loser :: Stored).values or {}) do
                if held[key] == nil then held[key] = value end
            end
        end
    end
    db:release()
    local set, unset = M.split(schema :: Schema, object_type, held :: Values, values)
    return set, unset, nil
end

return M
