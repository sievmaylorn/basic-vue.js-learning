<script setup lang="ts">
import { ref, onUnmounted } from 'vue'

const seconds = ref<number>(0)

const timer = setInterval(() => {
  seconds.value++
  console.log('Running...', seconds.value)
}, 1000)

onUnmounted(() => {
  clearInterval(timer)
  console.log('Timer stopped and component unmounted!')
})


</script>

<template>
  <div>
    <h2>Timer: {{ seconds }} seconds</h2>
    <p>Check the console to see the timer running.</p>
  </div>
</template>
