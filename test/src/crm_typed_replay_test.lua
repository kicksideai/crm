-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local actors = require("actors")
local contract = require("contract")
local security = require("security")
local sql = require("sql")
local storage = require("storage")
local test = require("test")
local time = require("time")
local types = require("types")
local uuid = require("uuid")

type Values = { [string]: unknown }
type Attribute = { object_type: string, attr: string, data_type: string, config: Values }
type FieldGroup = { kind: string, attrs: string, value: unknown }

local AT = "2026-01-01T12:00:00Z"
local RECORD = "fixture-person"

-- Event 145694's person set map, grouped by the deployed field types and values.
-- Nonempty values and envelope identities are synthetic.
local REPORTED_FIELDS: { FieldGroup } = {
    { kind = "datetime", attrs = "first_form_at recent_form_at", value = "" },
    { kind = "number", attrs = [[
        followercount intent_score kloutscoregeneral latitude linkedinconnections longitude merged
        num_contacted_notes quiz_scoring referralprogrammgroup signalcompanyscore total_revenue
        wippy_days_since_meaningful_touch
    ]], value = "" },
    { kind = "phone", attrs = "phone", value = "" },
    { kind = "text", attrs = [[
        address aicapabilitiesemailsent aillm_in_project annualrevenue attendee_status budget_discussed
        buying_intent_rating can_the_tools_and_apps_you_use_currently_talk_to_each_other_easily_
        city company_name company_size contact_urgency_driver country currentlyinworkflow customer
        customer_nps_score data_accessibility_question date_of_birth degree donotemail duplicate_review_status
        emaildomain enroll_in_nps_survey fax field_of_study file_url first_form form_message gender graduation_date
        gtm_budget_indicators gtm_decision_makers gtm_objections gtm_project_type gtm_tech_stack gtm_timeline
        how_did_you_hear_about_us_ how_quickly_can_decision_makers_approve_trying_out_an_ai_based_project_
        how_soon_could_ai_automation_save_your_team_time_or_money_
        how_strong_are_your_security_and_compliance_basics_as_well_as_needs_
        how_well_do_you_have_your_workflows__processes__and_routines_written_down_or_mapped_out_
        hubspot_team_id icp_persona_fit icp_score icp_success_score
        if_you_could_solve_a_problem__yesterday__what_is_the_biggest_challenge_you_d_like_to_explore_a_solu
        industry job_function job_title last_fireflies_meeting_id latest_meeting_type lead_label lead_temperature
        lemlistemailqualification linkedin_url linkedinbio marital_status military_status mobilephone
        next_steps_defined notes nps_customer_feedback nps_label numemployees outreachsequence outreachstatus
        owneremail ownername pain_points_mentioned pain_signals pending_customer_context potential_duplicate_email
        previous_job_title primary_need project_details project_stage reasonfornotdoingbusiness recent_form
        recommended_angle referral_program_outreach referralemailsent relationship_status relationship_warmth
        required_tech_stack salutation school seniority services_required signalrole ss_agent_confidence
        ss_icp_rationale ss_next_action start_date state stillworksatcompany submission_website tag twitterbio
        twitterhandle twitterprofilephoto type_of_work website what_is_your_biggest_ai_challenge_right_now
        what_is_your_biggest_conversion_challenge what_shopify_or_shopify_plus_elements_do_you_need_help_with_for_your_website
        what_type_of_work_do_you_do which_ai_tools_are_you_already_using_in_your_workflows wippy_intent_trend
        wippy_last_meaningful_touch_summary wippy_sentiment wippy_top_objections work_email your_name your_name_ zip
    ]], value = "" },
    { kind = "boolean", attrs = "newsletter_optin", value = false },
    { kind = "datetime", attrs = "created_at hubspot_owner_assigneddate latest_source_at notes_last_updated updated_at", value = AT },
    { kind = "email", attrs = "email owner_email", value = "person@example.test" },
    { kind = "number", attrs = "form_submissions", value = 0 },
    { kind = "number", attrs = "hs_object_id num_notes", value = "123" },
    { kind = "text", attrs = [[
        first_name hs_buying_role hubspot_owner_id is_champion last_name latest_source
        lead_status lifecycle_stage name original_source owner_name
    ]], value = "Example" },
}

local function setup(attributes: { Attribute }): (string, any)
    local crm_id = uuid.v7()
    local actor = actors.make(uuid.v4())
    local scope = assert(security.new_scope({ assert(security.policy("app:user")) }))
    local threads = assert(contract.get(types.THREADS)):with_actor(actor):with_scope(scope):open()
    local _, thread_err = threads:ensure_thread({
        component_id = crm_id, impl_id = types.CRM_IMPL, thread_class = types.THREAD_CLASS,
    })
    test.is_nil(thread_err)
    local db = assert(sql.get(types.db_id())) :: sql.DB
    local _, schema_err = storage.ensure(db, db:type(), crm_id, {
        version = "replay-v1",
        objects = { { id = "person", type = "person", label = "Person" } },
        attributes = attributes,
    })
    db:release()
    test.is_nil(schema_err, tostring(schema_err))
    return crm_id, threads
end

local function append_and_wait(threads: any, crm_id: string, event_type: string, body: Values)
    local appended, append_err = threads:append_events({
        thread_id = crm_id, events = { { type = event_type, role = "user", body = body } },
    })
    test.is_nil(append_err, tostring(append_err))
    local checkpoint, wait_err = threads:await_projection({
        thread_id = crm_id, kind = types.PROJECTION_KIND, token = appended.token,
        deadline = time.now():add("10s"):format_rfc3339(),
    })
    if wait_err or not checkpoint or checkpoint.covered ~= true then
        local db = assert(sql.get(types.db_id())) :: sql.DB
        local rows = assert(db:query("SELECT last_error FROM kickside_projection_cursor WHERE thread_id = $1", { crm_id }))
        db:release()
        error(tostring(wait_err) .. "; cursor error: " .. tostring(rows[1].last_error), 0)
    end
end

local function seed(threads: any, crm_id: string, values: Values)
    append_and_wait(threads, crm_id, types.EVENTS.RECORD_CREATED, {
        record_id = RECORD, object_type = "person", occurred_at = AT, values = values,
    })
end

local function assert_values(crm_id: string, null_fields: { string }, retained: Values)
    local db = assert(sql.get(types.db_id())) :: sql.DB
    local schema = assert(storage.load_schema(db, crm_id))
    local record = assert(storage.get(db, schema, "person", RECORD))
    local filters = {}
    for _, attr in ipairs(null_fields) do filters[#filters + 1] = { attr = attr, op = "is_null" } end
    local matches = assert(storage.list(db, schema, "person", { filters = filters }))
    db:release()
    for _, attr in ipairs(null_fields) do test.is_nil(record.values[attr], attr .. " should be NULL") end
    test.eq(matches.total, 1)
    for attr, value in pairs(retained) do test.eq(record.values[attr], value, attr) end
end

local function define_tests()
    test.describe("Typed clears in the event log", function()
        test.it("folds the reported person update with SQL NULLs", function()
            local attributes: { Attribute } = {}
            local set, original, null_fields = {}, {}, {}
            for _, group in ipairs(REPORTED_FIELDS) do
                for attr in group.attrs:gmatch("%S+") do
                    attributes[#attributes + 1] = {
                        object_type = "person", attr = attr, data_type = group.kind, config = { indexed = true },
                    }
                    set[attr] = group.value
                    if group.value == "" and (group.kind == "datetime" or group.kind == "number") then
                        original[attr] = group.kind == "datetime" and AT or 7
                        null_fields[#null_fields + 1] = attr
                    end
                end
            end
            local crm_id, threads = setup(attributes)
            seed(threads, crm_id, original)
            append_and_wait(threads, crm_id, types.EVENTS.RECORD_UPDATED, {
                record_id = RECORD, object_type = "person", actor = "fixture-actor",
                occurred_at = AT, set = set, unset = {},
                delivery = { outcome = "updated", payload_hash = "fixture-digest",
                    dest_ref = { crm_id = crm_id, object_type = "person", record_id = RECORD } },
            })
            assert_values(crm_id, null_fields, {
                name = "Example", first_form = "", recent_form = "", phone = "",
                newsletter_optin = false, form_submissions = 0,
            })
        end)

        test.it("clears other typed columns, including unique indexed values", function()
            local prior = { boolean = true, currency = 5, date = "2026-01-01", time = "12:00:00", multi_select = { "one" } }
            local attributes: { Attribute } = {}
            local set, null_fields = {}, {}
            for kind in pairs(prior) do
                attributes[#attributes + 1] = { object_type = "person", attr = kind, data_type = kind,
                    config = { unique = kind == "currency", indexed = true, choices = { "one" } } }
                set[kind] = ""
                null_fields[#null_fields + 1] = kind
            end
            local crm_id, threads = setup(attributes)
            seed(threads, crm_id, prior)
            append_and_wait(threads, crm_id, types.EVENTS.RECORD_UPDATED, {
                record_id = RECORD, object_type = "person", occurred_at = AT, set = set, unset = {},
            })
            assert_values(crm_id, null_fields, {})
        end)
    end)
end

return { run = test.run_cases(define_tests) }
