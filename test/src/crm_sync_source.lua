-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Harness-only pullable source: one meeting, the same on every check, with the
-- person whose address the config names.
local function pull(args: any): (any, any)
    local config = type(args) == "table" and args.config or nil
    local address = type(config) == "table" and config.address or nil
    return { items = { { item_key = "meeting:1", dedup_key = "meeting:1:v1", op = "upsert",
        payload = { id = "meeting:1", address = address, starts_at = "2026-03-02T09:00:00Z" } } }, has_more = false }, nil
end

return { pull = pull }
