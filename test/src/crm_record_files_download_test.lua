-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- kickside.crm.files download units (ATN-98): the attachment error code an
-- ingest failure maps to (contract §1), the edge that stands for a file and
-- how a failed upload read surfaces.
local test = require("test")
local download = require("download")
local files = require("files")

local function edge(upload_id: string, status: string, updated_at: string): { [string]: any }
    return { to_ref = "file:" .. upload_id, attrs = { provider = "test", ref = "11", status = status, updated_at = updated_at } }
end

local function RESERVED() return true, nil end

-- own_upload() -> the upload id the CRM derives for record "record", ref "11", attempt 1.
local function own_upload(): string
    return assert(download.upload_id("crm", "record", "test", "11", 1))
end

local function define_tests()
    test.describe("CRM attachment boundaries", function()
        local original_files, original_download = files.deps, download.deps
        test.after_each(function() files.deps, download.deps = original_files, original_download end)

        test.it("links the same identity when completion precedes the delivery link", function()
            local writes = {}
            local token_args
            download.deps = {
                identity = {
                    capture = function() return {}, nil end,
                    to_row = function() return { actor_id = "actor", actor_context = {} }, nil end,
                },
                tokens = { pack = function(args) token_args = args; return "token", nil end },
                reader = { internal_get_record = function() return { record_id = "record" }, nil end },
                assets = { reserve = RESERVED, adopt = function(request) return { upload_id = request.version_id }, nil end },
                files = { state = function() return { status = "ready" }, nil end },
                writer = { link_ref = function(crm_id, from_ref, edge_type, to_ref, attrs)
                    writes[#writes + 1] = { crm_id = crm_id, from_ref = from_ref, edge_type = edge_type, to_ref = to_ref, attrs = attrs }
                    return true, nil
                end },
                ingest = { ingest = function()
                    test.eq(token_args.on_error_id, download.ON_COMPLETE)
                    local result, err = download.on_upload_complete({ upload_id = token_args.upload_id,
                        status = "completed", params = token_args.params })
                    test.is_nil(err, tostring(err))
                    test.eq(result.success, true)
                    test.eq(#writes, 1, "callback links before ingest returns")
                    return { mime_type = "text/plain" }, nil
                end },
            }
            local result, err = download.fetch("crm", "record", { provider = "test", ref = "11", field = "file_url" }, "", 2)
            test.is_nil(err, tostring(err))
            test.eq(result, "downloaded")
            test.eq(#writes, 3, "callback, delivery link, the copy restored on it")
            local asset_id = download.asset_id(token_args.upload_id)
            test.eq(writes[1].attrs.asset_id, asset_id)
            test.is_nil(writes[2].attrs.asset_id)
            test.eq(writes[3].attrs.asset_id, asset_id, "the edge as stored after fetch names the CRM's copy")
            for _, write in ipairs(writes) do
                test.eq(write.crm_id, "crm")
                test.eq(write.from_ref, "crm:record")
                test.eq(write.edge_type, "attachment")
                test.eq(write.to_ref, "file:" .. token_args.upload_id)
                test.eq(write.attrs.provider, "test")
                test.eq(write.attrs.ref, "11")
                test.eq(write.attrs.attempt, 2)
                test.is_nil(write.attrs.status)
                test.is_nil(write.attrs.error)
            end
        end)

        test.it("leaves the copy to the callback when the file is not ready at the delivery link", function()
            local writes, adopted = {}, 0
            download.deps = {
                identity = {
                    capture = function() return {}, nil end,
                    to_row = function() return { actor_id = "actor", actor_context = {} }, nil end,
                },
                tokens = { pack = function() return "token", nil end },
                assets = { reserve = RESERVED, adopt = function(request) adopted = adopted + 1; return { upload_id = request.version_id }, nil end },
                files = { state = function() return { status = "pending" }, nil end },
                writer = { link_ref = function(_, _, _, _, attrs) writes[#writes + 1] = attrs; return true, nil end },
                ingest = { ingest = function() return { mime_type = "text/plain" }, nil end },
            }
            local result, err = download.fetch("crm", "record", { provider = "test", ref = "11", field = "file_url" }, "", 1)
            test.is_nil(err, tostring(err))
            test.eq(result, "downloaded")
            test.eq(#writes, 1)
            test.is_nil(writes[1].asset_id)
            test.eq(adopted, 0)
        end)

        test.it("keeps a copy error on the edge only when no retry can fix it", function()
            local writes, code = {}, "asset_too_large"
            download.deps = {
                reader = { internal_get_record = function() return { record_id = "record" }, nil end },
                assets = { reserve = RESERVED, adopt = function()
                    return nil, errors.new({ kind = errors.INVALID, message = "copy refused", details = { code = code } })
                end },
                writer = { link_ref = function(_, _, _, _, attrs) writes[#writes + 1] = attrs; return true, nil end },
            }
            local held = edge("upload", "ready", "")
            local result, err = download.on_upload_complete({ upload_id = own_upload(), status = "completed",
                params = { crm_id = "crm", record_id = "record", attrs = { provider = "test", ref = "11", attempt = 1 } } })
            test.is_nil(err, tostring(err))
            test.eq(result.success, true, "the file is ready without its copy")
            test.eq(writes[1].asset_error, "asset_too_large")
            test.is_nil(writes[1].asset_id)
            test.eq(download.ensure_asset("crm", "record", held), "shared")
            test.eq(writes[2].asset_error, "asset_too_large")
            held.attrs.asset_error = "asset_too_large"
            test.eq(download.ensure_asset("crm", "record", held), "skipped", "a final copy error is not retried")
            code = "asset_adoption_denied"
            held.attrs.asset_error = nil
            local outcome, failed_code = download.ensure_asset("crm", "record", held)
            test.eq(outcome, "share_failed", "a copy a retry may fix leaves the edge")
            test.eq(failed_code, "asset_adoption_denied")
            test.eq(#writes, 2)
        end)

        test.it("unlinks a retired edge and leaves its copy to the CRM's retention", function()
            local unlinked = {}
            download.deps = {
                writer = { unlink_ref = function(_, from_ref, _, to_ref) unlinked[#unlinked + 1] = from_ref .. " " .. to_ref; return true, nil end },
            }
            local shared = edge("a", "ready", "")
            shared.attrs.asset_id = "asset-a"
            assert(download.retire("crm", "record", shared))
            test.eq(unlinked[1], "crm:record file:a", "no reap here: another record may still reference the file")
        end)

        test.it("reserves the copy before uploads makes it, under the id derived from the upload", function()
            local order = {}
            download.deps = {
                assets = {
                    reserve = function(crm_id, asset_id, upload_id, lease_until)
                        order[#order + 1] = "reserve"
                        test.eq(crm_id, "crm")
                        test.eq(asset_id, (download.asset_id("upload")))
                        test.eq(upload_id, "upload")
                        test.not_nil(lease_until)
                        return true, nil
                    end,
                    adopt = function(request)
                        order[#order + 1] = "adopt"
                        test.eq(request.version_id, (download.asset_id("upload")))
                        return { upload_id = request.version_id }, nil
                    end,
                },
            }
            local asset_id, code = download.share("crm", "upload")
            test.is_nil(code)
            test.eq(asset_id, (download.asset_id("upload")))
            test.eq(table.concat(order, ","), "reserve,adopt")
        end)

        test.it("makes no copy it could not reserve", function()
            local adopted = false
            download.deps = {
                assets = {
                    reserve = function() return nil, "database is locked" end,
                    adopt = function() adopted = true; return {}, nil end,
                },
            }
            local asset_id, code = download.share("crm", "upload")
            test.is_nil(asset_id)
            test.eq(code, "asset_reservation_failed")
            test.eq(adopted, false)
        end)

        test.it("makes neither a copy nor an edge for a record deleted while its file was processed", function()
            local adopted, linked = false, false
            download.deps = {
                reader = { internal_get_record = function() return nil, nil end },
                assets = { reserve = RESERVED, adopt = function() adopted = true; return {}, nil end },
                writer = { link_ref = function() linked = true; return true, nil end },
            }
            local result, err = download.on_upload_complete({ upload_id = assert(download.upload_id("crm", "gone", "test", "11", 1)), status = "completed",
                params = { crm_id = "crm", record_id = "gone", attrs = { provider = "test", ref = "11", attempt = 1 } } })
            test.is_nil(err, tostring(err))
            test.eq(result.success, true)
            test.eq(result.changed, false)
            test.eq(adopted, false)
            test.eq(linked, false)
        end)

        test.it("counts a ready file whose copy failed apart from one that needs nothing", function()
            local held = edge("held", "ready", "")
            held.attrs.attempt = 1
            local copied = edge("copied", "ready", "")
            copied.attrs.asset_id, copied.attrs.ref = "asset-copied", "12"
            local all = { held, copied }
            download.deps = {
                writer = { require_access = function() return true, nil end },
                reader = { internal_get_record = function() return { record_id = "record" }, nil end },
                assets = { reserve = RESERVED, adopt = function()
                    return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "only the uploading actor",
                        details = { code = "asset_adoption_denied" } })
                end },
                files = {
                    expected = function() return { { provider = "test", ref = "11" }, { provider = "test", ref = "12" } }, nil end,
                    edges = function() return all, nil end,
                    best_edges = function() return { ["test\0" .. "11"] = held, ["test\0" .. "12"] = copied }, nil end,
                    edge_key = function(e) return "test\0" .. e.attrs.ref end,
                    state = function() return { status = "ready" }, nil end,
                    unnamed = function() return {}, nil end,
                },
            }
            local counts = assert(download.download_record("crm", "record", ""))
            test.eq(counts.share_failed, 1)
            test.eq(counts.share_error, "asset_adoption_denied")
            test.eq(counts.skipped, 1)
            test.eq(counts.shared, 0)
        end)

        test.it("links the copy derived from the upload, not an id the edge names", function()
            local held = edge("upload", "ready", "")
            held.attrs.asset_id = "someone-elses-upload"
            local asked
            files.deps = {
                reader = {
                    internal_get_record = function() return nil, nil end,
                    internal_references = function() return { { edge_type = "attachment", active = true,
                        to_ref = held.to_ref, attrs = held.attrs } }, nil end,
                },
                trusted = {
                    provenance = function() return { crm_files = { crm_id = "crm", record_id = "record", provider = "test", ref = "11" } }, nil end,
                    info = function() return { status = "completed", filename = "a.pdf", mime_type = "application/pdf", size = 1 }, nil end,
                },
                uploads = { delivery_url = function(id) asked = id; return "/api/v1/uploads/" .. id .. "/raw", nil end },
            }
            assert(files.record_file_url("crm", "record", "upload"))
            test.eq(asked, (files.asset_id("upload")))
        end)

        test.it("tells a reader a file too large to share is too large, not missing", function()
            local refused = errors.new({ kind = errors.NOT_FOUND, message = "Upload not found" })
            local held = edge("upload", "ready", "")
            held.attrs.asset_error = "asset_too_large"
            files.deps = {
                reader = {
                    internal_get_record = function() return nil, nil end,
                    internal_references = function() return { { edge_type = "attachment", active = true,
                        to_ref = held.to_ref, attrs = held.attrs } }, nil end,
                },
                trusted = {
                    provenance = function() return { crm_files = { crm_id = "crm", record_id = "record", provider = "test", ref = "11" } }, nil end,
                    info = function() return { status = "completed", filename = "big.pdf", mime_type = "application/pdf", size = 1 }, nil end,
                },
                uploads = { delivery_url = function(id) test.eq(id, "upload"); return nil, refused end },
            }
            local link, err = files.record_file_url("crm", "record", "upload")
            test.is_nil(link)
            test.eq(err:details().code, "too_large_to_share")
            held.attrs.asset_error = nil
            link, err = files.record_file_url("crm", "record", "upload")
            test.eq(err, refused, "a file without a copy for another reason keeps the uploads answer")
        end)

        test.it("preserves callback reference append errors", function()
            local fault = errors.new({ kind = errors.UNAVAILABLE, message = "reference storage unavailable" })
            download.deps = { writer = { link_ref = function() return nil, fault end },
                reader = { internal_get_record = function() return { record_id = "record" }, nil end },
            }
            local result, err = download.on_upload_complete({ upload_id = own_upload(), status = "error",
                params = { crm_id = "crm", record_id = "record", attrs = { provider = "test", ref = "11", attempt = 1 } } })
            test.is_nil(result)
            test.eq(err, fault)
        end)

        test.it("ignores a completion of an upload the CRM did not create for the attempt", function()
            local touched = {}
            download.deps = {
                reader = { internal_get_record = function() touched[#touched + 1] = "read"; return { record_id = "record" }, nil end },
                assets = { reserve = RESERVED, adopt = function() touched[#touched + 1] = "copy"; return {}, nil end },
                writer = { link_ref = function() touched[#touched + 1] = "link"; return true, nil end },
            }
            for _, status in ipairs({ "completed", "error" }) do
                local result, err = download.on_upload_complete({ upload_id = "archive-member", status = status,
                    params = { crm_id = "crm", record_id = "record", attrs = { provider = "test", ref = "11", attempt = 1 } } })
                test.is_nil(err, tostring(err))
                test.eq(result.success, true, "a callback uploads would retry is not an error")
                test.eq(result.changed, false)
            end
            test.eq(#touched, 0, "no read, copy or edge for another upload")
        end)

        test.it("keeps an archive one edge when its members complete with its token", function()
            local writes, adopted = {}, 0
            local token_args
            download.deps = {
                identity = {
                    capture = function() return {}, nil end,
                    to_row = function() return { actor_id = "actor", actor_context = {} }, nil end,
                },
                tokens = { pack = function(args) token_args = args; return "token", nil end },
                reader = { internal_get_record = function() return { record_id = "record" }, nil end },
                assets = { reserve = RESERVED, adopt = function(request) adopted = adopted + 1; return { upload_id = request.version_id }, nil end },
                files = { state = function() return { status = "failed" }, nil end },
                writer = { link_ref = function(_, _, _, to_ref, attrs)
                    writes[#writes + 1] = { to_ref = to_ref, attrs = attrs }
                    return true, nil
                end },
                ingest = { ingest = function() return { mime_type = "application/zip", metadata = { filename = "bundle.zip" } }, nil end },
            }
            local result, err = download.fetch("crm", "record", { provider = "test", ref = "11", field = "file_url" }, "", 1)
            test.is_nil(err, tostring(err))
            test.eq(result, "failed", "an archive is an unsupported type")
            -- uploads re-binds the archive's token to each member it extracts
            for _, member_id in ipairs({ "member-1", "member-2" }) do
                local answer, member_err = download.on_upload_complete({ upload_id = member_id, status = "completed",
                    params = token_args.params })
                test.is_nil(member_err, tostring(member_err))
                test.eq(answer.changed, false)
            end
            test.eq(adopted, 0, "no copy of a member")
            test.is_true(#writes > 0)
            for _, write in ipairs(writes) do
                test.eq(write.to_ref, "file:" .. own_upload(), "every edge names the archive's own upload")
            end
        end)

        test.it("reads attachment references beyond the first page", function()
            files.deps = { reader = { internal_references = function(_, _, _, limit, offset)
                local rows = {}
                for i = offset + 1, math.min(offset + limit, 507) do
                    rows[#rows + 1] = { edge_type = "attachment", active = true, to_ref = "file:" .. tostring(i) }
                end
                return rows, nil
            end } }
            local rows, err = files.edges("crm", "record")
            test.is_nil(err, tostring(err))
            test.eq(#(rows or {}), 507)
        end)

        test.it("preserves upload status storage faults", function()
            local fault = errors.new({ kind = errors.UNAVAILABLE, message = "upload storage unavailable" })
            files.deps = { trusted = { info = function() return nil, fault end } }
            local state, err = files.state("crm", "record", edge("upload", "ready", ""))
            test.is_nil(state)
            test.eq(err, fault)
        end)

        test.it("reports the last pre-ingest error only while its upload is missing", function()
            local missing = errors.new({ kind = errors.NOT_FOUND, message = "Upload not found" })
            files.deps = { trusted = { info = function() return nil, missing end } }
            local held = edge("upload", "ready", "")
            held.attrs.error, held.attrs.error_detail = "no_access", "access denied"
            local state = assert(files.state("crm", "record", held))
            test.eq(state.status, "failed")
            test.eq(state.error, "no_access")
            held.attrs.error, held.attrs.error_detail = "not_found", "file removed"
            state = assert(files.state("crm", "record", held))
            test.eq(state.error, "not_found")
            test.eq(state.error_detail, "file removed")
        end)

        test.it("preserves provenance storage faults", function()
            local fault = errors.new({ kind = errors.UNAVAILABLE, message = "provenance storage unavailable" })
            files.deps = { trusted = { provenance = function() return nil, fault end } }
            local valid, err = files.authentic("crm", "record", "upload", {})
            test.eq(valid, false)
            test.eq(err, fault)
        end)

        test.it("rejects ambiguous attachment fetcher declarations", function()
            files.deps = { registry = { find = function()
                return {
                    { data = { provider = "test", fetch_func = "test:a", parse_func = "test:parse" } },
                    { data = { provider = "test", fetch_func = "test:b", parse_func = "test:parse" } },
                }, nil
            end } }
            local found, err = files.fetcher("test")
            test.is_nil(found)
            test.not_nil(err)
        end)

        test.it("offers only usable registered attachment providers", function()
            files.deps = { registry = { find = function(query)
                test.eq(query[".kind"], "registry.entry")
                test.eq(query["meta.type"], "attachment.fetcher")
                return {
                    { data = { provider = "zeta", fetch_func = "test:zeta", parse_func = "test:parse" } },
                    { data = { provider = "alpha", fetch_func = "test:alpha", parse_func = "test:parse" } },
                    { data = { provider = "alpha", fetch_func = "test:alpha", parse_func = "test:parse" } },
                    { data = { provider = "no_parser", fetch_func = "test:fetch" } },
                    { data = { provider = "ambiguous", fetch_func = "test:one", parse_func = "test:parse" } },
                    { data = { provider = "ambiguous", fetch_func = "test:two", parse_func = "test:parse" } },
                }, nil
            end } }
            local providers = assert(files.attachment_providers())
            test.eq(#providers, 2)
            test.eq(providers[1], "alpha")
            test.eq(providers[2], "zeta")
        end)

        test.it("authorizes a backfill before reading records or schema", function()
            local scanned = false
            local denied = errors.new({ kind = errors.PERMISSION_DENIED, message = "write required" })
            download.deps = {
                writer = { require_access = function() return nil, denied end },
                reader = { internal_objects = function() scanned = true; return {}, nil end },
            }
            local result, err = download.backfill("crm", "", {})
            test.is_nil(result)
            test.eq(err, denied)
            test.eq(scanned, false)
        end)

        test.it("authorizes a delivery before reading its record", function()
            local scanned = false
            local denied = errors.new({ kind = errors.PERMISSION_DENIED, message = "write required" })
            download.deps = {
                writer = { require_access = function() return nil, denied end },
                reader = { internal_get_record = function() scanned = true; return nil, nil end },
            }
            local result, err = download.download_record("crm", "record", "")
            test.eq(scanned, false)
            test.is_nil(result)
            test.eq(err, denied)
        end)

        test.it("preserves image artifact faults on the image surface", function()
            local fault = errors.new({ kind = errors.UNAVAILABLE, message = "image storage unavailable" })
            files.deps = {
                reader = {
                    internal_get_record = function() return nil, nil end,
                    internal_references = function() return {
                        { edge_type = "attachment", active = true, to_ref = "file:upload",
                            attrs = { provider = "test", ref = "ref", status = "ready" } },
                    }, nil end,
                },
                trusted = {
                    info = function() return { status = "completed" }, nil end,
                    provenance = function() return { crm_files = { crm_id = "crm", record_id = "record", provider = "test", ref = "ref" } }, nil end,
                    source_image = function() return nil, fault end,
                },
            }
            local result, err = files.record_file_image("crm", "record", "upload")
            test.is_nil(result)
            test.eq(err, fault)
        end)
    end)

    test.describe("CRM record file download error codes", function()
        test.it("keeps a provider code from the contract vocabulary", function()
            local code, detail = download.error_code("fetch failed: no_access: file metadata HTTP 403")
            test.eq(code, "no_access")
            test.eq(detail, "file metadata HTTP 403")
            test.eq((download.error_code("fetch failed: not_found: file metadata HTTP 404")), "not_found")
            test.eq((download.error_code("fetch failed: too_large: declared 61 MB")), "too_large")
        end)

        test.it("reads a word outside the vocabulary as download_failed", function()
            local code, detail = download.error_code("fetch failed: timeout: deadline exceeded")
            test.eq(code, "download_failed")
            test.eq(detail, "fetch failed: timeout: deadline exceeded")
            test.eq((download.error_code("fetch failed: conversion_failed: x")), "download_failed")
            test.eq((download.error_code("fetch failed: expired: x")), "download_failed")
        end)

        test.it("maps ingest messages without a provider code", function()
            test.eq((download.error_code("too large")), "too_large")
            test.eq((download.error_code("download failed: connection reset")), "download_failed")
            test.eq((download.error_code("upload failed: disk full")), "upload_failed")
            test.eq((download.error_code("fetch failed: no code here")), "download_failed")
        end)
    end)

    test.describe("CRM record file unsupported types", function()
        test.it("refuses an archive by its content type whatever its name", function()
            test.is_true(download.unsupported_type("application/zip", "bundle.bin"))
            test.is_true(download.unsupported_type("Application/X-Zip-Compressed", nil))
        end)

        test.it("refuses an archive by its extension whatever its content type", function()
            test.is_true(download.unsupported_type("application/octet-stream", "Kestrel-Archive.ZIP"))
            test.is_true(download.unsupported_type(nil, "kestrel-archive.zip"))
        end)

        test.it("accepts readable files", function()
            test.is_false(download.unsupported_type("application/pdf", "brief.pdf"))
            test.is_false(download.unsupported_type("image/png", "order-flow.png"))
            test.is_false(download.unsupported_type("text/plain", "zip"))
            test.is_false(download.unsupported_type(nil, nil))
        end)
    end)

    test.describe("CRM record file edge choice", function()
        test.it("selects the newest attempt before its status", function()
            local old = edge("old", "ready", "2026-11-04T12:00:00Z")
            old.attrs.attempt = 1
            local newest = edge("new", "pending", "2026-11-04T09:00:00Z")
            newest.attrs.attempt = 2
            test.eq(files.best_edges({ old, newest })["test\0" .. "11"], newest)
            test.eq(files.best_edges({ newest, old })["test\0" .. "11"], newest)
        end)

        test.it("lets the edge furthest along stand for a file, in either order", function()
            local failed = edge("a", "failed", "2026-11-04T12:00:00Z")
            local pending = edge("b", "pending", "2026-11-04T10:00:00Z")
            local ready = edge("c", "ready", "2026-11-04T09:00:00Z")
            test.eq(files.best_edges({ failed, pending })["test\0" .. "11"], pending)
            test.eq(files.best_edges({ pending, failed })["test\0" .. "11"], pending)
            test.eq(files.best_edges({ pending, ready, failed })["test\0" .. "11"], ready)
            test.eq(files.best_edges({ failed, ready, pending })["test\0" .. "11"], ready)
        end)

        test.it("lets the later edge stand on a tie", function()
            local early = edge("a", "pending", "2026-11-04T09:00:00Z")
            local late = edge("b", "pending", "2026-11-04T11:00:00Z")
            test.eq(files.best_edges({ early, late })["test\0" .. "11"], late)
            test.eq(files.best_edges({ late, early })["test\0" .. "11"], late)
        end)
    end)

    -- record_files over stubbed reads: one ready edge whose upload this CRM wrote.
    test.describe("CRM record file reads", function()
        local saved = { reader = files.deps.reader, trusted = files.deps.trusted }
        local function with_reads(text: any, text_err: any, image_err: any): ({ any }?, any?)
            files.deps.reader = {
                internal_get_record = function() return nil, nil end,
                internal_references = function()
                    return { { edge_type = "attachment", active = true, to_ref = "file:u1",
                        attrs = { status = "ready", provider = "test", ref = "11" } } }, nil
                end,
            }
            files.deps.trusted = {
                info = function() return { status = "completed" }, nil end,
                provenance = function()
                    return { crm_files = { crm_id = "c1", record_id = "r1", provider = "test", ref = "11" } }
                end,
                primary_text = function() return text, text_err end,
                source_image = function() return nil, image_err end,
            }
            local out, err = files.record_files("c1", "crm:r1", {})
            files.deps.reader, files.deps.trusted = saved.reader, saved.trusted
            return out, err
        end

        test.it("reads an upload without a text artifact as a file with no text", function()
            local out, err = with_reads(nil, errors.new({ kind = errors.NOT_FOUND, message = "primary content artifact not found" }), nil)
            test.is_nil(err, tostring(err))
            test.eq(#(out :: { any }), 1)
            test.eq((out :: { any })[1].status, "ready")
            test.eq((out :: { any })[1].text_available, false)
        end)

        test.it("fails the read when the file text cannot be read", function()
            local out, err = with_reads(nil, "failed to get primary content artifact: database is locked", nil)
            test.is_nil(out)
            test.not_nil(err)
            test.eq(errors.is(err, errors.INTERNAL), true)
        end)

        test.it("fails the read when the file image cannot be read", function()
            local out, err = with_reads({ text = "x", chars = 1, truncated = false }, nil, "failed to find artifact parts: database is locked")
            test.is_nil(out)
            test.not_nil(err)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options: any): any return run_cases(options) end }
