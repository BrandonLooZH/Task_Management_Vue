import { ref } from "vue";
import { defineStore } from "pinia";
import { api } from "@/api/task";
import type { I_Task } from "@/types/task.models";

export const useTaskStore = defineStore("tasks", () => {
  const tasks = ref<I_Task[]>([]);
  const error = ref("");
  const loading = ref(false);

  async function run(action: () => Promise<void>) {
    error.value = "";
    try {
      await action();
    } catch {
      error.value = "Something went wrong. Check the server and try again.";
    }
  }

  const load = async () => {
    loading.value = true;
    await run(async () => {
      tasks.value = await api.list();
    });
    loading.value = false;
  };

  const add = (title: string) =>
    run(async () => {
      if (title.trim()) tasks.value.push(await api.add(title.trim()));
    });

  const update = (
    id: string,
    changes: Partial<
      Pick<I_Task, "title" | "status" | "projectId" | "dueDate">
    >,
  ) =>
    run(async () => {
      const saved = await api.update(id, changes);
      tasks.value = tasks.value.map((t) => (t.id === id ? saved : t));
    });

  const remove = (id: string) =>
    run(async () => {
      await api.remove(id);
      tasks.value = tasks.value.filter((t) => t.id !== id);
    });

  return { tasks, error, loading, load, add, update, remove };
});
