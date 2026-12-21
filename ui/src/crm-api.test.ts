// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'

const proxy = vi.hoisted(() => ({ post: vi.fn(), delete: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({ api: { post: proxy.post, delete: proxy.delete, get: vi.fn() } }))

import { applyCommands, deleteCrm, readModelCurrent } from './crm-api'

describe('CRM API requests', () => {
  it('asks the read model to cover every committed event before a refetch', async () => {
    proxy.post.mockResolvedValue({ data: { success: true, data: { covered: true, last_seq: 4 } } })
    await readModelCurrent('crm 1')
    expect(proxy.post).toHaveBeenCalledWith('/api/v1/workspace/crm/crm%201/query', { kind: 'current' })
  })

  it('deletes a CRM through its own endpoint', async () => {
    proxy.delete.mockResolvedValue({ data: { success: true } })
    await deleteCrm('crm-1')
    expect(proxy.delete).toHaveBeenCalledWith('/api/v1/workspace/crm/crm-1')
  })

  it('reports why a CRM could not be deleted', async () => {
    proxy.delete.mockRejectedValue({ response: { data: { error: 'CRM schema administration access denied' } } })
    await expect(deleteCrm('crm-1')).rejects.toThrow('CRM schema administration access denied')
  })

  it('reports the reason the server gives when it refuses a write', async () => {
    proxy.post.mockRejectedValue(Object.assign(new Error('Request failed with status code 400'), {
      response: { status: 400, data: { success: false, error: 'amount: must be at most 100' } },
    }))
    await expect(applyCommands('crm-1', [])).rejects.toThrow('amount: must be at most 100')
  })
})
