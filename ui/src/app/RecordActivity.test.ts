// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import RecordActivity from './RecordActivity.vue'
import type { CrmActivity } from '../crm-types'

const { get } = vi.hoisted(() => ({ get: vi.fn() }))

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

const activities: CrmActivity[] = [
  { activity_id: 'm', activity_type: 'meeting', source: 'calls', external_id: 'calls:9', occurred_at: '2026-01-03T10:00:00Z', payload: { title: 'Scope review', attendee_emails: ['ada.north@acme.test'] } },
  { activity_id: 'c', activity_type: 'call', direction: 'out', duration_sec: 900, occurred_at: '2026-01-02T10:00:00Z', recording_url: 'https://rec.test/c', payload: { title: 'Intro call', body_text: 'Budget agreed. '.repeat(40) } },
  { activity_id: 'e', activity_type: 'email', direction: 'in', occurred_at: '2026-01-01T10:00:00Z', payload: { title: 'Re: pricing' } },
]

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

describe('opportunity activity', () => {
  it('links a meeting and a call, and opens the whole text', async () => {
    get.mockResolvedValue({ data: { success: true, items: [{ meeting_id: 'mtg-1', refs: [{ external_id: '9' }] }] } })
    const view = mount(RecordActivity, { props: { activities } })
    await flushPromises()
    expect(view.get('.crm-card-head p').text()).toBe('1 call, 1 email, 1 meeting')
    const [meeting, call] = view.findAll('li')
    expect(meeting.get('[data-test=activity-links] a').attributes('href')).toBe('/meetings/mtg-1')
    expect(meeting.get('[data-test=activity-people]').text()).toContain('Ada North')
    expect(call.get('[data-test=activity-links] a').attributes('href')).toBe('https://rec.test/c')
    expect(call.text()).toContain('Outbound')
    expect(call.text()).toContain('15 min')
    const body = call.get('[data-test=activity-body]')
    expect(body.text()).toContain('…')
    await body.get('button').trigger('click')
    expect(body.get('button').attributes('aria-expanded')).toBe('true')
    expect(body.get('p').text().length).toBeGreaterThan(500)
    view.unmount()
  })

  it('shows one kind at a time', async () => {
    get.mockResolvedValue({ data: { success: true, items: [] } })
    const view = mount(RecordActivity, { props: { activities } })
    await view.findAll('.crm-kind').find((button) => button.text().startsWith('Call'))!.trigger('click')
    expect(view.findAll('li')).toHaveLength(1)
    expect(view.get('li').text()).toContain('Intro call')
    await view.findAll('.crm-kind')[0].trigger('click')
    expect(view.findAll('li')).toHaveLength(3)
    view.unmount()
  })

  it('filters untyped and whitespace-typed activities under the Activity kind', async () => {
    get.mockResolvedValue({ data: { success: true, items: [] } })
    const mixed: CrmActivity[] = [
      { activity_id: 'c1', activity_type: 'call', occurred_at: '2026-01-03T10:00:00Z', payload: { title: 'Intro call' } },
      { activity_id: 'u1', activity_type: '', occurred_at: '2026-01-02T10:00:00Z', payload: { title: 'Blank kind note' } },
      { activity_id: 'u2', activity_type: '   ', occurred_at: '2026-01-01T10:00:00Z', payload: { title: 'Whitespace kind note' } },
    ]
    const view = mount(RecordActivity, { props: { activities: mixed } })
    const activityButton = view.findAll('.crm-kind').find((button) => button.text().startsWith('Activity'))!
    expect(activityButton.text()).toContain('2')
    await activityButton.trigger('click')
    expect(view.findAll('li')).toHaveLength(2)
    expect(view.text()).toContain('Blank kind note')
    expect(view.text()).toContain('Whitespace kind note')
    expect(view.text()).not.toContain('Intro call')
    view.unmount()
  })
})
