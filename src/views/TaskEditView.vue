<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTaskStore } from '@/stores/task'

const route = useRoute()
const router = useRouter()
const store = useTaskStore()

const task = computed(() => store.tasks.find((t) => t.id === route.params.id))
const title = ref(task.value?.title ?? '')

function save() {
    const clean = title.value.trim()
    if (!task.value || !clean) return
    store.update(task.value.id, { title: clean })
    router.push('/')
}

function remove() {
    if (!task.value || !confirm('Delete this task?')) return
    store.remove(task.value.id)
    router.push('/')
}
</script>

<template>
    <form v-if="task" @submit.prevent="save">
        <input v-model="title" />
        <button>Save</button>
        <button type="button" @click="remove">Delete</button>
    </form>
    <p v-else>Task not found.</p>
    <RouterLink to="/">Back</RouterLink>
</template>