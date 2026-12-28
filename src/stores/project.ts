import { ref } from 'vue'
import { defineStore } from 'pinia'
import { projectApi, type I_Project, type ProjectData } from '@/api/project'

export const useProjectStore = defineStore('projects', () => {
  const projects = ref<I_Project[]>([])
  const error = ref('')

  // every change reloads the list; returns false if it failed
  async function run(action?: () => Promise<unknown>) {
    error.value = ''
    try {
      await action?.()
      projects.value = await projectApi.list()
      return true
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Request failed.'
      return false
    }
  }

  return {
    projects,
    error,
    load: () => run(),
    save: (data: ProjectData, id?: string) =>
      run(() => (id ? projectApi.update(id, data) : projectApi.add(data))),
    remove: (id: string) => run(() => projectApi.remove(id)),
  }
})