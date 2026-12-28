import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useTaskStore } from '../task'

describe('task store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('adds a task with a trimmed title', () => {
    const store = useTaskStore()
    store.add('  Learn Vue  ')
    expect(store.tasks[0]).toMatchObject({ title: 'Learn Vue', done: false })
  })

  it('rejects a blank title', () => {
    const store = useTaskStore()
    store.add('   ')
    expect(store.tasks).toHaveLength(0)
  })

  it('toggles, updates and removes a task', () => {
    const store = useTaskStore()
    store.add('Learn Vue')
    const id = store.tasks[0]!.id

    store.toggle(id)
    expect(store.tasks[0]!.done).toBe(true)

    store.update(id, { title: 'Learn Pinia' })
    expect(store.tasks[0]!.title).toBe('Learn Pinia')

    store.remove(id)
    expect(store.tasks).toHaveLength(0)
  })
})