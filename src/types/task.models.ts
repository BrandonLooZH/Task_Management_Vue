export interface I_Task {
  id: string;
  title: string;
  status: number;
  createdAt: string;
  dueDate?: string | null;
  projectId?: string | null;
}
export type TaskChanges = Partial<Pick<I_Task, 'title' | 'status' | 'projectId' | 'dueDate'>>