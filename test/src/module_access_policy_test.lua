local test = require("test")
local registry = require("registry")
local security = require("security")
local api_access = require("api_access")

local function define_tests()
    test.describe("CRM module access", function()
        test.it("admits exactly the listed endpoint identities", function()
            local policy_id = "kickside.crm.security:crm_endpoint_access"
            local declaration, declaration_err = registry.get(policy_id)
            test.is_nil(declaration_err)
            test.not_nil(declaration)
            test.is_nil(declaration.data.policy.conditions)
            local expected = {
                ["kickside.crm.api:bootstrap.endpoint"] = true,
                ["kickside.crm.api:get.endpoint"] = true,
                ["kickside.crm.api:panels.endpoint"] = true,
                ["kickside.crm.api:apply.endpoint"] = true,
                ["kickside.crm.api:schema.get.endpoint"] = true,
                ["kickside.crm.api:export_config.endpoint"] = true,
                ["kickside.crm.api:query.endpoint"] = true,
                ["kickside.crm.api:resolve.endpoint"] = true,
            }
            local listed = {}
            for _, id in ipairs(declaration.data.policy.resources) do
                test.is_true(expected[id] == true, id)
                test.is_nil(listed[id], id)
                listed[id] = true
                local entry, err = registry.get(id)
                test.is_nil(err, id)
                test.not_nil(entry, id)
                test.eq(entry.kind, "http.endpoint", id)
            end
            for id in pairs(expected) do test.is_true(listed[id] == true, id) end
            local policy, policy_err = security.policy(policy_id)
            test.is_nil(policy_err)
            local actor = security.new_actor("listed-endpoint-member", {})
            local endpoints, find_err = registry.find({[".kind"] = "http.endpoint"})
            test.is_nil(find_err)
            for _, entry in ipairs(endpoints) do
                local id = tostring(entry.id)
                test.eq(policy:evaluate(actor, "access", id), expected[id] and "allow" or "undefined", id)
            end
            for id in pairs(expected) do
                test.eq(policy:evaluate(actor, "access", id .. ".unlisted"), "undefined", id)
            end
        end)
        test.it("declares the compatible platform Members default", function()
            local requirement, err = registry.get("kickside.crm.security:user_security_scope")
            test.is_nil(err)
            test.not_nil(requirement)
            test.eq(requirement.meta.value_kind, "security.scope")
            test.eq(requirement.data.default, "kickside.security.groups:members")
        end)
        test.it("declares typed host requirements without app:* defaults and binds every migration", function()
            local expected = {
                ["kickside.crm:api_router"] = "http.router",
                ["kickside.crm:ui_server"] = "http.service",
                ["kickside.crm:target_db"] = "db.sql",
                ["kickside.crm.security:admin_security_scope"] = "security.scope",
            }
            for id, value_kind in pairs(expected) do
                local requirement, err = registry.get(id)
                test.is_nil(err, id)
                test.not_nil(requirement, id)
                test.eq(requirement.meta.value_kind, value_kind, id)
                test.is_nil(requirement.data.default, id)
            end
            local target_db, target_err = registry.get("kickside.crm:target_db")
            test.is_nil(target_err)
            local targets = {}
            for _, item in ipairs(target_db.data.targets or {}) do
                targets[tostring(item.entry) .. "::" .. tostring(item.path)] = true
            end
            test.is_true(targets["kickside.crm.files:asset_db_access::.policy.resources"] == true)
            test.is_true(targets["kickside.crm.persist:config::.meta.db_id"] == true)
            local migrations, m_err = registry.find({ ["meta.type"] = "migration" })
            test.is_nil(m_err)
            local crm_migrations = 0
            for _, entry in ipairs(migrations) do
                local id = tostring(entry.id)
                if id:match("^kickside%.crm%.migrations:") then
                    crm_migrations = crm_migrations + 1
                    test.is_true(targets[id .. "::.meta.target_db"] == true, id)
                end
            end
            test.is_true(crm_migrations >= 10)
        end)
        test.it("redacts 5xx API errors while preserving actionable 4xx messages", function()
            local s400, b400 = api_access.error_response(
                errors.new({ kind = errors.INVALID, message = "declaration is invalid" }),
                "CRM schema apply failed",
                "schema_apply_failed"
            )
            test.eq(s400, 400)
            test.eq(b400.code, "schema_apply_failed")
            test.eq(b400.error, "declaration is invalid")

            local s409, b409 = api_access.error_response(
                errors.new({ kind = errors.CONFLICT, message = "revision mismatch" }),
                "CRM schema apply failed",
                "schema_revision_conflict"
            )
            test.eq(s409, 409)
            test.eq(b409.code, "schema_revision_conflict")
            test.eq(b409.error, "revision mismatch")

            local s500, b500 = api_access.error_response(
                errors.new({ kind = errors.INTERNAL, message = "SQLITE_ERROR: no such column: internal_secret_col" }),
                "CRM bootstrap failed"
            )
            test.eq(s500, 500)
            test.eq(b500.success, false)
            test.eq(b500.error, "CRM bootstrap failed")
            test.is_nil((b500.error:find("SQLITE_ERROR", 1, true)))

            local s500_raw, b500_raw = api_access.error_response(
                "pq: password authentication failed for user kickside",
                "CRM query failed"
            )
            test.eq(s500_raw, 500)
            test.eq(b500_raw.error, "CRM query failed")
            test.is_nil((b500_raw.error:find("password", 1, true)))

            local s503, b503 = api_access.error_response(
                errors.new({ kind = errors.UNAVAILABLE, message = "dial tcp 10.0.0.5:5432: connection refused" }),
                "CRM delete unavailable"
            )
            test.eq(s503, 503)
            test.eq(b503.error, "CRM delete unavailable")
            test.is_nil((b503.error:find("10.0.0.5", 1, true)))
        end)
        test.it("does not declare an unused retention option", function()
            local binding, err = registry.get("kickside.crm.binding:crm")
            test.is_nil(err)
            test.not_nil(binding)
            test.is_nil(binding.meta.retention.drain_aware)
        end)
        test.it("composes endpoints, discovery and tools without another module", function()
            local selected = "kickside.crm.security:module_access"
            local entry, entry_err = registry.get(selected)
            test.is_nil(entry_err)
            test.not_nil(entry)
            test.eq(entry.meta.title, "CRM")
            test.eq(entry.meta.surface, "kickside.crm")
            test.eq(entry.meta.intent, "module_access")
            test.is_true(entry.meta.private ~= true)
            local policies, seen = {}, {}
            local function include(id)
                if seen[id] then return end
                seen[id] = true
                local policy, policy_err = security.policy(id)
                test.is_nil(policy_err, id)
                test.not_nil(policy, id)
                policies[#policies + 1] = policy
                local declaration, declaration_err = registry.get(id)
                test.is_nil(declaration_err, id)
                if id ~= selected then test.is_true(declaration.meta.private == true, id) end
                for _, companion in ipairs(declaration.meta.includes or {}) do include(companion) end
            end
            include(selected)
            local scope, scope_err = security.new_scope(policies)
            test.is_nil(scope_err)
            local actor = security.new_actor("crm-member", {})
            local expected_endpoints = {
                ["kickside.crm.api:bootstrap.endpoint"] = true,
                ["kickside.crm.api:get.endpoint"] = true,
                ["kickside.crm.api:panels.endpoint"] = true,
                ["kickside.crm.api:apply.endpoint"] = true,
                ["kickside.crm.api:schema.get.endpoint"] = true,
                ["kickside.crm.api:export_config.endpoint"] = true,
                ["kickside.crm.api:query.endpoint"] = true,
                ["kickside.crm.api:resolve.endpoint"] = true,
            }
            local endpoints, find_err = registry.find({ [".kind"] = "http.endpoint" })
            test.is_nil(find_err)
            local count = 0
            for _, endpoint in ipairs(endpoints) do
                local id = tostring(endpoint.id)
                if id:match("^kickside%.crm%.") then
                    local expected = expected_endpoints[id] and "allow" or "undefined"
                    test.eq(scope:evaluate(actor, "access", id), expected, id)
                    count = count + 1
                end
            end
            test.is_true(count > 0)
            for _, id in ipairs({ "kickside.crm.surface:nav_item", "kickside.crm.surface:surface_view",
                "kickside.crm.traits:list_records" }) do
                local resource, resource_err = registry.get(id)
                test.is_nil(resource_err, id)
                test.not_nil(resource, id)
                test.eq(scope:evaluate(actor, "registry.get", id), "allow", id)
            end
            test.eq(scope:evaluate(actor, "funcs.call", "kickside.crm.traits:list_records"), "allow")
            test.eq(scope:evaluate(actor, "access", "kickside.crm.api:future.endpoint"), "undefined")
            for _, id in ipairs({ "kickside.users.api:me.endpoint", "kickside.crm_extension.api:list.endpoint" }) do
                for _, action in ipairs({ "access", "registry.get", "funcs.call" }) do
                    test.eq(scope:evaluate(actor, action, id), "undefined", id .. " " .. action)
                end
            end
        end)
    end)
end
local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
