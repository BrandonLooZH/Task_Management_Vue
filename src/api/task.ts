import type { I_Task } from '@/types/task.models'

const BASE = 'http://127.0.0.1:8000/tasks'

async function request<T>(path = '', options?: RequestInit): Promise<T> {
  const res = await fetch(BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  return (res.status === 204 ? undefined : await res.json()) as T
}

export const api = {
  list: () => request<I_Task[]>(),
  add: (title: string) =>
    request<I_Task>('', { method: 'POST', body: JSON.stringify({ title }) }),
  update: (id: string, changes: Partial<Pick<I_Task, 'title' | 'status' | 'projectId' | 'dueDate'>>) =>
    request<I_Task>(`/${id}`, { method: 'PATCH', body: JSON.stringify(changes) }),
  remove: (id: string) => request<void>(`/${id}`, { method: 'DELETE' }),
}