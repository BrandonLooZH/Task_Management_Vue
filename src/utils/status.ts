import { type I_Project } from "@/api/project"

export const DEFAULT_STATUSES = ['To do', 'In progress', 'Done']

export const statusesFor = (projects: I_Project[], id?: string | null) =>
  projects.find((p) => p.id === id)?.statuses ?? DEFAULT_STATUSES