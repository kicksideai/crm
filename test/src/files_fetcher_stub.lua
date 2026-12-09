-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Test attachment fetcher (provider "test"): a value is ids separated by ";".
-- parse_refs({value}) -> refs split on ";" and spaces; "bad" is refused the
-- way HubSpot refuses a value over 64 KB, "crash" raises.
-- fetch_attachment({ref, component_id}) -> a text file "file <ref>", naming the
-- connection it was fetched through when one is given.
-- A real zip of two stored text files, quote.txt and notes.md: uploads unpacks it.
local ZIP2 = "PK\003\004\020\000\000\000\000\000\000\000!\092`\022\148x\010\000\000\000\010\000\000\000\009\000\000\000quote.txtmember onePK\003\004\020\000\000\000\000\000\000\000!\092\247\0262\019\010\000\000\000\010\000\000\000\008\000\000\000notes.mdmember twoPK\001\002\020\003\020\000\000\000\000\000\000\000!\092`\022\148x\010\000\000\000\010\000\000\000\009\000\000\000\000\000\000\000\000\000\000\000\128\001\000\000\000\000quote.txtPK\001\002\020\003\020\000\000\000\000\000\000\000!\092\247\0262\019\010\000\000\000\010\000\000\000\008\000\000\000\000\000\000\000\000\000\000\000\128\0011\000\000\000notes.mdPK\005\006\000\000\000\000\002\000\002\000m\000\000\000a\000\000\000\000\000"

local function parse_refs(args: any): any
    local value = tostring(type(args) == "table" and args.value or "")
    if value == "bad" then return { error = "value is too long" } end
    if value == "crash" then error("parse_refs crashed") end
    local refs = {}
    for ref in tostring(type(args) == "table" and args.value or ""):gmatch("[^;%s]+") do refs[#refs + 1] = { ref = ref } end
    return { refs = refs }
end

local function fetch_attachment(args: any): any
    if tostring(args.ref) == "403" then return { error = "no_access: file access denied" } end
    if tostring(args.ref) == "zip" then
        return { bytes = "PK\3\4 archive", filename = "bundle.zip", content_type = "application/zip" }
    end
    if tostring(args.ref) == "zip2" then
        return { bytes = ZIP2, filename = "bundle2.zip", content_type = "application/zip" }
    end
    local via = tostring(args.component_id or "")
    local bytes = "file " .. tostring(args.ref) .. (via ~= "" and " via " .. via or "")
    return { bytes = bytes, filename = tostring(args.ref) .. ".txt", content_type = "text/plain" }
end

return { parse_refs = parse_refs, fetch_attachment = fetch_attachment }
