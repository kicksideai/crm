// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import CrmSurface from './CrmSurface.vue'
import type { CrmBootstrap, CrmRecord } from '../crm-types'

const deal: CrmRecord = { record_id: 'deal:1', object_type: 'deal', values: { name: 'Crate order' } }
const lanes = { discovery: [deal.record_id], proposal: [] as string[] }

const api = vi.hoisted(() => ({ bootstrap: vi.fn(), applyCommands: vi.fn() }))
const topics = vi.hoisted(() => new Map<string, (message: unknown) => void>())

vi.mock('@iconify/vue', () => ({ Icon: { template: '<span />' } }))
vi.mock('@wippy-fe/proxy', () => ({
  host: { toast: vi.fn() },
  api: { get: vi.fn(), post: vi.fn() },
  on: vi.fn((topic: string, handler: (message: unknown) => void) => { topics.set(topic, handler); return () => topics.delete(topic) }),
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => ref({ route: 'deal', componentId: '' }),
  useEvents: () => vi.fn(),
}))
vi.mock('../crm-api', () => ({
  bootstrap: api.bootstrap,
  applyCommands: api.applyCommands,
  isNotProvisioned: (value: { provisioned?: boolean }) => value.provisioned === false,
  CrmWorkspaceChoice: class extends Error {},
  readModelCurrent: vi.fn(async () => ({ covered: true })),
  countRecords: vi.fn(async () => 1),
  mergeReviews: vi.fn(async () => ({ rows: [], total: 0, limit: 50, offset: 0 })),
  listRecords: vi.fn(async () => ({ rows: [deal], total: 1, limit: 50, offset: 0 })),
  getTimeline: vi.fn(async () => []),
  readListViews: vi.fn(async () => ({})),
  writeListViews: vi.fn(async () => undefined),
  recordsByIds: vi.fn(async (_: string, ids: string[]) => (ids.includes(deal.record_id) ? [deal] : [])),
  getBoard: vi.fn(async () => ({
    discovery: { records: lanes.discovery.map((record_id, index) => ({ record_id, position: index + 1 })), total: lanes.discovery.length },
    proposal: { records: lanes.proposal.map((record_id, index) => ({ record_id, position: index + 1 })), total: lanes.proposal.length },
  })),
}))

const boot: CrmBootstrap = {
  success: true,
  crm_id: 'crm-1',
  workspace_label: 'Sales',
  can_write: true,
  objects: [{ type: 'deal', label: 'Deals' }],
  attributes: [{ object_type: 'deal', attr: 'name', label: 'Name', data_type: 'text', config: { ui: { role: 'title' } } }],
  pipelines: [{ collection_id: 'sales', object_type: 'deal', label: 'Sales', stages: [{ stage_id: 'discovery', label: 'Discovery' }, { stage_id: 'proposal', label: 'Proposal' }] }],
  views: [],
}

describe('CRM surface board', () => {
  it('keeps the board on screen after a record moves to another stage', async () => {
    api.bootstrap.mockResolvedValue(boot)
    api.applyCommands.mockImplementation(async () => { lanes.discovery = []; lanes.proposal = [deal.record_id] })
    const surface = mount(CrmSurface)
    await flushPromises()
    await surface.get('button[aria-label="Board view"]').trigger('click')
    await flushPromises()
    const column = (label: string) => surface.findAll('.crm-board-column').find((section) => section.get('header span').text() === label)!
    expect(column('Discovery').text()).toContain('Crate order')

    const transfer = new DataTransfer()
    transfer.setData('text/plain', deal.record_id)
    await column('Proposal').trigger('drop', { dataTransfer: transfer })
    await flushPromises()

    expect(api.applyCommands).toHaveBeenCalledOnce()
    expect(surface.get('button[aria-label="Board view"]').attributes('aria-pressed')).toBe('true')
    expect(column('Proposal').text()).toContain('Crate order')
    expect(column('Discovery').text()).not.toContain('Crate order')
  })

  it('leaves a CRM that is deleted while it is on screen', async () => {
    api.bootstrap.mockReset().mockResolvedValueOnce(boot).mockResolvedValueOnce({ provisioned: false, can_create: true })
    const surface = mount(CrmSurface)
    await flushPromises()
    expect(surface.text()).toContain('Crate order')

    topics.get('component.crm-1')!({ topic: 'component.crm-1', data: { event: 'component.deleted', component_id: 'crm-1' } })
    await flushPromises()

    expect(api.bootstrap).toHaveBeenLastCalledWith('')
    expect(surface.text()).not.toContain('Crate order')
    expect(surface.text()).not.toContain('Sales')
    expect(surface.text()).toContain('Create your CRM')
  })
})

describe('CRM surface without a workspace', () => {
  it('shows a person who cannot create one the shared empty state', async () => {
    api.bootstrap.mockResolvedValue({ success: true, provisioned: false, can_create: false })
    const surface = mount(CrmSurface)
    await flushPromises()
    const empty = surface.get('.kx-empty')
    expect(empty.find('.kx-empty-ico').exists()).toBe(true)
    expect(empty.get('.kx-empty-title').text()).toBe('No CRM workspace is available')
    expect(empty.get('.kx-empty-sub').text()).toBe('An administrator can create a CRM workspace and share it with you.')
    expect(surface.find('.crm-chooser-card').exists()).toBe(false)
  })
})

