-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A search names a record. The record whose name was typed leads the answer, the
-- same name written with other spacing is found, and a record found only through
-- another field comes last and says which field it was.
local compiler = require("compiler")
local materializer = require("materializer")
local read_model = require("read_model")
local sql = require("sql")
local storage = require("storage")
local test = require("test")
local types = require("types")
local uuid = require("uuid")

type UnknownMap = { [string]: unknown }
type Row = { record_id: string, values: UnknownMap, matched_in: { string }?, last_activity_at: string? }
type Page = { rows: { Row }, total: number }
type Event = { type: string, body: UnknownMap }

local function db(): (sql.DB, string)
    local handle, err = sql.get(types.db_id())
    if err then error(tostring(err), 0) end
    local db_type, type_err = handle:type()
    if type_err then handle:release(); error(tostring(type_err), 0) end
    return handle, db_type == sql.type.POSTGRES and "postgres" or "sqlite"
end

local function title(id: string, object_type: string, role: string?): UnknownMap
    return { id = id, object_type = object_type, attr = "name", data_type = "text", config = { ui = { role = role } } }
end

local function declaration(role: string?): UnknownMap
    return {
        version = "search-v1",
        objects = {
            { id = "company", type = "company", label = "Company", plural = "Companies" },
            { id = "deal", type = "deal", label = "Deal", plural = "Deals" },
        },
        attributes = {
            title("company-name", "company", role),
            { id = "company-about", object_type = "company", attr = "about", data_type = "text", config = {} },
            { id = "company-website", object_type = "company", attr = "website", data_type = "url", config = {} },
            { id = "company-score", object_type = "company", attr = "score", data_type = "number", config = {} },
            { id = "company-tools", object_type = "company", attr = "tools", data_type = "multi_select",
                config = { choices = { "Go", "Golang tools", "React", "It's 100%" } } },
            { id = "company-platforms", object_type = "company", attr = "platforms", data_type = "multi_select",
                config = { choices = { { value = "fs_1", label = "Field Service" }, { value = "crm_2", label = "CRM" } } } },
            { id = "company-private", object_type = "company", attr = "private", data_type = "multi_select",
                config = { searchable = false, choices = { "Hidden" } } },
            title("deal-name", "deal", role),
            { id = "deal-company", object_type = "deal", attr = "company", data_type = "relation",
                config = { cardinality = "one", target = { kind = "record", object_type = "company" } } },
        },
        pipelines = {}, views = {}, policies = {}, merge_config = {},
    }
end

local function apply(role: string?): string
    local crm_id = tostring(uuid.v7())
    local handle, dialect = db()
    local _, err = storage.ensure(handle, dialect, crm_id, declaration(role))
    handle:release()
    test.is_nil(err)
    return crm_id
end

local function seed(crm_id: string, object_type: string, rows: { UnknownMap })
    local handle = db()
    local schema = assert(storage.load_schema(handle, crm_id))
    for index, values in ipairs(rows) do
        local _, err = storage.upsert(handle, schema, object_type, {
            record_id = object_type .. ":" .. tostring(index), values = values,
            updated_at = string.format("2026-01-%02dT00:00:00Z", index),
        })
        test.is_nil(err)
    end
    handle:release()
end

local function list(crm_id: string, object_type: string, options: UnknownMap): Page
    local page, err = read_model.internal_list_records(crm_id, object_type, options)
    test.is_nil(err)
    if type(page) ~= "table" then error("no record page", 0) end
    return page :: Page
end

local function names(page: Page): string
    local out: { string } = {}
    for _, row in ipairs(page.rows) do out[#out + 1] = tostring(row.values.name) end
    return table.concat(out, " | ")
end

local function chips(): string
    local crm_id = apply("title")
    seed(crm_id, "company", {
        { name = "Acme Robotics", about = "Intelligent automation for warehouses", score = 1 },
        { name = "Banyan Labs", about = "An intelligence platform", website = "https://banyan.test", score = 2 },
        { name = "Intelligent Widgets", score = 9 },
        { name = "Fab Partners of Intel", score = 4 },
        { name = "Intel Foundry", score = 5 },
        { name = "Intel", about = "Chips", score = 6 },
        { name = "Northwind Intelligence", score = 7 },
    })
    return crm_id
end

local function spaced(): string
    local crm_id = apply("title")
    seed(crm_id, "company", {
        { name = "Larch Lending", about = "Introduced by fernpoint at the fair" },
        { name = "Test Company", website = "https://fernpoint.test/about" },
        { name = "Fern Point" },
        { name = "Fern-Point Media" },
        { name = "FernPoint" },
        { name = "Fernal Pointers" },
        { name = "Point Fern Holdings" },
    })
    return crm_id
end

local function project(crm_id: string, events: { Event })
    local handle = db()
    local tx = assert(handle:begin())
    local err = materializer.project_events(tx, crm_id, events)
    if err then tx:rollback() else tx:commit() end
    handle:release()
    test.is_nil(err)
end

local function activity(id: string, record_id: string, occurred_at: string, participant: string?): Event
    return { type = types.EVENTS.ACTIVITY_LOGGED, body = { activity_id = id, record_id = record_id,
        participant_record_id = participant, activity_type = "call", occurred_at = occurred_at } }
end

local function define_tests()
    test.describe("CRM search", function()
        test.it("leads with the record whose name was typed", function()
            test.eq(names(list(chips(), "company", { search = "intel" })),
                "Intel | Intel Foundry | Intelligent Widgets | Fab Partners of Intel | Northwind Intelligence | Acme Robotics | Banyan Labs")
        end)

        test.it("says which field matched when the name did not", function()
            local page = list(chips(), "company", { search = "intel" })
            test.eq(page.total, 7)
            for index = 1, 5 do test.is_nil(page.rows[index].matched_in) end
            for index = 6, 7 do
                local matched = page.rows[index].matched_in or {}
                test.eq(table.concat(matched, ","), "about")
            end
        end)

        test.it("keeps the ranking across pages", function()
            local crm_id = chips()
            local seen: { string } = {}
            for offset = 0, 6, 2 do
                local page = list(crm_id, "company", { search = "intel", limit = 2, offset = offset })
                test.eq(page.total, 7)
                for _, row in ipairs(page.rows) do seen[#seen + 1] = tostring(row.values.name) end
            end
            test.eq(table.concat(seen, " | "), names(list(crm_id, "company", { search = "intel" })))
        end)

        test.it("answers a named sort in that sort", function()
            local page = list(chips(), "company", { search = "intel", sort = { attr = "score", dir = "desc" } })
            test.eq(page.rows[1].values.name, "Intelligent Widgets")
            test.eq(page.rows[7].values.name, "Acme Robotics")
            test.eq(table.concat(page.rows[7].matched_in or {}, ","), "about")
        end)

        test.it("finds a name whatever its spaces and punctuation", function()
            local crm_id = spaced()
            local joined = list(crm_id, "company", { search = "fernpoint" })
            test.eq(names(joined), "Fern Point | FernPoint | Fern-Point Media | Larch Lending | Test Company")
            test.eq(joined.total, 5)
            test.eq(table.concat(joined.rows[4].matched_in or {}, ","), "about")
            local split = list(crm_id, "company", { search = "Fern Point" })
            test.eq(names(split),
                "Fern Point | FernPoint | Fern-Point Media | Fernal Pointers | Point Fern Holdings")
        end)

        test.it("matches nothing when only whitespace or punctuation was typed", function()
            local crm_id = spaced()
            for _, typed in ipairs({ "   ", "-", "'", '"', "&|!():*", " . " }) do
                test.eq(list(crm_id, "company", { search = typed }).total, 0)
            end
        end)

        test.it("ignores trailing punctuation tokens in plain text search on both engines", function()
            local crm_id = apply("title")
            seed(crm_id, "company", {
                { name = "Birch Studio", about = "Alder partnership notes" },
                { name = "North Alder Group", about = "Advisory" },
            })
            local page = list(crm_id, "company", { search = "alder -" })
            test.eq(names(page), "North Alder Group | Birch Studio")
            test.eq(page.total, 2)
        end)

        test.it("treats what was typed as text", function()
            local crm_id = apply("title")
            seed(crm_id, "company", { { name = "O'Brien 100% Pure" }, { name = "OBrien Foods" }, { name = "Zed" } })
            test.eq(names(list(crm_id, "company", { search = "o'brien" })), "O'Brien 100% Pure | OBrien Foods")
            test.eq(list(crm_id, "company", { search = "%" }).total, 0)
        end)

        test.it("searches an object that declares no title as before", function()
            local crm_id = apply(nil)
            seed(crm_id, "company", { { name = "Intel" }, { name = "Acme", about = "intelligence" } })
            test.eq(names(list(crm_id, "company", { search = "intel" })), "Acme | Intel")
        end)

        test.it("stores a name longer than an index entry and finds it by its beginning", function()
            local crm_id = apply("title")
            seed(crm_id, "company", { { name = "Long Name " .. string.rep("abcdefghij", 900) } })
            test.eq(list(crm_id, "company", { search = "longname" }).total, 1)
        end)

        test.it("reads the joined name from its index", function()
            local crm_id = spaced()
            local handle, dialect = db()
            local schema = assert(storage.load_schema(handle, crm_id))
            local object = assert(schema.objects.company)
            local column = assert(object.fields.name).column_name :: string
            local function indexes(): number
                local statement = dialect == "postgres"
                    and "SELECT indexdef AS definition FROM pg_indexes WHERE schemaname = current_schema() AND tablename = $1"
                    or "SELECT sql AS definition FROM sqlite_master WHERE type = 'index' AND tbl_name = $1"
                local rows, err = handle:query(statement, { object.table_name })
                test.is_nil(err)
                local found = 0
                for _, row in ipairs(rows or {}) do
                    if tostring((row :: UnknownMap).definition):lower():find("replace(", 1, true) then found = found + 1 end
                end
                return found
            end
            test.eq(indexes(), 1)
            if dialect == "sqlite" then
                local key = compiler.name_index_key(dialect, column)
                local plan, plan_err = handle:query("EXPLAIN QUERY PLAN SELECT record_id FROM " .. object.table_name
                    .. " WHERE " .. key .. " >= 'fern' AND " .. key .. " < 'fero'", {})
                test.is_nil(plan_err)
                test.is_true(tostring((plan or {})[1] and ((plan or {})[1] :: UnknownMap).detail):find("USING INDEX", 1, true) ~= nil)
            end
            -- An installation whose schema was applied before the index existed gets it
            -- from the migration, and running it again changes nothing.
            compiler.index_names(handle, dialect)
            compiler.index_names(handle, dialect)
            test.eq(indexes(), 1)
            handle:release()
        end)

        test.it("indexes the same title field as repo title_of when multiple title fields exist", function()
            local crm_id = tostring(uuid.v7())
            local handle, dialect = db()
            local _, apply_err = storage.ensure(handle, dialect, crm_id, {
                version = "dual-title-v1",
                objects = { { id = "item", type = "item", label = "Item", plural = "Items" } },
                attributes = {
                    { id = "item-title-b", object_type = "item", attr = "title_b", data_type = "text", label = "Title B", sort_order = 10,
                        config = { searchable = true, ui = { role = "title" } } },
                    { id = "item-title-a", object_type = "item", attr = "title_a", data_type = "text", label = "Title A", sort_order = 20,
                        config = { searchable = true, ui = { role = "title" } } },
                },
                pipelines = {}, views = {}, policies = {}, merge_config = {},
            })
            test.is_nil(apply_err)
            local schema = assert(storage.load_schema(handle, crm_id))
            local object = assert(schema.objects.item)
            local col_a = assert(object.fields.title_a).column_name :: string
            local function index_def(): string
                local statement = dialect == "postgres"
                    and "SELECT indexdef AS definition FROM pg_indexes WHERE schemaname = current_schema() AND tablename = $1"
                    or "SELECT sql AS definition FROM sqlite_master WHERE type = 'index' AND tbl_name = $1"
                local rows, err = handle:query(statement, { object.table_name })
                test.is_nil(err)
                for _, row in ipairs(rows or {}) do
                    local def = tostring((row :: UnknownMap).definition)
                    if def:lower():find("replace(", 1, true) then return def end
                end
                return ""
            end
            test.is_true(index_def():find(col_a, 1, true) ~= nil)
            compiler.index_names(handle, dialect)
            test.is_true(index_def():find(col_a, 1, true) ~= nil)
            handle:release()
            seed(crm_id, "item", {
                { title_a = "Alpha One", title_b = "Beta Two" },
                { title_a = "Zeta", title_b = "Alpha One" },
            })
            local found = list(crm_id, "item", { search = "alphaone" })
            test.eq(found.total, 1)
            test.eq(tostring(found.rows[1].values.title_a), "Alpha One")
        end)
    end)

    test.describe("CRM choice filters", function()
        test.it("finds a record by one choice, or any of several, of its list", function()
            local crm_id = apply("title")
            seed(crm_id, "company", {
                { name = "Both", tools = { "Go", "React" } },
                { name = "Front", tools = { "React" } },
                { name = "Near", tools = { "Golang tools" } },
                { name = "Quoted", tools = { "It's 100%" } },
                { name = "None" },
            })
            local function found(op: string, value: unknown): string
                return names(list(crm_id, "company", { filters = { { attr = "tools", op = op, value = value } }, sort = { attr = "name", dir = "asc" } }))
            end
            test.eq(found("in_list", { "Go" }), "Both")
            test.eq(found("in_list", { "Go", "It's 100%" }), "Both | Quoted")
            test.eq(found("contains", "React"), "Both | Front")
            test.eq(found("eq", "React"), "Both | Front")
            test.eq(found("eq", { "React" }), "Front")
            test.eq(found("in_list", {}), "")
            test.eq(found("is_null", true), "None")
        end)
    end)

    test.describe("CRM search over choices", function()
        local function stacked(): string
            local crm_id = apply("title")
            seed(crm_id, "company", {
                { name = "Zinnia Works", tools = { "Go", "React" } },
                { name = "Alder Studio", tools = { "React" }, platforms = { "fs_1" } },
                { name = "Reactor Parts", tools = { "Go" } },
                { name = "Birch Foods", about = "A reactive kitchen" },
                { name = "Cedar Mills", tools = { "Golang tools" }, private = { "Hidden" } },
                { name = "Dune Optics", tools = { "It's 100%" }, platforms = { "fs_1", "crm_2" } },
            })
            return crm_id
        end
        local function matched(page: Page, index: number): string
            return table.concat(page.rows[index].matched_in or {}, ",")
        end

        test.it("finds a record by a word of an option, after the names, and says where", function()
            local crm_id = stacked()
            for _, typed in ipairs({ "React", "react", "REACT" }) do
                local page = list(crm_id, "company", { search = typed })
                test.eq(names(page), "Reactor Parts | Alder Studio | Birch Foods | Zinnia Works")
                test.eq(page.total, 4)
                test.is_nil(page.rows[1].matched_in)
                test.eq(matched(page, 2), "tools")
                test.eq(matched(page, 3), "about")
                test.eq(matched(page, 4), "tools")
            end
        end)

        test.it("finds an option by its label and by its stored value", function()
            local crm_id = stacked()
            for _, typed in ipairs({ "field service", "Service", "fs_1" }) do
                local page = list(crm_id, "company", { search = typed })
                test.eq(names(page), "Alder Studio | Dune Optics")
                test.eq(matched(page, 1), "platforms")
            end
        end)

        test.it("joins an option with the other typed words", function()
            local crm_id = stacked()
            test.eq(names(list(crm_id, "company", { search = "alder react" })), "Alder Studio")
            test.eq(names(list(crm_id, "company", { search = "react alder -" })), "Alder Studio")
            test.eq(names(list(crm_id, "company", { search = "go react" })), "Reactor Parts | Zinnia Works")
            test.eq(list(crm_id, "company", { search = "birch service" }).total, 0)
        end)

        test.it("keeps filters, a named sort and pages", function()
            local crm_id = stacked()
            test.eq(names(list(crm_id, "company", { search = "react", sort = { attr = "name", dir = "desc" } })),
                "Zinnia Works | Reactor Parts | Birch Foods | Alder Studio")
            test.eq(names(list(crm_id, "company", { search = "react", filters = { { attr = "tools", op = "in_list", value = { "Go" } } } })),
                "Reactor Parts | Zinnia Works")
            local page = list(crm_id, "company", { search = "react", limit = 2, offset = 2 })
            test.eq(names(page), "Birch Foods | Zinnia Works")
            test.eq(page.total, 4)
        end)

        test.it("matches whole words from their start and leaves unsearchable options out", function()
            local crm_id = stacked()
            test.eq(names(list(crm_id, "company", { search = "100%" })), "Dune Optics")
            for _, typed in ipairs({ "eact", "hidden", "%" }) do
                test.eq(list(crm_id, "company", { search = typed }).total, 0)
            end
        end)
    end)

    test.describe("CRM last activity", function()
        test.it("is the newest past activity the record's timeline reads", function()
            local crm_id = apply("title")
            seed(crm_id, "company", { { name = "Acme" } })
            seed(crm_id, "deal", { { name = "Quiet" }, { name = "Direct" }, { name = "Through company" }, { name = "Linked" } })
            project(crm_id, {
                { type = types.EVENTS.RELATION_LINKED, body = { record_id = "deal:3", object_type = "deal", attr = "company",
                    occurred_at = "2026-01-01T00:00:00Z", reference = { kind = "record", type = "company", id = "company:1" } } },
                activity("a1", "deal:2", "2026-02-01T10:00:00Z"),
                activity("a2", "deal:2", "2026-03-01T10:00:00Z"),
                activity("a3", "deal:2", "2999-03-01T10:00:00Z"),
                activity("a4", "company:1", "2026-04-01T10:00:00Z"),
                { type = types.EVENTS.REFERENCE_LINKED, body = { from_ref = types.activity_ref("a2"), edge_type = "deal_context",
                    to_ref = types.record_ref("deal:4"), occurred_at = "2026-03-01T10:00:00Z" } },
                -- Non-activity ref sharing the same 9-char prefix length and existing activity id
                -- must never leak that activity's occurred_at onto deal:1.
                { type = types.EVENTS.REFERENCE_LINKED, body = { from_ref = "external:a4", edge_type = "external_link",
                    to_ref = types.record_ref("deal:1"), occurred_at = "2026-04-01T10:00:00Z" } },
            })
            local page = list(crm_id, "deal", { last_activity = true, sort = { attr = "record_id", dir = "asc" } })
            test.is_nil(page.rows[1].last_activity_at)
            test.eq(page.rows[2].last_activity_at, "2026-03-01T10:00:00Z")
            test.eq(page.rows[3].last_activity_at, "2026-04-01T10:00:00Z")
            test.eq(page.rows[4].last_activity_at, "2026-03-01T10:00:00Z")
            test.is_nil(list(crm_id, "deal", { sort = { attr = "record_id", dir = "asc" } }).rows[2].last_activity_at)
        end)

        test.it("orders a list, with the records that have none last", function()
            local crm_id = apply("title")
            seed(crm_id, "company", { { name = "Alder Studio" } })
            seed(crm_id, "deal", { { name = "Quiet" }, { name = "Direct" }, { name = "Through company" }, { name = "Linked" },
                { name = "Guest" }, { name = "Planned" } })
            project(crm_id, {
                { type = types.EVENTS.RELATION_LINKED, body = { record_id = "deal:3", object_type = "deal", attr = "company",
                    occurred_at = "2026-01-01T00:00:00Z", reference = { kind = "record", type = "company", id = "company:1" } } },
                activity("b1", "deal:2", "2026-03-01T10:00:00Z"),
                activity("b2", "company:1", "2026-04-01T10:00:00Z", "deal:5"),
                activity("b3", "company:1", "2026-06-01T10:00:00Z"),
                activity("b4", "deal:2", "2026-02-01T10:00:00Z"),
                activity("b5", "deal:6", "2999-01-01T10:00:00Z"),
                { type = types.EVENTS.REFERENCE_LINKED, body = { from_ref = types.activity_ref("b4"), edge_type = "deal_context",
                    to_ref = types.record_ref("deal:4"), occurred_at = "2026-03-01T10:00:00Z" } },
                -- Non-activity ref sharing the same 9-char prefix length and existing activity id
                -- must never affect $last_activity sort order.
                { type = types.EVENTS.REFERENCE_LINKED, body = { from_ref = "external:b3", edge_type = "external_link",
                    to_ref = types.record_ref("deal:1"), occurred_at = "2026-06-01T10:00:00Z" } },
            })
            local function ordered(options: UnknownMap, dir: string): Page
                options.sort, options.last_activity = { attr = "$last_activity", dir = dir }, true
                return list(crm_id, "deal", options)
            end
            local newest = ordered({}, "desc")
            test.eq(names(newest), "Through company | Guest | Direct | Linked | Quiet | Planned")
            test.eq(newest.total, 6)
            -- The order is the order of the times the rows themselves show.
            for index = 2, 4 do
                test.is_true((newest.rows[index - 1].last_activity_at or "") > (newest.rows[index].last_activity_at or ""))
            end
            test.is_nil(newest.rows[5].last_activity_at)
            test.is_nil(newest.rows[6].last_activity_at)
            test.eq(names(ordered({}, "asc")), "Linked | Direct | Guest | Through company | Quiet | Planned")
            test.eq(names(ordered({ limit = 2, offset = 2 }, "desc")), "Direct | Linked")
            test.eq(names(ordered({ filters = { { attr = "name", op = "neq", value = "Guest" } } }, "desc")),
                "Through company | Direct | Linked | Quiet | Planned")
            test.eq(names(ordered({ search = "direct" }, "desc")), "Direct")
            local companies = list(crm_id, "company", { sort = { attr = "$last_activity", dir = "desc" } })
            test.eq(names(companies), "Alder Studio")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
