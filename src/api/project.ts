const BASE = "http://127.0.0.1:8000/projects";

export interface I_Project {
  id: string;
  name: string;
  description: string | null;
  dueDate: string | null;
  statuses: string[];
}
export type ProjectData = Omit<I_Project, "id" | "createdAt">;

async function request<T>(
  path = "",
  method = "GET",
  body?: ProjectData,
): Promise<T> {
  const res = await fetch(BASE + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(
      res.status === 409 ? "That name is already used." : "Request failed.",
    );
  }
  return (res.status === 204 ? undefined : await res.json()) as T;
}

export const projectApi = {
  list: () => request<I_Project[]>(),
  add: (data: ProjectData) => request<I_Project>("", "POST", data),
  update: (id: string, data: ProjectData) =>
    request<I_Project>(`/${id}`, "PUT", data),
  remove: (id: string) => request<void>(`/${id}`, "DELETE"),
};
