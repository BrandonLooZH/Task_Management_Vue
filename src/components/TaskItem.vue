<script setup lang="ts">
import { type I_Task } from '@/types/task.models';

defineProps<{ task: I_Task }>()
defineEmits<{ toggle: []; remove: [] }>()
</script>

<template>
  <li>
    <input type="checkbox" :checked="task.done" @change="$emit('toggle')" />
    <RouterLink :to="`/tasks/${task.id}`" :style="{ textDecoration: task.done ? 'line-through' : 'none' }">
      {{ task.title }}
    </RouterLink>
    <button @click="$emit('remove')">Delete</button>
  </li>
</template>