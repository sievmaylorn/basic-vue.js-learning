<!-- UseTemplateRef use for Vue 3.5+ -->
<script setup lang="ts">
import { useTemplateRef, onMounted } from 'vue'

// 'my-input' ត្រូវតែដូចគ្នានឹង ref="my-input" ក្នុង <template>
const inputEl = useTemplateRef<HTMLInputElement>('my-input')

onMounted(() => {
  // ចូលប្រើ DOM Element តាម .value
  inputEl.value?.focus()
})
</script>

<template>
  <input ref="my-input" placeholder="Cursor នឹងលោតចូលទីនេះស្វ័យប្រវត្តិ" />
</template>