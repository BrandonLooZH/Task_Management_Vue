<script setup lang="ts">
import { ref } from 'vue'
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
const statusText = ref('')

function edit(project?: I_Project) {
  store.error = ''
  editingId.value = project?.id
  name.value = project?.name ?? ''
  description.value = project?.description ?? ''
  dueDate.value = project?.dueDate ?? ''
  open.value = true
  statusText.value = (project?.statuses ?? DEFAULT_STATUSES).join(', ')
}

async function save() {
  if (!name.value.trim()) return
  const data = {
    name: name.value,
    description: description.value || null,
    dueDate: dueDate.value || null,
    statuses: statusText.value.split(',').map((s) => s.trim()).filter(Boolean),
  }
  if (await store.save(data, editingId.value)) open.value = false
}

function remove(project: I_Project) {
  if (confirm(`Delete "${project.name}"? Its tasks will be kept.`)) store.remove(project.id)
}
</script>

<template>
  <h1>Projects</h1>
  <p v-if="store.error && !open" role="alert">{{ store.error }}</p>
  <BaseButton @click="edit()">New project</BaseButton>

  <ul>
    <li v-for="project in store.projects" :key="project.id">
      <RouterLink :to="{ path: '/task', query: { project: project.id } }">
        <strong>{{ project.name }}</strong>
      </RouterLink> {{ project.dueDate }}
      <p>{{ project.description }}</p>
      <BaseButton @click="edit(project)">Edit</BaseButton>
      <BaseButton @click="remove(project)">Delete</BaseButton>
    </li>
  </ul>

  <BaseModal v-if="open" @close="open = false">
    <form @submit.prevent="save">
      <p v-if="store.error" role="alert">{{ store.error }}</p>
      <p>
        <BaseInput v-model="name" placeholder="Name" />
      </p>
      <p>
        <BaseInput v-model="description" placeholder="Description" />
      </p>
      <p>
        <BaseInput v-model="dueDate" type="date" />
      </p>
      <p>
        <BaseInput v-model="statusText" placeholder="Statuses, comma separated" />
      </p>
      <BaseButton>Save</BaseButton>
      <BaseButton type="button" @click="open = false">Cancel</BaseButton>
    </form>
  </BaseModal>
</template>