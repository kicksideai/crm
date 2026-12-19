-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")
local types = require("types")
local test = require("test")

type Map = { [string]: unknown }

local NAMESPACES = {
    "kickside.crm.blocks",
    "kickside.crm.files",
    "kickside.crm.sink",
    "kickside.crm.ports",
}

local function collect(node: unknown, id: string, found: { { id: string, class: unknown } })
    if type(node) ~= "table" then
        return
    end
    local map = node :: Map
    if map.picker == "wc-component-picker" then
        table.insert(found, { id = id, class = map.class })
    end
    for _, child in pairs(map) do
        collect(child, id, found)
    end
end

local function define_tests()
    test.describe("CRM picker class", function()
        test.it("every CRM picker names the class CRM threads are stored with", function()
            local found: { { id: string, class: unknown } } = {}
            for _, ns in ipairs(NAMESPACES) do
                local entries, err = registry.find({ [".ns"] = ns })
                test.is_nil(err)
                for _, entry in ipairs(entries or {}) do
                    collect(entry, tostring((entry :: Map).id), found)
                end
            end
            test.is_true(#found >= 4, "expected pickers in blocks, files, sink and ports")
            for _, item in ipairs(found) do
                test.eq(item.class, types.THREAD_CLASS, item.id .. " picker class")
            end
        end)
    end)
end

return { run = test.run_cases(define_tests) }
