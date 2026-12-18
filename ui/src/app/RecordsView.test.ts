// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import RecordsView from './RecordsView.vue'
import type { CrmAttribute } from '../crm-types'

const { get, post, put } = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), put: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get, post, put }, host: { toast: vi.fn() } }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<i />' } }))
vi.mock('./RecordEditor.vue', () => ({ default: { template: '<div />' } }))

const attributes: CrmAttribute[] = [
  { object_type: 'deal', attr: 'a_installed', data_type: 'text', label: 'Installed field' },
  { object_type: 'deal', attr: 'name', data_type: 'text', label: 'Name', sort_order: 10, config: { ui: { role: 'title' } } },
  { object_type: 'deal', attr: 'stage', data_type: 'select', label: 'Stage', sort_order: 20, config: { choices: ['demo', 'won'] } },
  { object_type: 'deal', attr: 'about', data_type: 'text', label: 'About', sort_order: 30 },
  { object_type: 'deal', attr: 'tools', data_type: 'multi_select', label: 'Tools', sort_order: 40, config: { choices: ['Go', 'React'] } },
]
const rows = [
  { record_id: 'deal:1', object_type: 'deal', values: { name: 'Acme rollout', stage: 'demo', about: 'Intelligent routing' }, matched_in: ['about'], created_at: '2020-01-01T00:00:00Z' },
  { record_id: 'deal:2', object_type: 'deal', values: { name: 'Zephyr renewal', stage: 'won' }, created_at: '2020-01-01T00:00:00Z', last_activity_at: '2020-02-01T00:00:00Z' },
]
let profile: unknown = null
const reads = () => post.mock.calls.map(([, body]) => body).filter((body) => body.kind === 'records')

async function view(views = []) {
  const wrapper = mount(RecordsView, { props: { crmId: 'crm-1', object: { type: 'deal', label: 'Deals' }, objects: [], attributes, pipelines: [{ collection_id: 'p', object_type: 'deal', label: 'Sales', stages: ['demo', 'won'] }], views } })
  await flushPromises()
  return wrapper
}
async function type(wrapper: Awaited<ReturnType<typeof view>>, text: string) {
  await wrapper.get('input[type=search]').setValue(text)
  vi.advanceTimersByTime(300)
  await flushPromises()
}
const heads = (wrapper: Awaited<ReturnType<typeof view>>) => wrapper.findAll('thead th').map((head) => head.text()).filter(Boolean)

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  profile = null
  get.mockImplementation(async () => ({ data: { success: true, value: profile } }))
  put.mockReset()
  put.mockResolvedValue({ data: { success: true } })
  post.mockReset()
  post.mockImplementation(async (_path: string, body: { kind: string }) => ({ data: { success: true, data: body.kind === 'records' ? { rows, total: 2, limit: 50, offset: 0 } : body.kind === 'count' ? 9 : [] } }))
})
afterEach(() => vi.useRealTimers())

describe('deal list', () => {
  it('opens on the columns a decision needs, with age and stale in view', async () => {
    const wrapper = await view()
    expect(heads(wrapper)).toEqual(['Name', 'Stage', 'Age', 'Last activity'])
    expect(reads()[0].last_activity).toBe(true)
    const [open, won] = wrapper.findAll('tbody tr')
    expect(open.text()).toContain('None yet')
    expect(open.find('[data-test=stale]').exists()).toBe(true)
    expect(won.find('[data-test=stale]').exists()).toBe(false)
    expect(wrapper.get('[data-test=stale-note]').text()).toContain('30 days')
  })
  it('keeps the columns a person chose and the columns a view declares', async () => {
    profile = { 'crm-1': { deal: { columns: ['name', 'a_installed'] } } }
    const chosen = await view()
    expect(heads(chosen)).toEqual(['Name', 'Installed field'])
    expect(reads()[0].last_activity).toBeUndefined()
    profile = null
    expect(heads(await view([{ view_id: 'v', object_type: 'deal', name: 'Main', layout: 'table', spec: { columns: ['name', '$age'] } }] as never))).toEqual(['Name', 'Age'])
  })
})

describe('deal order', () => {
  it('sorts by last activity when its column is clicked, and remembers it', async () => {
    const wrapper = await view()
    const head = () => wrapper.findAll('thead th')[3]
    expect(head().text()).toBe('Last activity')
    await head().get('button').trigger('click')
    await flushPromises()
    expect(reads().at(-1)).toMatchObject({ sort: { attr: '$last_activity', dir: 'asc' }, last_activity: true })
    expect(head().attributes('aria-sort')).toBe('ascending')
    expect(wrapper.get('[data-test=sort-label]').text()).toBe('Sorted by last activity asc')
    await head().get('button').trigger('click')
    await flushPromises()
    expect(reads().at(-1).sort).toEqual({ attr: '$last_activity', dir: 'desc' })
    expect(JSON.stringify(put.mock.calls.at(-1))).toContain('"sort":{"attr":"$last_activity","dir":"desc"}')
  })
  it('opens in the last activity order a view declares', async () => {
    await view([{ view_id: 'v', object_type: 'deal', name: 'Main', layout: 'table', spec: { columns: ['name', '$last_activity'], sort: { attr: '$last_activity', dir: 'desc' } } }] as never)
    expect(reads()[0].sort).toEqual({ attr: '$last_activity', dir: 'desc' })
  })
})

describe('deal search', () => {
  it('asks for the best match even when the list has a stored sort, then restores it', async () => {
    profile = { 'crm-1': { deal: { sort: { attr: 'stage', dir: 'desc' } } } }
    const wrapper = await view()
    expect(reads().at(-1).sort).toEqual({ attr: 'stage', dir: 'desc' })
    await type(wrapper, 'intel')
    expect(reads().at(-1)).toMatchObject({ search: 'intel' })
    expect(reads().at(-1).sort).toBeUndefined()
    expect(wrapper.get('[data-test=sort-label]').text()).toBe('Sorted by best match')
    await type(wrapper, '')
    expect(reads().at(-1).sort).toEqual({ attr: 'stage', dir: 'desc' })
  })
  it('orders a search by the column the reader clicks, without storing it', async () => {
    const wrapper = await view()
    await type(wrapper, 'intel')
    await wrapper.findAll('thead th button')[1].trigger('click')
    await flushPromises()
    expect(reads().at(-1)).toMatchObject({ search: 'intel', sort: { attr: 'stage', dir: 'asc' } })
    expect(put).not.toHaveBeenCalled()
  })
  it('says where a match was found when the name does not show it', async () => {
    const wrapper = await view()
    expect(wrapper.find('[data-test=match-note]').exists()).toBe(false)
    await type(wrapper, 'intel')
    expect(wrapper.get('[data-test=match-note]').text()).toBe('Found in About: Intelligent routing')
  })
  it('names the option a match was found in', async () => {
    post.mockImplementation(async (_path: string, body: { kind: string }) => ({ data: { success: true, data: body.kind === 'records'
      ? { rows: [{ record_id: 'deal:3', object_type: 'deal', values: { name: 'Larch upgrade', tools: ['Go', 'React'] }, matched_in: ['tools'] }], total: 1, limit: 50, offset: 0 } : body.kind === 'count' ? 9 : [] } }))
    const wrapper = await view()
    await type(wrapper, 'react')
    expect(reads().at(-1)).toMatchObject({ search: 'react', filters: [] })
    expect(wrapper.get('[data-test=match-note]').text()).toBe('Found in Tools: React')
  })
})
