-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local json = require("json")
local registry = require("registry")
local test = require("test")

type Map = { [string]: unknown }
type Request = { name: string, input: Map }
type Declaration = { meta: { output_schema: string } }

local M = {}
M.PREFIX = "kickside.crm.traits:"

-- Run inside the actor and scope set by the test harness, as a consuming module.
function M.invoke(request: Request): (unknown?, error?)
    return funcs.call(M.PREFIX .. request.name, request.input)
end

function M.check_output(name: string, raw: unknown, success: boolean): Map
    test.eq(type(raw), "table", name)
    local result = raw :: Map
    test.eq(result.success, success, name .. ": " .. tostring(result.error))
    local entry, lookup_err = registry.get(M.PREFIX .. name)
    test.is_nil(lookup_err, tostring(lookup_err))
    local schema = (entry :: Declaration).meta.output_schema
    test.eq(type(schema), "string", name .. " output_schema")
    -- JSON encoding preserves Wippy's array representation for empty Lua
    -- tables such as merge_suggestions.
    local encoded, encode_err = json.encode(result)
    test.is_nil(encode_err, name .. ": " .. tostring(encode_err))
    local valid, validation_err = json.validate_string(schema, encoded :: string)
    test.is_true(valid, name .. ": " .. tostring(validation_err))
    return result
end

return M
