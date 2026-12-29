// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { CrmAttribute, CrmFieldRole, CrmPipeline, CrmRecord, PipelineStage } from './crm-types'
import { apiName, fieldSection, fieldUi, humanize, stages, titleField } from './crm-model'

// What a record list shows before anyone has chosen columns for it. An object that
// moves through a pipeline is read to decide what to work on next, so its list opens
// on what that decision needs; any other object opens on its first declared fields.

// Columns every record carries whatever its schema declares. The `$` keeps them
// apart from attribute names, which start with a letter. The query orders by
// LAST_ACTIVITY_COLUMN under the same key.
export const AGE_COLUMN = '$age'
export const LAST_ACTIVITY_COLUMN = '$last_activity'
export const SYSTEM_COLUMNS = [
  { key: AGE_COLUMN, label: 'Age' },
  { key: LAST_ACTIVITY_COLUMN, label: 'Last activity' },
]

const DEFAULT_COUNT = 6
const DEFAULT_STALE_DAYS = 30
const DAY = 86_400_000

// The everyday words for a role, read only where no field declares it. A schema says
// `ui.role`; these serve the schemas written before a role could be declared.
const ROLE_WORDS: Partial<Record<CrmFieldRole, string[]>> = {
  stage: ['stage', 'deal_stage', 'dealstage', 'pipeline_stage'],
  owner: ['owner', 'owner_name', 'deal_owner', 'account_owner'],
  created: ['created', 'created_at', 'created_date', 'create_date', 'createdate'],
  next_step: ['next_step', 'next_steps'],
  tech_stack: ['tech_stack', 'technology_stack', 'technologies'],
}

function named(field: CrmAttribute, words: string[]): boolean {
  return words.includes(apiName(field.label || '')) || words.includes(apiName(field.attr))
}

function matchesStages(field: CrmAttribute, pipeline?: CrmPipeline): boolean {
  if (field.data_type !== 'select' || !pipeline) return false
  const known = new Set(stages(pipeline).flatMap((stage) => [apiName(stage.stage_id), apiName(stage.label)]))
  const choices = (field.config?.choices || []).map(choiceText)
  return choices.length > 0 && choices.every((choice) => known.has(apiName(choice)))
}

function choiceText(choice: unknown): string {
  return String(typeof choice === 'object' && choice !== null ? (choice as { value?: unknown }).value ?? '' : choice ?? '')
}

// The field that plays a role for this object: the declared one, else the one whose
// type or choices say so, else the one carrying the role's everyday name.
export function roleField(role: CrmFieldRole, fields: CrmAttribute[], pipeline?: CrmPipeline): CrmAttribute | undefined {
  const seen = fields.filter((field) => fieldSection(field) !== 'hidden')
  const declared = seen.find((field) => fieldUi(field).role === role)
  if (declared) return declared
  const free = seen.filter((field) => !fieldUi(field).role || fieldUi(field).role === 'subtitle')
  if (role === 'amount') return free.find((field) => field.data_type === 'currency')
  if (role === 'stage') {
    const byChoice = free.find((field) => matchesStages(field, pipeline))
    if (byChoice) return byChoice
  }
  const words = ROLE_WORDS[role] || []
  const candidates = role === 'created' ? free.filter((field) => field.data_type === 'date' || field.data_type === 'datetime') : free
  const byName = candidates.find((field) => named(field, words))
  if (byName || role !== 'owner') return byName
  return free.find((field) => field.data_type === 'relation' && field.config?.target?.kind === 'principal')
}

// The default columns of an object nobody has chosen columns for and whose schema
// declares no table view.
export function defaultColumns(fields: CrmAttribute[], pipeline?: CrmPipeline): string[] {
  const title = titleField(fields)
  const out = title ? [title.attr] : []
  const listed = fields.filter((field) => fieldUi(field).list !== false)
  if (pipeline) {
    const add = (role: CrmFieldRole) => { const field = roleField(role, listed, pipeline); if (field && !out.includes(field.attr)) out.push(field.attr) }
    add('stage'); add('amount'); add('owner')
    out.push(AGE_COLUMN, LAST_ACTIVITY_COLUMN)
    add('next_step'); add('tech_stack')
    return out
  }
  for (const field of listed) {
    if (out.length >= DEFAULT_COUNT) break
    if (fieldSection(field) === 'main' && !out.includes(field.attr)) out.push(field.attr)
  }
  return out
}

export function columnLabel(key: string, fields: CrmAttribute[]): string {
  return SYSTEM_COLUMNS.find((column) => column.key === key)?.label || fields.find((field) => field.attr === key)?.label || humanize(key)
}

// When the record began: the source's own creation date where the schema holds one,
// because an imported record is older than its import.
export function createdAt(record: CrmRecord, created?: CrmAttribute): string {
  const value = created ? record.values[created.attr] : undefined
  return typeof value === 'string' && value ? value : record.created_at || ''
}

export function daysSince(value: string | undefined, now = Date.now()): number | null {
  const at = value ? new Date(value).getTime() : Number.NaN
  return Number.isNaN(at) ? null : Math.max(0, Math.floor((now - at) / DAY))
}

const count = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'}`

// An age as a person says it: days, then weeks, then months, then years.
export function ageWords(value: string | undefined, now = Date.now()): string {
  const days = daysSince(value, now)
  if (days === null) return ''
  if (days === 0) return 'Today'
  if (days < 14) return count(days, 'day')
  if (days < 60) return count(Math.floor(days / 7), 'week')
  if (days < 730) return count(Math.floor(days / 30.44), 'month')
  return count(Math.floor(days / 365.25), 'year')
}

export function agoWords(value: string | undefined, now = Date.now()): string {
  const words = ageWords(value, now)
  return !words || words === 'Today' ? words : `${words} ago`
}

export function staleDays(pipeline?: CrmPipeline): number {
  const declared = Number(pipeline?.stale_after_days)
  return Number.isFinite(declared) && declared > 0 ? declared : DEFAULT_STALE_DAYS
}

function finished(stage: PipelineStage, all: PipelineStage[]): boolean {
  if (all.some((item) => item.terminal !== undefined || item.won !== undefined)) {
    return stage.terminal === true || (stage.terminal !== false && stage.won !== undefined)
  }
  // The stage editor writes no terminal flag, so a pipeline made there ends in
  // stages that only their names call finished.
  return [stage.stage_id, stage.label].some((text) => apiName(text).split('_').some((word) => ['won', 'lost', 'closed'].includes(word)))
}

// A record is stale when its stage is still open and nothing has happened on it for
// the pipeline's limit. A record with no activity at all is measured from its start.
// A record whose stage cannot be told is not called anything.
export function isStale(record: CrmRecord, pipeline: CrmPipeline | undefined, stage?: CrmAttribute, created?: CrmAttribute, now = Date.now()): boolean {
  if (!pipeline || !stage) return false
  const all = stages(pipeline)
  const value = apiName(String(record.values[stage.attr] ?? ''))
  const current = all.find((item) => apiName(item.stage_id) === value || apiName(item.label) === value)
  if (!current || finished(current, all)) return false
  const days = daysSince(record.last_activity_at || createdAt(record, created), now)
  return days !== null && days >= staleDays(pipeline)
}

export function usesActivity(columns: string[]): boolean {
  return columns.includes(AGE_COLUMN) || columns.includes(LAST_ACTIVITY_COLUMN)
}
