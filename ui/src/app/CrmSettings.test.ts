// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import CrmSettings from './CrmSettings.vue'
import SettingsFieldDialog from './SettingsFieldDialog.vue'
import SettingsObjectDialog from './SettingsObjectDialog.vue'
import type { CrmSchemaDeclaration } from '../crm-types'

const api = vi.hoisted(() => ({ applySchema: vi.fn() }))

vi.mock('@iconify/vue', () => ({ Icon: { template: '<span />' } }))
vi.mock('primevue/dialog', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('@wippy-fe/proxy', () => ({ host: { toast: vi.fn(), confirm: vi.fn() } }))
vi.mock('../crm-api', () => ({
  applySchema: api.applySchema,
  getSchema: vi.fn(async () => ({ revision: '7', declaration, attachmentProviders: [] })),
  readSettings: vi.fn(async () => ({})),
  bootstrap: vi.fn(async () => ({ workspace_label: 'Test' })),
  exportConfig: vi.fn(),
  importConfig: vi.fn(),
  writeSetting: vi.fn(),
}))

const declaration: CrmSchemaDeclaration = {
  objects: [{ type: 'person', label: 'People' }],
  attributes: [{ id: 'person_file_url', object_type: 'person', attr: 'file_url', data_type: 'url', label: 'Attached file URL', sort_order: 20,
    config: { attachment: { provider: 'hubspot' }, indexed: true } }],
  pipelines: [],
  views: [],
}

describe('CRM settings field edit', () => {
  it('keeps the stable id of an edited field', async () => {
    api.applySchema.mockResolvedValue({ revision: '8', declaration, attachmentProviders: [] })
    const settings = mount(CrmSettings, { props: { crmId: 'crm-1' } })
    await flushPromises()
    await settings.get('button[aria-label="Edit field"]').trigger('click')
    const dialog = settings.getComponent(SettingsFieldDialog)
    await dialog.get('input').setValue('Attached file')
    await dialog.get('button.primary').trigger('click')
    await flushPromises()
    expect(api.applySchema).toHaveBeenCalledOnce()
    const sent = api.applySchema.mock.calls[0]?.[2] as CrmSchemaDeclaration
    expect(sent.attributes).toEqual([{ ...declaration.attributes[0], label: 'Attached file', system: false }])
  })

  it('sends a new field without an id', async () => {
    api.applySchema.mockClear().mockResolvedValue({ revision: '8', declaration, attachmentProviders: [] })
    const settings = mount(CrmSettings, { props: { crmId: 'crm-1' } })
    await flushPromises()
    await settings.findAll('button').find((button) => button.text().includes('New field'))!.trigger('click')
    const dialog = settings.getComponent(SettingsFieldDialog)
    await dialog.get('input').setValue('Notes')
    await dialog.get('button.primary').trigger('click')
    await flushPromises()
    const sent = api.applySchema.mock.calls[0]?.[2] as CrmSchemaDeclaration
    const added = sent.attributes.find((item) => item.attr === 'notes')
    expect(added).toMatchObject({ object_type: 'person', attr: 'notes', label: 'Notes' })
    expect(added).not.toHaveProperty('id')
  })
})

describe('CRM settings new object', () => {
  it('submits the complete declaration with the revision it was read at', async () => {
    api.applySchema.mockReset().mockImplementation(async (_crmId: string, _revision: string, next: CrmSchemaDeclaration) =>
      ({ revision: '8', declaration: next, attachmentProviders: [] }))
    const settings = mount(CrmSettings, { props: { crmId: 'crm-1' } })
    await flushPromises()
    await settings.findAll('button').find((button) => button.text().includes('New object'))!.trigger('click')
    settings.getComponent(SettingsObjectDialog).vm.$emit('save', { label: 'Tickets', type: 'ticket', icon: 'tabler:ticket', titleLabel: 'Subject' })
    await flushPromises()
    expect(api.applySchema).toHaveBeenCalledOnce()
    expect(api.applySchema).toHaveBeenCalledWith('crm-1', '7', expect.objectContaining({
      objects: [declaration.objects[0], expect.objectContaining({ type: 'ticket', label: 'Tickets' })],
      attributes: [declaration.attributes[0], expect.objectContaining({ object_type: 'ticket', attr: 'subject',
        config: expect.objectContaining({ ui: expect.objectContaining({ role: 'title' }) }) })],
      pipelines: declaration.pipelines,
      views: declaration.views,
    }))
  })
})
