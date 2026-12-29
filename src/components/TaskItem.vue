<script setup lang="ts">
import { type I_Task } from '@/api/task';
import BaseButton from './BaseButton.vue';
import { computed } from 'vue'

const props = defineProps<{ task: I_Task; projectName?: string; statuses: string[] }>()
defineEmits<{ remove: []; edit: [] }>()

const isDone = computed(() => props.task.status === props.statuses.length - 1)

const isOverdue = computed(() => {
  const today = new Date().toLocaleDateString('en-CA') // YYYY-MM-DD, local time
  return !isDone.value && !!props.task.dueDate && props.task.dueDate < today
})

</script>

<template>
  <li>
    <p class="title" :class="{ done: isDone }">{{ task.title }}</p>

    <div v-if="projectName || task.dueDate" class="meta">
      <span v-if="projectName">{{ projectName }}</span>
      <span v-if="task.dueDate" :class="{ overdue: isOverdue }">
        {{ isOverdue ? 'Overdue' : 'Due' }} {{ task.dueDate }}
      </span>
    </div>

    <div class="actions">
      <BaseButton @click="$emit('edit')">Edit</BaseButton>
      <BaseButton @click="$emit('remove')">Delete</BaseButton>
    </div>
  </li>
</template>

<style scoped>
li {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.title {
  margin: 0;
  overflow-wrap: anywhere;
}

.done {
  text-decoration: line-through;
  opacity: 0.6;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  font-size: 0.8rem;
  opacity: 0.8;
}

.actions {
  display: flex;
  gap: 0.4rem;
}

.actions .btn {
  padding: 0.25rem 0.6rem;
  font-size: 0.8rem;
}

.overdue {
  color: #ff7a70;
  font-weight: 600;
}
</style>