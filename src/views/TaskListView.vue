<script setup lang="ts">
import { computed, ref } from 'vue'
import TaskItem from '@/components/TaskItem.vue'
import { useTaskStore } from '@/stores/task'
// import BaseButton from '@/components/BaseButton.vue'
// import BaseInput from '@/components/BaseInput.vue'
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
  store.tasks.filter((t) => !projectFilter.value || t.projectId === projectFilter.value),
)

const statusName = (task: (typeof store.tasks)[number]) => {
  const statuses = statusesFor(projectStore.projects, task.projectId)
  return statuses[task.status] ?? statuses[statuses.length - 1]
}

const draggingId = ref<string | null>(null)
const draggingTask = computed(() => store.tasks.find((t) => t.id === draggingId.value))

const columns = computed(() => {
  const ids = projectFilter.value
    ? [projectFilter.value]
    : [undefined, ...projectStore.projects.map((p) => p.id)]
  const names = new Set(ids.flatMap((id) => statusesFor(projectStore.projects, id)))

  return [...names].map((name) => ({
    name,
    tasks: visibleTasks.value.filter((t) => statusName(t) === name),
  }))
})

const findProject = (id?: string | null) =>
  projectStore.projects.find((p) => p.id === id)

const drafts = ref<Record<string, string>>({})

const statusIndex = (name: string) =>
  statusesFor(projectStore.projects, projectFilter.value || undefined).indexOf(name)

function addCard(name: string) {
  store.add(drafts.value[name] ?? '', {
    projectId: projectFilter.value || null,
    status: statusIndex(name),
  })
  drafts.value[name] = ''
}

// only allow statuses that the dragged task's project has
function canDrop(name: string) {
  const task = draggingTask.value
  return !!task && statusName(task) !== name &&
    statusesFor(projectStore.projects, task.projectId).includes(name)
}

function dragStart(event: DragEvent, id: string) {
  draggingId.value = id
  event.dataTransfer?.setData('text/plain', id) // Firefox needs this
}

function dragOver(event: DragEvent, name: string) {
  if (canDrop(name)) event.preventDefault() // this permits the drop
}

function drop(name: string) {
  const task = draggingTask.value
  if (task && canDrop(name)) {
    const status = statusesFor(projectStore.projects, task.projectId).indexOf(name)
    store.update(task.id, { status })
  }
  draggingId.value = null
}

function submit() {
  store.add(title.value)
  title.value = ''
}
</script>

<template>
  <div class="page">
    <h1>{{ findProject(projectFilter)?.name ?? 'All tasks' }}</h1>
    <p v-if="store.error" role="alert">{{ store.error }}</p>
    <p v-if="store.loading && !store.tasks.length">Loading tasks…</p>

    <div v-else class="board">
      <section v-for="(column, i) in columns" :key="column.name" class="column"
        :class="{ target: canDrop(column.name) }" :style="{ '--hue': (270 + i * 80) % 360 }"
        @dragover="dragOver($event, column.name)" @drop.prevent="drop(column.name)">
        <header>
          <h2>{{ column.name }}</h2>
          <span>{{ column.tasks.length }}</span>
        </header>

        <ul v-if="column.tasks.length">
          <TaskItem v-for="task in column.tasks" :key="task.id" :task="task"
            :project-name="findProject(task.projectId)?.name"
            :statuses="statusesFor(projectStore.projects, task.projectId)" draggable="true"
            @dragstart="dragStart($event, task.id)" @dragend="draggingId = null" @remove="store.remove(task.id)"
            @edit="editingId = task.id" />
        </ul>

        <form v-if="statusIndex(column.name) >= 0" @submit.prevent="addCard(column.name)">
          <input v-model="drafts[column.name]" placeholder="+ Add a card"
            :aria-label="`Add a card to ${column.name}`" />
        </form>
      </section>
    </div>

    <TaskEditModal v-if="editingTask" :task="editingTask" @close="editingId = null" />
  </div>
</template>

<style scoped>
/* break out of the centered container */
.page {
  width: 100vw;
  margin-left: calc(50% - 50vw);
  padding: 0 1rem;
  box-sizing: border-box;
}

.board {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  overflow-x: auto;
  padding-bottom: 1rem;
}

.column {
  flex: 0 0 17rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: calc(100vh - 12rem);
  padding: 0.75rem;
  border-radius: 12px;
  background: hsl(var(--hue) 40% 20%);
  color: #fff;
}

header {
  display: flex;
  justify-content: space-between;
}

h2 {
  margin: 0;
  font-size: 1rem;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
  overflow-y: auto;
}

ul :deep(li) {
  margin-bottom: 0.5rem;
  padding: 0.75rem;
  border-radius: 8px;
  background: #242528;
}

input {
  width: 100%;
  box-sizing: border-box;
  padding: 0.5rem;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: inherit;
}

input::placeholder {
  color: #fffb;
}

.target {
  outline: 2px dashed #fff8;
}

ul :deep(li) {
  cursor: grab;
}
</style>
