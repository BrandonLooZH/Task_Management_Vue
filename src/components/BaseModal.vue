<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'

defineEmits<{ confirm: []; cancel: [] }>()

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
onMounted(() => dialog.value?.showModal())
</script>

<template>
  <dialog ref="dialog" @cancel.prevent="$emit('cancel')">
    <slot />
    <button type="button" @click="$emit('cancel')">Cancel</button>
    <button type="button" @click="$emit('confirm')">Confirm</button>
  </dialog>
</template>