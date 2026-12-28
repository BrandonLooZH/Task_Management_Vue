<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTaskStore } from '@/stores/task'
import BaseModal from '@/components/BaseModal.vue'
import BaseButton from '@/components/BaseButton.vue'

const route = useRoute()
const router = useRouter()
const store = useTaskStore()

const task = computed(() => store.tasks.find((t) => t.id === route.params.id))
const title = ref(task.value?.title ?? '')
const showConfirm = ref(false)

function save() {
    const clean = title.value.trim()
    if (!task.value || !clean) return
    store.update(task.value.id, { title: clean })
    router.push('/')
}

function remove() {
    if (!task.value) return
    store.remove(task.value.id)
    router.push('/')
}
</script>

<template>
    <form v-if="task" @submit.prevent="save">
        <input v-model="title" />
        <BaseButton>Save</BaseButton>
        <BaseButton type="button" @click="showConfirm = true">Delete</BaseButton>
    </form>
    <p v-else>Task not found.</p>
    <RouterLink to="/">Back</RouterLink>

    <BaseModal v-if="showConfirm" @confirm="remove" @cancel="showConfirm = false">
        <p>Delete this task?</p>
    </BaseModal>
</template>