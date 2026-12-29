// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { AGE_COLUMN, ageWords, agoWords, createdAt, defaultColumns, isStale, LAST_ACTIVITY_COLUMN, roleField } from './crm-columns'
import { objectAttributes } from './crm-model'
import type { CrmAttribute, CrmPipeline, CrmRecord } from './crm-types'

const field = (attr: string, data_type = 'text', more: Partial<CrmAttribute> = {}): CrmAttribute => ({ object_type: 'deal', attr, data_type, label: attr.replace(/_/g, ' '), ...more })
const pipeline: CrmPipeline = { collection_id: 'sales', object_type: 'deal', label: 'Sales', stages: [{ stage_id: 'demo', label: 'Demo' }, { stage_id: 'closed_won', label: 'Closed won' }] }
const title = field('name', 'text', { sort_order: 10, config: { ui: { role: 'title' } } })
const stage = field('dealstage', 'select', { sort_order: 20, config: { choices: ['demo', 'closed_won'] } })
const amount = field('amount', 'currency', { sort_order: 30 })
// Installed fields with no position, stored alphabetically ahead of the name.
const installed = [field('a_call_type', 'select', { config: { choices: ['x'] } }), field('b_intent_rating', 'number'), field('c_buying_role')]
const NOW = Date.parse('2026-12-18T12:00:00Z')
const record = (values: CrmRecord['values'], more: Partial<CrmRecord> = {}): CrmRecord => ({ record_id: 'deal:1', object_type: 'deal', values, created_at: '2026-12-01T00:00:00Z', ...more })

describe('field order', () => {
  it('puts fields that declare no position after the ones that do', () => {
    expect(objectAttributes([...installed, amount, title, stage], 'deal').map((item) => item.attr)).toEqual(['name', 'dealstage', 'amount', 'a_call_type', 'b_intent_rating', 'c_buying_role'])
  })
})

describe('default columns', () => {
  it('opens a pipeline object on what a decision needs, not on installed fields', () => {
    const fields = objectAttributes([...installed, field('hubspot_owner', 'text', { label: 'Deal owner' }), amount, title, stage, field('next_step', 'text', { label: 'Next step' }), field('stack_used', 'multi_select', { label: 'Tech stack', config: { choices: ['Go'] } })], 'deal')
    expect(defaultColumns(fields, pipeline)).toEqual(['name', 'dealstage', 'amount', 'hubspot_owner', AGE_COLUMN, LAST_ACTIVITY_COLUMN, 'next_step', 'stack_used'])
  })
  it('leaves out a role no field plays', () => {
    expect(defaultColumns([title, ...installed], pipeline)).toEqual(['name', AGE_COLUMN, LAST_ACTIVITY_COLUMN])
  })
  it('follows a declared role over a name, and honours list: false', () => {
    const fields = [title, field('next_step'), field('plan', 'text', { config: { ui: { role: 'next_step' } } }), field('secret', 'currency', { config: { ui: { list: false } } })]
    expect(defaultColumns(fields, pipeline)).toEqual(['name', AGE_COLUMN, LAST_ACTIVITY_COLUMN, 'plan'])
  })
  it('finds the owner by its target when no field is named owner', () => {
    expect(roleField('owner', [title, field('handled_by', 'relation', { config: { target: { kind: 'principal', kinds: ['user'] } } })])?.attr).toBe('handled_by')
  })
  it('keeps the first declared main fields for any other object', () => {
    expect(defaultColumns([title, stage, amount, field('d', 'text', { config: { ui: { section: 'collapsed' } } }), field('e')])).toEqual(['name', 'dealstage', 'amount', 'e'])
  })
})

describe('age', () => {
  it('reads in the words a person uses', () => {
    const at = (days: number) => new Date(NOW - days * 86_400_000).toISOString()
    expect([0, 1, 13, 20, 70, 800].map((days) => ageWords(at(days), NOW))).toEqual(['Today', '1 day', '13 days', '2 weeks', '2 months', '2 years'])
    expect(agoWords(at(1), NOW)).toBe('1 day ago')
    expect(ageWords('', NOW)).toBe('')
  })
  it('starts at the source\'s creation date, not at the import', () => {
    const created = field('createdate', 'datetime', { label: 'Create date' })
    expect(roleField('created', [title, created])?.attr).toBe('createdate')
    expect(createdAt(record({ createdate: '2025-01-01T00:00:00Z' }), created)).toBe('2025-01-01T00:00:00Z')
    expect(createdAt(record({}), created)).toBe('2026-12-01T00:00:00Z')
  })
})

describe('stale', () => {
  const quiet = { last_activity_at: '2026-11-01T00:00:00Z' }
  it('marks an open record nothing has happened on', () => {
    expect(isStale(record({ dealstage: 'demo' }, quiet), pipeline, stage, undefined, NOW)).toBe(true)
    expect(isStale(record({ dealstage: 'demo' }, { last_activity_at: '2026-12-10T00:00:00Z' }), pipeline, stage, undefined, NOW)).toBe(false)
  })
  it('measures a record with no activity from its start', () => {
    expect(isStale(record({ dealstage: 'demo' }), pipeline, stage, undefined, NOW)).toBe(false)
    expect(isStale(record({ dealstage: 'demo' }, { created_at: '2026-01-01T00:00:00Z' }), pipeline, stage, undefined, NOW)).toBe(true)
  })
  it('never marks a finished record, or one whose stage is unknown', () => {
    expect(isStale(record({ dealstage: 'closed_won' }, quiet), pipeline, stage, undefined, NOW)).toBe(false)
    expect(isStale(record({}, quiet), pipeline, stage, undefined, NOW)).toBe(false)
    const declared: CrmPipeline = { ...pipeline, stages: [{ stage_id: 'demo', label: 'Demo', terminal: true }, { stage_id: 'closed_won', label: 'Closed won' }] }
    expect(isStale(record({ dealstage: 'demo' }, quiet), declared, stage, undefined, NOW)).toBe(false)
  })
  it('treats an explicit terminal:false stage as open even when won:false is present', () => {
    const explicit: CrmPipeline = {
      ...pipeline,
      stages: [
        { stage_id: 'demo', label: 'Demo', terminal: false, won: false },
        { stage_id: 'closed_won', label: 'Closed won', terminal: true, won: true },
        { stage_id: 'closed_lost', label: 'Closed lost', terminal: true, won: false },
      ],
    }
    expect(isStale(record({ dealstage: 'demo' }, quiet), explicit, stage, undefined, NOW)).toBe(true)
    expect(isStale(record({ dealstage: 'closed_won' }, quiet), explicit, stage, undefined, NOW)).toBe(false)
    expect(isStale(record({ dealstage: 'closed_lost' }, quiet), explicit, stage, undefined, NOW)).toBe(false)
  })
  it('takes the limit the pipeline declares', () => {
    expect(isStale(record({ dealstage: 'demo' }, quiet), { ...pipeline, stale_after_days: 90 }, stage, undefined, NOW)).toBe(false)
  })
})
