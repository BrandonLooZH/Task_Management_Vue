<script setup lang="ts">
import { computed, ref } from 'vue'
import TaskItem from '@/components/TaskItem.vue'
import { useTaskStore } from '@/stores/task'
import BaseButton from '@/components/BaseButton.vue'
import BaseInput from '@/components/BaseInput.vue'

const store = useTaskStore()
const title = ref('')
const filters = ['all', 'active', 'done'] as const
const filter = ref<(typeof filters)[number]>('all')

const visibleTasks = computed(() =>
  store.tasks.filter(
    (task) => filter.value === 'all' || task.done === (filter.value === 'done'),
  ),
)

function submit() {
  store.add(title.value)
  title.value = ''
}
</script>

<template>
  <h1>Tasks</h1>
  <form @submit.prevent="submit">
    <BaseInput v-model="title" placeholder="New task" />
    <BaseButton>Add</BaseButton>
  </form>
  <BaseButton v-for="option in filters" :key="option" :disabled="filter === option" @click="filter = option">
    {{ option }}
  </BaseButton>
  <ul>
    <TaskItem v-for="task in visibleTasks" :key="task.id" :task="task" @toggle="store.toggle(task.id)"
      @remove="store.remove(task.id)" />
  </ul>
</template>