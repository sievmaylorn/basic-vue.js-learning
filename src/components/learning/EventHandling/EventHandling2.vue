<script setup lang="ts">
import { ref } from "vue";
const text = ref<string>("");
function handleInput(event: Event) {
  text.value = (event.target as HTMLInputElement).value;
}

function handleClick() {
  alert(`Btn clicked!`);
}

function handleSubmit() {
  alert(`Submited : ${text.value}`);
}
</script>

<template>
  <div>
    <input v-on:input="handleInput" placeholder="Input pls" />
    <p>You typed : {{ text }}</p>
  </div>

  <div>
    <button @click="handleClick">Click</button>
  </div>
  <br />
  <form action="" @submit.prevent="handleSubmit">
    <button type="submit">Submit</button>
  </form>
</template>
