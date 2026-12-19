# CRM schema and typed projection contract

CRM is object-neutral. A declaration defines the object tables visible to the
CRM API and UI; the package default is empty.

```yaml
version: "5"
objects: []
attributes: []
pipelines: []
views: []
merge_config:
  objects: {}
```

Object identifiers are application vocabulary. CRM does not reserve or seed
business object types.

## Declaration authority

Schema is installed or edited through the CRM configuration contract. The
typed-table compiler applies each declaration transactionally and records its
revision. UI and agent record operations consume that schema; they do not
invent fields. Direct writes to `kickside_crm_*` tables are invalid.

An object declaration supplies a stable `type` and display metadata. Attribute
declarations use:

```yaml
object_type: asset
attr: custodian
data_type: relation
label: Custodian
sort_order: 20
system: false
config:
  target: { kind: principal, kinds: [user] }
  cardinality: one
  relation: held_by
  ui: { section: main, span: 2, list: true, form: true }
```

Supported scalar types are `text`, `email`, `phone`, `url`, `number`,
`currency`, `boolean`, `date`, `time`, `datetime`, `select`, `multi_select`,
`relation`, and `ai`. Common constraints are
`required`, `unique`, and `default`; type-specific constraints include
`min_length`, `max_length`, `pattern`, `min`, `max`, `precision`, and
`choices`. `config.ui` is presentation metadata and is returned unchanged.

A field with no `sort_order` follows every field that declares one.

### Field roles

`config.ui.role` says what a field means to a record list, whatever the field is
called: `title`, `subtitle`, `stage`, `amount`, `owner`, `created`, `next_step`, or
`tech_stack`. A declared role always wins. Where none is declared the list reads the
first currency field as the amount, a select whose choices are the pipeline's stages as
the stage, a relation to a principal as the owner, and otherwise a field with the
role's everyday name.

The columns of a list are, in order of authority: the columns the person chose, the
columns of a declared `table` view, and the default. The default for an object with a
pipeline is the title, stage, amount, owner, age, last activity, next step, and tech
stack, leaving out any role no field plays. The default for any other object is its
title and its first fields in `section: main`.

`$age` and `$last_activity` are columns every record has. A view may name them in
`spec.columns`. Age is measured from the `created` field, or from the record's own
creation where there is none.

A pipeline may declare `stale_after_days` (30 when absent). A record in an open stage
with no activity for that long is marked stale. Stages marked `terminal` or `won`, or
named as won, lost, or closed where a pipeline marks none, are not open.

## Select vocabularies

For `select` and `multi_select`, `config.choices` is a non-empty array of
allowed tokens. Prefer plain strings:

```yaml
data_type: select
config:
  choices: [new, active, closed]
```

An item can also be an object such as `{value: active, label: Active}`.
Schema application requires each object to carry a non-empty `value`; each
token is at most 255 bytes. Exports preserve the declared array and item shape.
A `select` record value matches one token; a `multi_select` value is an array
of string tokens.

The validator's `choice_token` converts string, number, and boolean items to
text. For objects it reads the first truthy `value`, `id`, or `label` and
converts it to text. Schema application requires `value` on object items, so
an object with only `id` or `label` is not a valid schema declaration.

## Typed references

Relations use one canonical target declaration:

- record: `{ kind: record, object_type: <declared object> }`
- principal: `{ kind: principal, kinds: [<principal kind>...] }`
- component: `{ kind: component, class: <component class>, contract: <id?> }`

`cardinality` is `one` or `many`. Values are typed references, never ambiguous
bare identifiers:

```json
{ "kind": "record", "type": "asset", "id": "019f..." }
```

Multi-valued relations use an array of the same shape. Each declared relation
compiles to an owned `kickside_crm_rel_*` table indexed by source and typed
target. It does not occupy a scalar field column.

## Owned SQL projection

All read-model tables use the `kickside_crm_` prefix and are scoped by
`crm_id`. The projection separates concerns:

- schema revision, object, and attribute catalogs;
- one compiled `kickside_crm_obj_*` table per declared object, containing
  record identity, canonical merge state, and typed scalar columns;
- one compiled `kickside_crm_rel_*` table per declared relation;
- database-native full-text indexes for searchable compiled columns;
- collection membership;
- activity, alias, merge-decision, and full-text-search indexes;
- saved views and pipeline declarations.

SQLite and PostgreSQL implement the same logical contract. Full-text search is
database-native, while the API first pages matching record identifiers and only
then hydrates the selected records. The component thread remains authoritative;
projection tables are replaceable read state.

## Search order

A search with no sort answers best match first: the exact name, the first words of the
name, names that start with what was typed, then words inside the name, then records
that match only in another searchable field. A typed word also finds the records that
carry a `multi_select` option whose value or label has a word starting with it; set
`config.searchable: false` on the field to leave its options out. Spaces and punctuation in a name are
ignored, so `acmerobotics` finds `Acme Robotics` and `Acme-Robotics`. A record found
only through another field carries `matched_in`, the attributes that matched. A search
that names a sort is answered in that sort.

Besides a declared scalar field, a records query sorts by `created_at`, `updated_at`,
`record_id` or `$last_activity`, the newest past activity on the record, linked to it, or
on a record one relation away. Records without any come last in both directions.

## Composition

Imports use the declared writable sink. Programmatic workflows use the
object-neutral Blocks and exact event ports. Visual Workflows is optional and
does not own schema, records, or execution semantics.
