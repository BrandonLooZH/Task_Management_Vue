<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseModal from '@/components/BaseModal.vue'
import { useTaskStore } from '@/stores/task'
import type { I_Task } from '@/types/task.models'

const props = defineProps<{ task: I_Task }>()
const emit = defineEmits<{ close: [] }>()

const store = useTaskStore()
const title = ref(props.task.title)
const confirming = ref(false)

function save() {
  if (!title.value.trim()) return
  store.update(props.task.id, { title: title.value.trim() })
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
      <p><BaseInput v-model="title" /></p>
      <BaseButton>Save</BaseButton>
      <BaseButton type="button" @click="emit('close')">Cancel</BaseButton>
      <BaseButton type="button" @click="confirming = true">Delete</BaseButton>
    </form>
  </BaseModal>
</template>