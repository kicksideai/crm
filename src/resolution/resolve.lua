local component = require("component")
local aliases = require("aliases")
local reader = require("reader")
local writer = require("writer")
local types = require("types")
local suggest = require("suggest")
local clearing = require("clearing")

local M = {}

type Value = string | number | boolean | { string }
type Values = { [string]: Value }
type Match = { alias_type: string?, alias_value: string | number? }
type ResolveArgs = {
    crm_id: string?,
    object_type: string?,
    record_id: string?,
    match: Match?,
    values: Values?,
}
type BlockArgs = { input: ResolveArgs?, config: { crm_id: string? }? }
type AliasAttribute = { attr: string?, data_type: string? }
type Reservation = {
    state: string?,
    record_id: string?,
    alias_hash: string?,
    create_id: string?,
}
type Record = { record_id: string, object_type: string, values: Values }
type External = {
    external_source: string,
    external_id: string,
    external_version: string,
}
type EventBody = {
    record_id: string,
    object_type: string,
    values: Values?,
    set: Values?,
    unset: { string }?,
}
type Command = { type: string, body: EventBody, external: External? }
type ProjectionCheckpoint = { last_seq: unknown? }
type AppendResult = { inserted: number?, max_seq: number?, outcomes: { { status: string? } }? }
type Suggestion = {
    left_id: string?,
    right_id: string?,
    confidence: number?,
    reason: string?,
    evidence_hash: string?,
}
type ResolveResult = {
    record: Record,
    created: boolean,
    outcomes: { { status: string? } },
    receipt: { crm_id: string, appended_seq: number? },
    checkpoint: { crm_id: string, appended_seq: number?, projected_seq: number?, last_seq: number?, target_seq: number? },
    merge_suggestions: { Suggestion },
}

local function trim(value: string?): string
    if value == nil then return "" end
    return (value:gsub("^%s*(.-)%s*$", "%1"))
end

local function copy_values(value: Values): Values
    local out: Values = {}
    for key, item in pairs(value) do
        if type(item) == "table" then
            local list: { string } = {}
            for index, entry in ipairs(item) do list[index] = entry end
            out[key] = list
        else
            out[key] = item
        end
    end
    return out
end

local function alias_attributes(crm_id: string, object_type: string, alias_type: string): ({ AliasAttribute }?, error?)
    local attributes, err = aliases.alias_attrs(crm_id, object_type, alias_type)
    if err then return nil, err end
    if type(attributes) ~= "table" or #attributes == 0 then
        return nil, errors.new({ kind = errors.INVALID, message = "unknown alias type for " .. object_type .. ": " .. alias_type })
    end
    if #attributes ~= 1 then
        return nil, errors.new({ kind = errors.INVALID, message = "alias type must map to exactly one field: " .. object_type .. "." .. alias_type })
    end
    return attributes :: { AliasAttribute }, nil
end

local function apply_alias_value(values: Values, attributes: { AliasAttribute }, alias_value: string | number)
    local attr = trim(attributes[1].attr)
    if attr ~= "" and values[attr] == nil then values[attr] = alias_value end
end

local function appended_seq(result: AppendResult?): number?
    return result and result.max_seq or nil
end

local function invalid(message: string): error
    return errors.new({ kind = errors.INVALID, message = message })
end

-- A request arrives from untyped callers: each field is read at its declared
-- shape. The values of `values` are judged by the CRM's applied schema.
local function request(args: unknown): (ResolveArgs?, error?)
    if type(args) ~= "table" then return nil, invalid("request must be an object") end
    local input = args :: { [string]: unknown }
    for _, field in ipairs({ "object_type", "record_id" }) do
        if input[field] ~= nil and type(input[field]) ~= "string" then
            return nil, invalid(field .. " must be a string")
        end
    end
    if input.match ~= nil then
        if type(input.match) ~= "table" then return nil, invalid("match must be an object") end
        local match = input.match :: { [string]: unknown }
        if match.alias_type ~= nil and type(match.alias_type) ~= "string" then
            return nil, invalid("match.alias_type must be a string")
        end
        local value = match.alias_value
        if value ~= nil and type(value) ~= "string" and type(value) ~= "number" then
            return nil, invalid("match.alias_value must be a string or number")
        end
    end
    if input.values ~= nil then
        if type(input.values) ~= "table" then return nil, invalid("values must be an object") end
        for key in pairs(input.values :: { [unknown]: unknown }) do
            if type(key) ~= "string" then return nil, invalid("values must be an object") end
        end
    end
    return input :: ResolveArgs, nil
end

function M.resolve(crm_id: string, input: unknown): (ResolveResult?, error?)
    crm_id = trim(crm_id)
    if crm_id == "" then return nil, errors.new({ kind = errors.INVALID, message = "crm_id required" }) end

    local allowed, access_err = writer.require_access(crm_id, (component.ACCESS.WRITE :: integer))
    if not allowed then return nil, access_err end

    local args, shape_err = request(input)
    if not args then return nil, shape_err end

    local object_type = trim(args.object_type)
    if object_type == "" then return nil, errors.new({ kind = errors.INVALID, message = "object_type required" }) end
    local match: Match = args.match or {}
    local alias_type = trim(match.alias_type)
    local alias_value = match.alias_value
    if alias_type == "" then return nil, errors.new({ kind = errors.INVALID, message = "match.alias_type required" }) end
    if alias_value == nil then return nil, invalid("match.alias_value must be a string or number") end

    local attributes, config_err = alias_attributes(crm_id, object_type, alias_type)
    if config_err then return nil, config_err end

    local proposed_id = trim(args.record_id)
    if proposed_id == "" then
        local generated, id_err = types.new_record_id(object_type)
        if id_err then return nil, id_err end
        proposed_id = generated :: string
    end
    local reservation, reservation_err = aliases.reserve(crm_id, object_type, alias_type, alias_value, proposed_id)
    if not reservation then return nil, reservation_err end

    -- Each reservation owns one create identity across retries. Legacy claims
    -- retain their original identity until projection or deletion retires them.
    local claim = reservation :: Reservation
    local creating = claim.state == "pending"
    local record_id = trim(claim.record_id)
    local values = copy_values(args.values or {})
    -- An empty value says the field is empty at the source: nothing on a new
    -- record, a clear of what an existing one holds.
    local unset: { string } = {}
    if creating then
        values = clearing.without_empty(values) :: Values
        apply_alias_value(values, attributes, alias_value)
    else
        local set, cleared, clear_err = clearing.update(crm_id, object_type, record_id, values)
        if clear_err then return nil, clear_err end
        values, unset = set :: Values, cleared :: { string }
    end

    local event_type = creating and types.EVENTS.RECORD_CREATED or types.EVENTS.RECORD_UPDATED
    local body: EventBody = { record_id = record_id, object_type = object_type }
    if creating then
        body.values = values
    else
        if next(values) ~= nil then body.set = values end
        if #unset > 0 then body.unset = unset end
    end

    local command: Command = { type = event_type, body = body }
    if creating then
        command.external = {
            external_source = "kickside.crm.resolve",
            external_id = object_type .. ":" .. alias_type .. ":" .. trim(claim.alias_hash)
                .. (claim.create_id and ":" .. claim.create_id or ""),
            external_version = "1",
        }
    end
    -- An existing record given nothing to set or clear is read, not updated:
    -- an empty `set` is stored as a JSON array, and a subscriber that reads
    -- `payload.set.<field>` fails on it.
    local result: unknown = nil
    if creating or next(values) ~= nil or #unset > 0 then
        local ok, append_err, appended = writer.append(crm_id, { command }, { own_identity = true })
        if not ok then return nil, append_err end
        result = appended
    end

    local append_result = type(result) == "table" and result :: AppendResult or nil
    local seq = appended_seq(append_result)
    local projected, projection_err = writer.catch_up_read_model(crm_id, seq)
    if not projected then return nil, projection_err end
    local projected_seq = tonumber((projected :: ProjectionCheckpoint).last_seq)
    -- A read that appended nothing targets the position the read model already covers.
    local target_seq = seq or projected_seq

    local existing, read_err = reader.get_record(crm_id, record_id)
    if read_err then return nil, read_err end
    if not existing then return nil, errors.new({ kind = errors.NOT_FOUND, message = "resolved record not found: " .. record_id }) end
    local existing_record = existing :: Record
    local record: Record = {
        record_id = existing_record.record_id,
        object_type = existing_record.object_type,
        values = copy_values(existing_record.values or {}),
    }
    if not creating then
        for key, value in pairs(values) do record.values[key] = value end
    end
    local created = creating and append_result ~= nil and (append_result.inserted or 0) > 0

    local out: ResolveResult = {
        record = record,
        created = created,
        outcomes = append_result and append_result.outcomes or {},
        receipt = {
            crm_id = crm_id,
            appended_seq = seq,
        },
        checkpoint = {
            crm_id = crm_id,
            appended_seq = target_seq,
            projected_seq = projected_seq,
            last_seq = projected_seq,
            target_seq = target_seq,
        },
        merge_suggestions = {},
    }
    if not creating then
        local suggestions, suggestion_err = suggest.after_resolve(crm_id, out)
        if suggestion_err then return nil, suggestion_err end
        out.merge_suggestions = suggestions and suggestions :: { Suggestion } or {}
    end
    return out, nil
end

function M.resolve_entry(args: ResolveArgs): (ResolveResult?, error?)
    return M.resolve(trim(args.crm_id), args)
end

function M.resolve_block(args: BlockArgs): (ResolveResult?, error?)
    local input = args.input or {}
    local config = args.config or {}
    return M.resolve(trim(config.crm_id), input)
end

return M
