// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import RecordsView from './RecordsView.vue'
import type { CrmAttribute, CrmObject, CrmRecord, CrmView } from '../crm-types'

const companyObj: CrmObject = { type: 'company', label: 'Companies' }
const untitledAttrs: CrmAttribute[] = [
  { object_type: 'company', attr: 'employees', label: 'Employees', data_type: 'number' },
  { object_type: 'company', attr: 'company_name', label: 'Company Name', data_type: 'text' },
]
const titledAttrs: CrmAttribute[] = [
  { object_type: 'company', attr: 'company_name', label: 'Company Name', data_type: 'text', config: { ui: { role: 'title' } } },
  { object_type: 'company', attr: 'employees', label: 'Employees', data_type: 'number' },
]
const row: CrmRecord = {
  record_id: 'company:acme',
  object_type: 'company',
  values: { company_name: 'Acme Corp', employees: 620 },
}

vi.mock('@iconify/vue', () => ({ Icon: { template: '<span />' } }))
vi.mock('@wippy-fe/proxy', () => ({
  host: { toast: vi.fn() },
  api: { get: vi.fn(), post: vi.fn() },
}))
vi.mock('../crm-api', () => ({
  applyCommands: vi.fn(async () => undefined),
  countRecords: vi.fn(async () => 1),
  getBoard: vi.fn(async () => ({})),
  getTimeline: vi.fn(async () => []),
  listRecords: vi.fn(async () => ({ rows: [row], total: 1, limit: 50, offset: 0 })),
  readListViews: vi.fn(async () => ({})),
  recordsByIds: vi.fn(async () => []),
  writeListViews: vi.fn(async () => undefined),
}))

describe('RecordsView header density and sort footer', () => {
  it('shows default sort label instead of printing "sorted by asc" and shows field label when sorted', async () => {
    const view = mount(RecordsView, {
      props: {
        crmId: 'crm-1',
        object: companyObj,
        objects: [companyObj],
        attributes: untitledAttrs,
        pipelines: [],
        views: [],
      },
    })
    await flushPromises()

    expect(view.get('[data-test="sort-label"]').text()).toBe('Sorted by last updated')
    expect(view.text()).not.toContain('sorted by asc')

    const headerButtons = view.findAll('.crm-table thead th button')
    const nameBtn = headerButtons.find(b => b.text().includes('Company Name'))!
    await nameBtn.trigger('click')
    await flushPromises()

    expect(view.get('[data-test="sort-label"]').text()).toBe('Sorted by company name asc')
    view.unmount()
  })

  it('hides the empty saved-views bar until Save view is opened or saved views exist', async () => {
    const view = mount(RecordsView, {
      props: {
        crmId: 'crm-1',
        object: companyObj,
        objects: [companyObj],
        attributes: titledAttrs,
        pipelines: [],
        views: [],
      },
    })
    await flushPromises()

    expect(view.find('.crm-viewsbar').exists()).toBe(false)
    expect(view.get('[data-test="sort-label"]').text()).toBe('Sorted by company name asc')

    await view.get('button[aria-label="Save view"]').trigger('click')
    expect(view.find('.crm-viewsbar').exists()).toBe(true)
    expect(view.find('input[aria-label="View name"]').exists()).toBe(true)
    view.unmount()

    const saved: CrmView = { view_id: 'v1', object_type: 'company', name: 'Enterprise', layout: 'table', spec: {} }
    const withViews = mount(RecordsView, {
      props: {
        crmId: 'crm-1',
        object: companyObj,
        objects: [companyObj],
        attributes: titledAttrs,
        pipelines: [],
        views: [saved],
      },
    })
    await flushPromises()

    expect(withViews.find('.crm-viewsbar').exists()).toBe(true)
    expect(withViews.text()).toContain('Enterprise')
    withViews.unmount()
  })
})
