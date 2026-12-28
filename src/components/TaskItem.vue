<script setup lang="ts">
import { type I_Task } from '@/types/task.models';
import BaseButton from './BaseButton.vue';

defineProps<{ task: I_Task }>()
defineEmits<{ toggle: []; remove: [], edit: [] }>()

</script>

<style scoped>
li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--line);
}

a {
  flex: 1;
  text-decoration: none;
  overflow-wrap: anywhere;
}

.title { flex: 1; text-align: left; background: none; border: 0; color: inherit; font: inherit; cursor: pointer; }
</style>

<template>
  <li>
    <input type="checkbox" :checked="task.done" @change="$emit('toggle')" />
    <button class="title" @click="$emit('edit')" :style="{ textDecoration: task.done ? 'line-through' : 'none' }">
      {{ task.title }}
    </button>
    <BaseButton @click="$emit('remove')">Delete</BaseButton>
  </li>
</template>