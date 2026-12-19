// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest'
import { activityBody, activityDetails, activityFacts, activityKinds, activityLinks, bodyExcerpt, lastTouchedAt } from './crm-activity'
import type { CrmActivity } from './crm-types'

const row = (more: Partial<CrmActivity>): CrmActivity => ({ activity_id: 'a', activity_type: 'call', occurred_at: '2026-01-01T00:00:00Z', ...more })

describe('activity context', () => {
  it('reads the body a producer wrote, as words', () => {
    expect(activityBody(row({ payload: { body_text: 'Talked scope' } }))).toBe('Talked scope')
    expect(activityBody(row({ payload: { body: '<p>Hi <b>Ada</b></p><style>x{}</style><script>boom()</script><p>Second</p>' } }))).toBe('Hi Ada\nSecond')
    expect(activityBody(row({ payload: { body: 'x < y and y > z' } }))).toBe('x < y and y > z')
    expect(activityBody(row({}))).toBe('')
  })
  it('shows the first lines and says when there is more', () => {
    expect(bodyExcerpt('Short')).toEqual({ text: 'Short', more: false })
    const long = bodyExcerpt('word '.repeat(100))
    expect(long.more).toBe(true)
    expect(long.text.length).toBeLessThanOrEqual(221)
  })
  it('links only to web addresses', () => {
    expect(activityLinks(row({ source: 'hubspot', recording_url: 'https://rec.test/1', payload: { source_url: 'https://source.test/1' } })).map((link) => [link.label, link.href])).toEqual([['Play recording', 'https://rec.test/1'], ['Open in Hubspot', 'https://source.test/1']])
    expect(activityLinks(row({ recording_url: 'javascript:alert(1)', payload: { source_url: 'data:text/html,x' } }))).toEqual([])
  })
  it('does not repeat the body or show an upstream key in the details', () => {
    const lines = activityDetails(row({ payload: { body_text: 'Said', source_url: 'https://s.test', call_disposition: 'f240bbac-87c9-4f6e-bf70-924b57d47db7', call_status: 'COMPLETED' } }))
    expect(lines.map((line) => line.label)).toEqual(['Call Status'])
  })
  it('counts the kinds and names what is still to come', () => {
    const later = row({ activity_id: 'b', activity_type: 'meeting', occurred_at: '2999-01-01T00:00:00Z' })
    expect(activityKinds([row({}), row({ activity_id: 'c' }), later]).map((kind) => [kind.label, kind.count])).toEqual([['Call', 2], ['Meeting', 1]])
    expect(activityFacts(later).map((fact) => fact.label)).toContain('Upcoming')
    expect(lastTouchedAt([later, row({})])).toBe('2026-01-01T00:00:00Z')
  })
})
