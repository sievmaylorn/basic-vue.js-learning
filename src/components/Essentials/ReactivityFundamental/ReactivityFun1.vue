<script setup lang="ts">
import { ref, reactive } from "vue";
// Usig ref
const count = ref<number>(0);

function increase() {
  count.value++;
}
function decrease() {
  count.value--;
}

// using reactive
const user = reactive({
  name: "Mai Smos",
  age: 21,
  department: "CS",
});

function updateUserInfo() {
  ((user.name = "Stev Mai"), (user.age = 22), (user.department = "IT"));
}
function resetUserinfo() {
  ((user.name = "Mai Smos"), (user.age = 21), (user.department = "CS"));
}
</script>

<template>
  <div>
    <h1>The counter : {{ count }}</h1>

    <div class="btn">
      <button v-on:click="increase">Increase +</button>

      <button @click="decrease">Discrease-</button>
    </div>
  </div>

  <div>
    <h2>User info :</h2>
    <p>User name : {{ user.name }}</p>
    <p>user age : {{ user.age }}</p>
    <p>user department : {{ user.department }}</p>
    <button v-on:click="updateUserInfo">Update user</button>
    <button @click="resetUserinfo">Reset user</button>
  </div>
</template>
<style scoped>
.btn {
  display: flex;
  gap: 10px;
}
</style>
