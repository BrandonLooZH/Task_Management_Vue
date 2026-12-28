import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { api } from '@/api/task'
import { useTaskStore } from '../task'

vi.mock('@/api/tasks', () => ({
  api: { list: vi.fn(), add: vi.fn(), update: vi.fn(), remove: vi.fn() },
}))

const task = { id: '1', title: 'Learn Vue', done: false, createdAt: '' }

describe('task store', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    setActivePinia(createPinia())
  })

  it('loads, toggles and removes through the API', async () => {
    vi.mocked(api.list).mockResolvedValue([{ ...task }])
    vi.mocked(api.update).mockResolvedValue({ ...task, done: true })
    const store = useTaskStore()

    await store.load()
    await store.toggle('1')
    expect(store.tasks[0]?.done).toBe(true)

    await store.remove('1')
    expect(store.tasks).toEqual([])
  })

  it('does not send a blank title', async () => {
    await useTaskStore().add('   ')
    expect(api.add).not.toHaveBeenCalled()
  })

  it('shows an error when the server is down', async () => {
    vi.mocked(api.list).mockRejectedValue(new Error('offline'))
    const store = useTaskStore()
    await store.load()
    expect(store.error).not.toBe('')
  })
})