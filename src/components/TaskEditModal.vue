<script setup lang="ts">
import { ref, watch } from 'vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseModal from '@/components/BaseModal.vue'
import { useTaskStore } from '@/stores/task'
import type { I_Task } from '@/api/task'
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
    <div v-if="confirming" class="form">
      <h2>Delete this task?</h2>
      <p>"{{ task.title }}" will be removed.</p>
      <div class="actions">
        <BaseButton class="push" @click="confirming = false">Cancel</BaseButton>
        <BaseButton class="danger" @click="remove">Delete</BaseButton>
      </div>
    </div>

    <form v-else class="form" @submit.prevent="save">
      <h2>Edit task</h2>

      <label>
        <span>Title</span>
        <BaseInput v-model="title" />
      </label>

      <!-- <label>
        <span>Project</span>
        <select v-model="projectId">
          <option value="">No project</option>
          <option v-for="p in projectStore.projects" :key="p.id" :value="p.id">
            {{ p.name }}
          </option>
        </select>
      </label> -->

      <label>
        <span>Status</span>
        <select v-model="status">
          <option v-for="(label, i) in statusesFor(projectStore.projects, projectId)" :key="i" :value="i">
            {{ label }}
          </option>
        </select>
      </label>

      <label>
        <span>Due date</span>
        <BaseInput v-model="dueDate" type="date" />
      </label>

      <div class="actions">
        <BaseButton type="button" class="danger" @click="confirming = true">Delete</BaseButton>
        <BaseButton type="button" class="push" @click="emit('close')">Cancel</BaseButton>
        <BaseButton>Save</BaseButton>
      </div>
    </form>
  </BaseModal>
</template>

<style scoped>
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

label span {
  font-size: 0.85rem;
  opacity: 0.8;
}

select,
label .input {
  width: 100%;
  box-sizing: border-box;
  padding: 0.5rem;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.push {
  margin-left: auto;
}

.danger {
  color: #ff7a70;
}
</style>