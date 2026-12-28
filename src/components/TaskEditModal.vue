<script setup lang="ts">
import { ref, watch } from 'vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseModal from '@/components/BaseModal.vue'
import { useTaskStore } from '@/stores/task'
import type { I_Task } from '@/types/task.models'
import { useProjectStore } from '@/stores/project'
import { statusesFor } from '@/utils/status'

const props = defineProps<{ task: I_Task }>()
const emit = defineEmits<{ close: [] }>()

const store = useTaskStore()
const title = ref(props.task.title)
const confirming = ref(false)

const projectStore = useProjectStore()
const projectId = ref(props.task.projectId ?? '')
const dueDate = ref(props.task.dueDate ?? '')

const status = ref(props.task.status)
watch(projectId, () => (status.value = 0)) // each project has its own list

function save() {
  if (!title.value.trim()) return
  store.update(props.task.id, {
    title: title.value.trim(),
    projectId: projectId.value || null,
    dueDate: dueDate.value || null,
    status: status.value,
  })
  emit('close')
}

function remove() {
  store.remove(props.task.id)
  emit('close')
}
</script>

<template>
  <BaseModal @close="emit('close')">
    <div v-if="confirming">
      <p>Delete this task?</p>
      <BaseButton @click="confirming = false">Cancel</BaseButton>
      <BaseButton @click="remove">Delete</BaseButton>
    </div>
    <form v-else @submit.prevent="save">
      <p>
        <select v-model="projectId">
          <option value="">No project</option>
          <option v-for="p in projectStore.projects" :key="p.id" :value="p.id">
            {{ p.name }}
          </option>
        </select>
      </p>
      <p>
        <select v-model="status">
          <option v-for="(label, i) in statusesFor(projectStore.projects, projectId)" :key="i" :value="i">
            {{ label }}
          </option>
        </select>
      </p>
      <p>
        <BaseInput v-model="dueDate" type="date" />
      </p>
      <BaseButton>Save</BaseButton>
      <BaseButton type="button" @click="emit('close')">Cancel</BaseButton>
      <BaseButton type="button" @click="confirming = true">Delete</BaseButton>
    </form>
  </BaseModal>
</template>