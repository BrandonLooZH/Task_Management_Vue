<script setup lang="ts">
import { type I_Task } from '@/types/task.models';
import BaseButton from './BaseButton.vue';
import { computed } from 'vue'

const props = defineProps<{ task: I_Task; projectName?: string }>()
defineEmits<{ toggle: []; remove: [], edit: [] }>()

const isOverdue = computed(() => {
  const today = new Date().toLocaleDateString('en-CA') // YYYY-MM-DD, local time
  return !props.task.done && !!props.task.dueDate && props.task.dueDate < today
})

</script>

<style scoped>
li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--line);
}

.title {
  flex: 1;
  text-align: left;
  background: none;
  border: 0;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.overdue { color: #ff7a70; font-weight: 600; }
</style>

<template>
  <li>
    <input type="checkbox" :checked="task.done" @change="$emit('toggle')" />
    <button class="title" @click="$emit('edit')" :style="{ textDecoration: task.done ? 'line-through' : 'none' }">
      {{ task.title }}
    </button>
    <small v-if="projectName">{{ projectName }}</small>
    <small v-if="task.dueDate" :class="{ overdue: isOverdue }">
      {{ isOverdue ? 'Overdue' : 'Due' }} {{ task.dueDate }}
    </small>
    <BaseButton @click="$emit('remove')">Delete</BaseButton>
  </li>
</template>