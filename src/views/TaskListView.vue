<script setup lang="ts">
import { computed, ref } from 'vue'
import TaskItem from '@/components/TaskItem.vue'
import { useTaskStore } from '@/stores/task'
import BaseButton from '@/components/BaseButton.vue'
import BaseInput from '@/components/BaseInput.vue'
import TaskEditModal from '@/components/TaskEditModal.vue'
import { useProjectStore } from '@/stores/project'
import { statusesFor } from '@/utils/status'
import { useRoute, useRouter } from 'vue-router'

const store = useTaskStore()
store.load()

const title = ref('')
const filters = ['all', 'active', 'done'] as const
const filter = ref<(typeof filters)[number]>('all')
const editingId = ref<string | null>(null)
const editingTask = computed(() => store.tasks.find((t) => t.id === editingId.value))

const projectStore = useProjectStore()
projectStore.load()

const route = useRoute()
const router = useRouter()

const projectFilter = computed({
  get: () => (typeof route.query.project === 'string' ? route.query.project : ''),
  set: (id: string) => router.replace({ query: id ? { project: id } : {} }),
})

const visibleTasks = computed(() =>
  store.tasks.filter((task) => {
    const done = task.status === statusesFor(projectStore.projects, task.projectId).length - 1
    return (filter.value === 'all' || done === (filter.value === 'done')) &&
      (!projectFilter.value || task.projectId === projectFilter.value)
  }),
)

function submit() {
  console.log('submit', JSON.stringify(title.value))
  store.add(title.value)
  title.value = ''
}
</script>

<style scoped>
.add,
.filters {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.add .input {
  flex: 1;
}

.filters .btn {
  text-transform: capitalize;
}

.filters .btn[aria-pressed='true'] {
  border-color: var(--accent);
  color: var(--accent);
}

ul {
  list-style: none;
  padding: 0;
}
</style>

<template>
  <h1>Tasks</h1>
  <p v-if="store.error" role="alert">{{ store.error }}</p>
  <form class="add" @submit.prevent="submit">
    <BaseInput v-model="title" placeholder="New task" />
    <BaseButton>Add</BaseButton>
  </form>
  <div class="filters">
    <BaseButton v-for="option in filters" :key="option" :aria-pressed="filter === option" @click="filter = option">
      {{ option }}
    </BaseButton>
    <select v-model="projectFilter">
      <option value="">All projects</option>
      <option v-for="p in projectStore.projects" :key="p.id" :value="p.id">
        {{ p.name }}
      </option>
    </select>
  </div>
  <p v-if="store.loading && !store.tasks.length">Loading tasks…</p>
  <p v-else-if="!visibleTasks.length && !store.error">No tasks to show.</p>
  <ul v-else>
    <TaskItem v-for="task in visibleTasks" :key="task.id" :task="task"
      :project-name="projectStore.projects.find((p) => p.id === task.projectId)?.name"
      :statuses="statusesFor(projectStore.projects, task.projectId)" @status="store.update(task.id, { status: $event })"
      @remove="store.remove(task.id)" @edit="editingId = task.id" />
  </ul>
  <TaskEditModal v-if="editingTask" :task="editingTask" @close="editingId = null" />
</template>
