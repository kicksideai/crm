// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import RecordActivity from './RecordActivity.vue'
import type { CrmActivity } from '../crm-types'

const { get } = vi.hoisted(() => ({ get: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get }, host: { navigate: vi.fn() } }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<i />' } }))

const activities: CrmActivity[] = [
  { activity_id: 'm', activity_type: 'meeting', source: 'calls', external_id: 'calls:9', occurred_at: '2026-01-03T10:00:00Z', payload: { title: 'Scope review', attendee_emails: ['ada.north@acme.test'] } },
  { activity_id: 'c', activity_type: 'call', direction: 'out', duration_sec: 900, occurred_at: '2026-01-02T10:00:00Z', recording_url: 'https://rec.test/c', payload: { title: 'Intro call', body_text: 'Budget agreed. '.repeat(40) } },
  { activity_id: 'e', activity_type: 'email', direction: 'in', occurred_at: '2026-01-01T10:00:00Z', payload: { title: 'Re: pricing' } },
]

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
  })
  it('shows one kind at a time', async () => {
    get.mockResolvedValue({ data: { success: true, items: [] } })
    const view = mount(RecordActivity, { props: { activities } })
    await view.findAll('.crm-kind').find((button) => button.text().startsWith('Call'))!.trigger('click')
    expect(view.findAll('li')).toHaveLength(1)
    expect(view.get('li').text()).toContain('Intro call')
    await view.findAll('.crm-kind')[0].trigger('click')
    expect(view.findAll('li')).toHaveLength(3)
  })
})
