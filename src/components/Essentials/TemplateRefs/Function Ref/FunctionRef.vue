
<script setup lang="ts">
import {ref} from 'vue'
function getUsernameInput(el: Element | null) {
  if (el) {
    const input = el as HTMLInputElement
    input.focus()

    console.log("Input Element:", input)
  }
}

</script>

<template>
  <div>
    <h2>Function Refs Example</h2>

    <input
      :ref="getUsernameInput"
      type="text"
      placeholder="Enter username"
    />
  </div>
</template>
