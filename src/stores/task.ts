import { ref } from "vue";
import { defineStore } from "pinia";
import type { I_Task } from "@/types/task.models";

export const useTaskStore = defineStore("tasks", () => {
  const tasks = ref<I_Task[]>([]);

  function add(title: string) {
    const clean = title.trim();
    if (!clean) return;
    tasks.value.push({
      id: crypto.randomUUID(),
      title: clean,
      done: false,
      createdAt: new Date().toISOString(),
    });
  }
  function update(id: string, changes: Partial<Pick<I_Task, "title" | "done">>) {
    const task = tasks.value.find((t) => t.id === id);
    if (task) Object.assign(task, changes);
  }
  function toggle(id: string) {
    const task = tasks.value.find((t) => t.id === id);
    if (task) task.done = !task.done;
  }
  function remove(id: string) {
    tasks.value = tasks.value.filter((t) => t.id !== id);
  }

  return { tasks, add, update, toggle, remove };
});
