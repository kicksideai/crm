// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { deserializeFilters, parseScopeTokens, toQueryFilters } from './crm-filter'
import { matchedChoices, matchExcerpt } from './crm-model'
import type { CrmAttribute } from './crm-types'

const fields: CrmAttribute[] = [
  { object_type: 'deal', attr: 'stack', data_type: 'multi_select', label: 'Tech stack', config: { choices: ['React', 'Node JS'] } },
  { object_type: 'deal', attr: 'tools', data_type: 'text', label: 'Tools' },
]

describe('query filters', () => {
  it('speaks the operators the records query has', () => {
    expect(toQueryFilters([
      { attr: 'stack', op: 'any_of', value: ['React'] },
      { attr: 'a', op: 'is_empty', value: null },
      { attr: 'a', op: 'is_set', value: null },
      { attr: 'd', op: 'between', value: ['2026-01-01', '2026-02-01'] },
      { attr: 'd', op: 'before', value: '2026-01-01' },
      { attr: 'd', op: 'after', value: '2026-01-01' },
      { attr: 'tools', op: 'contains', value: 'go' },
    ])).toEqual([
      { attr: 'stack', op: 'in_list', value: ['React'] },
      { attr: 'a', op: 'is_null', value: true },
      { attr: 'a', op: 'is_null', value: false },
      { attr: 'd', op: 'gte', value: '2026-01-01' }, { attr: 'd', op: 'lte', value: '2026-02-01' },
      { attr: 'd', op: 'lt', value: '2026-01-01' },
      { attr: 'd', op: 'gt', value: '2026-01-01' },
      { attr: 'tools', op: 'contains', value: 'go' },
    ])
  })
  it('opens a view declared in the query\'s own words', () => {
    const open = deserializeFilters([{ attr: 'stack', op: 'in_list', value: ['React'] }, { attr: 'tools', op: 'is_null', value: false }], fields)
    expect(open.map((item) => item.op)).toEqual(['any_of', 'is_set'])
  })
  it('reads a typed token by label, in any case, and free text as contains', () => {
    expect(parseScopeTokens('tech_stack:react acme', fields)).toEqual({ filters: [{ attr: 'stack', op: 'eq', value: 'React' }], text: 'acme' })
    expect(parseScopeTokens('stack:node_js', fields).filters).toEqual([{ attr: 'stack', op: 'eq', value: 'Node JS' }])
    expect(parseScopeTokens('tools:go', fields).filters).toEqual([{ attr: 'tools', op: 'contains', value: 'go' }])
  })
})

describe('match excerpt', () => {
  it('shows the words around a match found at the start of a word', () => {
    expect(matchExcerpt('Northwind runs warehouses across three states with intelligent automation for the cold chain and more', 'intel')).toBe('…warehouses across three states with intelligent automation for the cold chain…'.replace('warehouses ', ''))
  })
  it('picks the options a search names, by value or label', () => {
    const attribute = { object_type: 'deal', attr: 'stack', data_type: 'multi_select', label: 'Tech stack', config: { choices: [{ value: 'rjs', label: 'React' }, { value: 'go', label: 'Go' }] as never } }
    expect(matchedChoices(['go', 'rjs'], 'react', attribute)).toEqual(['React'])
    expect(matchedChoices(['go', 'rjs'], 'RJS', attribute)).toEqual(['React'])
    expect(matchedChoices(['Django', 'Go'], 'go')).toEqual(['Go'])
    expect(matchedChoices(null, 'go')).toEqual([])
  })
  it('does not cut a short value', () => { expect(matchExcerpt('An intelligence firm', 'intel')).toBe('An intelligence firm') })
})
