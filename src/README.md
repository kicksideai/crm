<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-dark.png">
  <img src="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-light.png" alt="KickSide" width="320">
</picture>

# KickSide CRM

A Lua module and web component for typed business records. CRM provides object and field schemas, relations, table and board views, imports, search, record history, and agent and automation operations.

A new CRM starts with an empty schema. A consuming module or a user defines the objects, fields, and collections for its domain.

Install `kickside/crm` through **System → Modules**, create a CRM workspace entry, and configure its schema. See the [CRM guide](https://github.com/kicksideai/docs/blob/main/using/crm.md), [module contracts](https://github.com/kicksideai/crm/blob/main/docs/module.md), and [field configuration](https://github.com/kicksideai/crm/blob/main/docs/field-config.md).

![CRM with fictional demonstration data: a deals table, the sales pipeline board, and a company record with its activity](https://raw.githubusercontent.com/kicksideai/docs/main/assets/readme/crm-overview.webp)

The repository includes the backend, migrations, Vue web component, and Lua tests for SQLite and PostgreSQL.

## Reference

The [module contract](https://github.com/kicksideai/crm/blob/main/docs/module.md) describes structured results, Blocks,
ports, and persistence. [Field configuration](https://github.com/kicksideai/crm/blob/main/docs/field-config.md) describes
the object-neutral schema.

### Agent tools

Tool names link to their input/output schemas. Capabilities and the caller’s
resource access determine which tools are available.

| Tool | Selection and paging inputs |
| --- | --- |
| [`CRMList`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | None |
| [`CRMCreate`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | `title`, `idempotency_key` |
| [`CRMListRecords`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | `fields`, `limit`, `offset` |
| [`CRMGetRecord`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | See the operation schema |
| [`CRMGetBoard`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | `limit`, `offset` |
| [`CRMGetTimeline`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | `fields`, `limit`, `cursor` |
| [`CRMSchemaGet`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | See the operation schema |
| [`CRMSchemaApply`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | See the operation schema |
| [`CRMResolveRecord`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | See the operation schema |
| [`CRMCreateRecord`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | See the operation schema |
| [`CRMCreateRecords`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | `records` |
| [`CRMUpdateRecord`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | See the operation schema |
| [`CRMSetMembership`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | See the operation schema |
| [`CRMLogActivity`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | See the operation schema |
| [`CRMDeleteActivity`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | See the operation schema |
| [`CRMLinkReference`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | See the operation schema |
| [`CRMUnlinkReference`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | See the operation schema |

`CRMSchemaApply` uses a non-empty `config.choices` array for `select` and
`multi_select` attributes. Items are strings or objects with a non-empty
`value` and optional `label`; tokens are at most 255 bytes. See
[select vocabularies](https://github.com/kicksideai/crm/blob/main/docs/field-config.md#select-vocabularies) for examples.

### Record files

An attribute whose value holds provider file links is marked in the schema:

```yaml
- object_type: person
  attr: file_url
  data_type: text          # text or url
  config:
    attachment: { provider: hubspot }
```

The provider must declare a `registry.entry` with `meta.type: attachment.fetcher`,
`provider`, `fetch_func` and `parse_func`. `parse_func` turns a field value into
file refs without downloading; `fetch_func` downloads one ref.

| Entry | What it does |
| --- | --- |
| [`kickside.crm.files:record_attachments`](https://github.com/kicksideai/crm/blob/main/src/files/_index.yaml) | Automation port: `upsert` downloads, `delete` is a noop (the ops `kickside.sync` delivers). Config `crm_id`, `component_id` (provider connection; empty uses the single one). Input `{ record_id }`. Downloads every file the record's marked fields promise into uploads and tracks each identity on an `attachment` edge `crm:<record>` → `file:<upload_id>` with provider, ref and attempt attributes. |
| [`kickside.crm.files:on_upload_complete`](https://github.com/kicksideai/crm/blob/main/src/files/_index.yaml) | Completion and failure target for upload tokens. Rewrites the identity edge to wake consumers; reads use the upload’s current state. |
| [`kickside.crm.files:backfill`](https://github.com/kicksideai/crm/blob/main/src/files/_index.yaml) | `{ crm_id, component_id, object_type? }` → counts. Runs the same download for every existing record with a marked field, under the caller's WRITE. Safe to repeat. A record whose field value the provider cannot parse is counted in `errors` (the first 5 named in `error_records`) and the backfill goes on; an access, CRM or setup failure stops it. |
| [`kickside.crm.traits:record.files`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | `{ crm_id, record_ref, max_chars? }` → `{ success, files }`. Expected and downloaded files with status, error and text; READ on the CRM. |
| [`kickside.crm.traits:record.file_image`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | `{ crm_id, record_ref, upload_id }` → the original image of an `image/*` file, base64, up to 25 MB; READ on the CRM. |
| [`kickside.crm.traits:record.file_url`](https://github.com/kicksideai/crm/blob/main/src/traits/_index.yaml) | `{ crm_id, record_ref, upload_id }` → `{ success, url, expires_in, filename, content_type }`: a link to the original of a `ready` file, good for 5 minutes (`kickside.uploads:uploads` `delivery_url`). READ on the CRM, the field must still name the file and its upload must be this CRM's for this record; anything else is refused. |

Rules:

- Status comes from uploads: completed uploads read `ready`, failed uploads read
  `failed` / `conversion_failed`, and processing or missing uploads read `pending`.
  An edge error applies only when the upload does not exist; competing fetch
  failures may replace that error. Upload status always takes precedence.
- A file already `ready`, or `pending` for less than 24 h, is not downloaded
  again. An expired pending upload, `download_failed`, `no_access`,
  `conversion_failed` or `expired` opens the next attempt, up to 3 attempts.
  Retries and expiry run on an upsert delivery or a backfill with WRITE.
- Each attempt binds a deterministic upload ID in its completion token.
  Concurrent deliveries of that attempt create one upload and one edge;
  an ingest conflict writes nothing. An edge is written after ingestion or
  a pre-ingest failure, so a file without an edge still reads pending.
- Reads and retries select the newest attempt per provider/ref. Older attempts
  are ignored immediately and unlinked when the record is processed again.
  Status and timestamp break ties between existing edges of the same attempt.
- A file taken out of the field is no longer the record's: `record.files`
  leaves it out and `record.file_image` refuses it at once, and the next
  download of the record unlinks its edge (`reference.unlinked`). Its upload
  stays. Put back, the file is downloaded again as a new upload. This holds for
  edges of a provider one of the record's marked fields belongs to; an edge of
  any other provider was linked otherwise and stays.
- A fault reading an uploaded file fails `record.files`; only an upload
  without a text artifact reads as a file with no text.
- Pre-ingest error codes on the edge: `too_large` (over 50 MB), `no_access`, `not_found`,
  `download_failed`, `unsupported_type`, `upload_failed`. Archives are rejected
  after ingest as `unsupported_type`; conversion failures come from uploads.
- Identity edge writes, including completion and failure callbacks, emit
  `kickside.crm.events:reference.linked`. Consumers wake on that event and read
  the current upload state from `record.files`.
- An upload is served only if its `metadata.crm_files` names this CRM, record,
  provider and ref. An edge to any other upload is reported `failed` /
  `no_access` and not read.

#### Install: the download automations

Two `kickside.sync:sync` automations on the CRM's thread, both into
`record_attachments` with `{ record_id: payload.record_id }`, so a new file
downloads at once and a removed one is unlinked at once:

| source | filter |
| --- | --- |
| `kickside.crm.ports:record_created` | `payload.object_type == "person" && trim(payload.values.file_url ?? "") != ""` |
| `kickside.crm.ports:record_updated` | `payload.object_type == "person" && ((type(payload.set) == "map" && payload.set.file_url != nil) \|\| (payload.unset != nil && "file_url" in payload.unset))` |

Use the object type and attribute of your marked field. `record_updated`
carries only what changed: a set value or a cleared one in `unset`. A field a
source mirrors as empty ("" or an empty list in a `crm_records` upsert or a
`resolve`) arrives in `unset` when the record held a value, and not at all when
it held none or the field is required; an explicit `update` that sets `""`
still arrives as `set.file_url = ""`. Test `set` with
`type(payload.set) == "map"`, not `!= nil`: reading a field of an array fails
the filter, and `set` can still be an empty array. The CRM's own writers no
longer store one, but older events and commands posted as they are to the
commands endpoint can still carry it.

When a sink delivery merges records, its final update clears the optional
scalar attributes the source explicitly emptied. This update runs after the
merge so it also clears inherited values. Field write policies apply to these
clears. Relation changes use the relation commands.

The `crm_records` sink binds each idempotency key to the full delivery payload.
An exact retry reuses its receipt, including one written by an earlier CRM release.
Omitting an attribute preserves its value. Sending it empty requests a clear.
A source that starts emitting clears for an already delivered version must send
the changed payload under a new key. Reusing the old key returns
`idempotency_conflict`. This matters when replaying a HubSpot object whose
modification timestamp stayed the same across a field-mapping upgrade.

### Host requirements

Bind these exact requirement IDs through the module’s dependency declaration
or Hub plan. Existing explicit bindings take precedence over defaults.

| Requirement | Host binding or default |
| --- | --- |
| [`kickside.crm:api_router`](https://github.com/kicksideai/crm/blob/main/src/_index.yaml) | Host-supplied `http.router` |
| [`kickside.crm:ui_server`](https://github.com/kicksideai/crm/blob/main/src/_index.yaml) | Host-supplied `http.service` |
| [`kickside.crm:target_db`](https://github.com/kicksideai/crm/blob/main/src/_index.yaml) | Host-supplied `db.sql` |
| [`kickside.crm:thread_event_retention_days`](https://github.com/kicksideai/crm/blob/main/src/_index.yaml) | `365` |
| [`kickside.crm:write_origin_retention_days`](https://github.com/kicksideai/crm/blob/main/src/_index.yaml) | `30` |
| [`kickside.crm:sink_receipt_retention_days`](https://github.com/kicksideai/crm/blob/main/src/_index.yaml) | `30` |
| [`kickside.crm.security:user_security_scope`](https://github.com/kicksideai/crm/blob/main/src/security/_index.yaml) | `kickside.security.groups:members` |
| [`kickside.crm.security:admin_security_scope`](https://github.com/kicksideai/crm/blob/main/src/security/_index.yaml) | Host-supplied `security.scope` |

License: [KickSide Community License 1.0](https://github.com/kicksideai/crm/blob/main/LICENSE.md) · [Third-party notices](https://github.com/kicksideai/crm/blob/main/THIRD_PARTY_NOTICES.md).

[Documentation](https://github.com/kicksideai/docs) · [KickSide](https://kickside.ai)
