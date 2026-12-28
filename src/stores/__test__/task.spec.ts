import { beforeEach, describe, expect, it } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { useTaskStore } from "../task";
import { nextTick } from "vue";

describe("task store", () => {
  beforeEach(() => {
    localStorage.clear();
    setActivePinia(createPinia());
  });

  it("adds a task with a trimmed title", () => {
    const store = useTaskStore();
    store.add("  Learn Vue  ");
    expect(store.tasks[0]).toMatchObject({ title: "Learn Vue", done: false });
  });

  it("rejects a blank title", () => {
    const store = useTaskStore();
    store.add("   ");
    expect(store.tasks).toHaveLength(0);
  });

  it("toggles, updates and removes a task", () => {
    const store = useTaskStore();
    store.add("Learn Vue");
    const id = store.tasks[0]!.id;

    store.toggle(id);
    expect(store.tasks[0]!.done).toBe(true);

    store.update(id, { title: "Learn Pinia" });
    expect(store.tasks[0]!.title).toBe("Learn Pinia");

    store.remove(id);
    expect(store.tasks).toHaveLength(0);
  });

  it("keeps tasks after a reload", async () => {
    useTaskStore().add("Learn Vue");
    await nextTick();

    setActivePinia(createPinia()); // like refreshing the page
    expect(useTaskStore().tasks[0]?.title).toBe("Learn Vue");
  });

  it("starts empty when saved data is broken", () => {
    localStorage.setItem("tasks", "{oops");
    expect(useTaskStore().tasks).toEqual([]);
  });
});
