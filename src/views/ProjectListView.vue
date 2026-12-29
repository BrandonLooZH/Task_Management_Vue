<script setup lang="ts">
import { nextTick, ref } from 'vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseModal from '@/components/BaseModal.vue'
import { type I_Project } from '@/api/project'
import { useProjectStore } from '@/stores/project'
import { DEFAULT_STATUSES } from '@/utils/status'

const store = useProjectStore()
store.load()

const open = ref(false)
const editingId = ref<string>()
const name = ref('')
const description = ref('')
const dueDate = ref('')
const deleting = ref<I_Project>()
const statuses = ref<{ key: number; text: string }[]>([])
const statusList = ref<HTMLElement>()
let nextKey = 0
const row = (text = '') => ({ key: nextKey++, text })

async function addStatus() {
  statuses.value.push(row())
  await nextTick() // wait for the new field to appear
  statusList.value?.querySelector<HTMLInputElement>('li:last-child input')?.focus()
}

function edit(project?: I_Project) {
  store.error = ''
  editingId.value = project?.id
  name.value = project?.name ?? ''
  description.value = project?.description ?? ''
  dueDate.value = project?.dueDate ?? ''
  open.value = true
  statuses.value = (project?.statuses ?? DEFAULT_STATUSES).map((s) => row(s))
}

async function save() {
  if (!name.value.trim()) return
  const data = {
    name: name.value,
    description: description.value || null,
    dueDate: dueDate.value || null,
    statuses: statuses.value.map((s) => s.text.trim()).filter(Boolean),
  }
  if (await store.save(data, editingId.value)) open.value = false
}

function remove() {
  if (!deleting.value) return
  store.remove(deleting.value.id)
  deleting.value = undefined
}
</script>

<template>
  <header class="top">
    <h1>Projects</h1>
    <BaseButton @click="edit()">New project</BaseButton>
  </header>

  <p v-if="store.error && !open" role="alert">{{ store.error }}</p>
  <p v-if="!store.projects.length">No projects yet.</p>

  <ul class="grid">
    <li v-for="project in store.projects" :key="project.id" class="card">
      <div class="info">
        <RouterLink class="name" :to="{ path: '/task', query: { project: project.id } }">
          {{ project.name }}
        </RouterLink>
        <small v-if="project.dueDate">Due {{ project.dueDate }}</small>
        <br />
        <br />
        <div class="actions">
          <BaseButton @click="edit(project)">Edit</BaseButton>
          <BaseButton class="danger" @click="deleting = project">Delete</BaseButton>
        </div>
      </div>
      <br />
      <p class="description">{{ project.description || 'No description' }}</p>
    </li>
  </ul>

  <BaseModal v-if="open" @close="open = false">
    <form class="form" @submit.prevent="save">
      <h2>{{ editingId ? 'Edit project' : 'New project' }}</h2>
      <p v-if="store.error" role="alert">{{ store.error }}</p>

      <label>
        <span>Name</span>
        <BaseInput v-model="name" />
      </label>

      <label>
        <span>Description</span>
        <textarea v-model="description" rows="3" />
      </label>

      <label>
        <span>Due date</span>
        <BaseInput v-model="dueDate" type="date" />
      </label>

      <div class="statuses">
        <span>Statuses</span>
        <ol ref="statusList">
          <li v-for="(status, i) in statuses" :key="status.key" @keydown.enter.prevent="addStatus">
            <BaseInput v-model="status.text" :aria-label="`Status ${i + 1}`" />
            <BaseButton type="button" aria-label="Remove status" :disabled="statuses.length <= 2"
              @click="statuses.splice(i, 1)">✕</BaseButton>
          </li>
        </ol>
        <BaseButton type="button" @click="addStatus">+ Add status</BaseButton>
        <small>At least two. The last one counts as done.</small>
      </div>

      <div class="actions end">
        <BaseButton type="button" @click="open = false">Cancel</BaseButton>
        <BaseButton>Save</BaseButton>
      </div>
    </form>
  </BaseModal>

  <BaseModal v-if="deleting" @close="deleting = undefined">
    <div class="form">
      <h2>Delete "{{ deleting.name }}"?</h2>
      <p>Its tasks will be kept.</p>
      <div class="actions end">
        <BaseButton @click="deleting = undefined">Cancel</BaseButton>
        <BaseButton class="danger" @click="remove">Delete</BaseButton>
      </div>
    </div>
  </BaseModal>
</template>

<style scoped>
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
  gap: 1rem;
  list-style: none;
  padding: 0;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
  border: 1px solid #8884;
  border-radius: 12px;
  background: #242528;
  overflow-wrap: anywhere;
}

.name {
  font-size: 1.1rem;
  font-weight: 600;
}

.card .actions {
  margin-top: auto;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: min(22rem, 80vw);
}

h2,
p {
  margin: 0;
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

label span,
small {
  font-size: 0.85rem;
  opacity: 0.8;
}

textarea,
label .input {
  width: 100%;
  box-sizing: border-box;
  padding: 0.5rem;
  font: inherit;
}

textarea {
  resize: vertical;
  background: #3b3b3b;
  color: inherit;
  border: 1px solid #888;
  border-radius: 6px;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.end {
  justify-content: flex-end;
}

.danger {
  color: #ff7a70;
}
</style>