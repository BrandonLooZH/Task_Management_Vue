<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'

defineEmits<{ close: [] }>()

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
onMounted(() => dialog.value?.showModal())
</script>

<template>
  <dialog ref="dialog" class="modal" @cancel.prevent="$emit('close')">
    <slot />
  </dialog>
</template>

<style scoped>
.modal {
  width: min(28rem, calc(100% - 2rem));
  padding: 1.5rem;
  background: var(--bg);
  color: var(--text);
  border: 1px solid var(--line);
  border-radius: 0.75rem;
}
.modal::backdrop { background: rgb(0 0 0 / 0.6); }
</style>