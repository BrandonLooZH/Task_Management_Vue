export interface I_Task {
  id: string;
  title: string;
  status: number;
  createdAt: string;
  dueDate?: string | null;
  projectId?: string | null;
}
export type TaskChanges = Partial<
  Pick<I_Task, "title" | "status" | "projectId" | "dueDate">
>;

const BASE = "http://127.0.0.1:8000/tasks";

async function request<T>(path = "", options?: RequestInit): Promise<T> {
  const res = await fetch(BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return (res.status === 204 ? undefined : await res.json()) as T;
}

export const api = {
  list: () => request<I_Task[]>(),
  add: (title: string, changes?: TaskChanges) =>
    request<I_Task>("", {
      method: "POST",
      body: JSON.stringify({ ...changes, title }),
    }),
  update: (id: string, changes: TaskChanges) =>
    request<I_Task>(`/${id}`, {
      method: "PATCH",
      body: JSON.stringify(changes),
    }),
  remove: (id: string) => request<void>(`/${id}`, { method: "DELETE" }),
};
