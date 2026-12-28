export interface I_Task {
  id: string
  title: string
  done: boolean
  createdAt: string
  dueDate?: string | null
  projectId?: string | null
}