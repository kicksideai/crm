// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import RecordActivity from './RecordActivity.vue'
import type { CrmActivity } from '../crm-types'

const get = vi.fn()

vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: (url: string) => get(url) },
  host: { navigate: vi.fn() },
}))

const meetingActivity = {
  activity_id: 'act-1',
  activity_type: 'meeting',
  record_id: 'deal:1',
  occurred_at: '2026-04-01T10:00:00Z',
  payload: { title: 'Discovery call' },
  source: 'zoom',
  external_id: 'zoom:ext-42',
} as unknown as CrmActivity

beforeEach(() => {
  get.mockReset()
})

describe('RecordActivity meeting link resolution', () => {
  it('degrades silently to non-clickable rows without linkError when /api/v1/meetings rejects with 404', async () => {
    get.mockRejectedValueOnce({ response: { status: 404, data: { error: 'not found' } } })

    const wrapper = mount(RecordActivity, { props: { activities: [meetingActivity], recordId: 'deal:1' } })
    await flushPromises()

    expect(get).toHaveBeenCalledWith('/api/v1/meetings?limit=1&external_ids=ext-42')
    expect(wrapper.find('[data-test="link-error"]').exists()).toBe(false)
    expect(wrapper.find('a.crm-timeline-row').exists()).toBe(false)
    expect(wrapper.get('div.crm-timeline-row').text()).toContain('Discovery call')
    wrapper.unmount()
  })

  it('degrades silently when /api/v1/meetings rejects with direct status 404 or returns { success: false, status: 404 }', async () => {
    get.mockRejectedValueOnce({ status: 404 })
    const directWrapper = mount(RecordActivity, { props: { activities: [meetingActivity], recordId: 'deal:1' } })
    await flushPromises()
    expect(directWrapper.find('[data-test="link-error"]').exists()).toBe(false)
    expect(directWrapper.find('a.crm-timeline-row').exists()).toBe(false)
    directWrapper.unmount()

    get.mockResolvedValueOnce({ status: 200, data: { success: false, status: 404, error: 'not installed' } })
    const envelopeWrapper = mount(RecordActivity, { props: { activities: [meetingActivity], recordId: 'deal:1' } })
    await flushPromises()
    expect(envelopeWrapper.find('[data-test="link-error"]').exists()).toBe(false)
    expect(envelopeWrapper.find('a.crm-timeline-row').exists()).toBe(false)
    envelopeWrapper.unmount()
  })

  it('surfaces linkError when /api/v1/meetings rejects with HTTP 500', async () => {
    get.mockRejectedValueOnce(Object.assign(new Error('Meetings service failed'), { response: { status: 500 } }))

    const wrapper = mount(RecordActivity, { props: { activities: [meetingActivity], recordId: 'deal:1' } })
    await flushPromises()

    const banner = wrapper.get('[data-test="link-error"]')
    expect(banner.text()).toContain('Meetings service failed')
    expect(wrapper.find('a.crm-timeline-row').exists()).toBe(false)
    expect(wrapper.get('div.crm-timeline-row').text()).toContain('Discovery call')
    wrapper.unmount()
  })
})
