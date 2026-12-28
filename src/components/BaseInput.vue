<script setup lang="ts">
const model = defineModel<string>({ required: true })
</script>

<template>
  <input v-model="model" class="input" />
</template>

<style scoped>
.input {
  padding: 0.4rem 0.6rem;
  border: 1px solid #888;
  border-radius: 0.4rem;
}
</style>