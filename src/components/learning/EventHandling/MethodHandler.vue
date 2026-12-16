<!-- Method Handlers គឺជាវិធីសាស្ត្រមួយក្នុង Vue.js ដែលអនុញ្ញាតឱ្យយើងហៅ Function
ដែលបានប្រកាសនៅក្នុង <script setup> នៅពេល User ធ្វើសកម្មភាពណាមួយលើ UI។ -->

<script setup lang="ts">
import { ref } from "vue";
const message = ref("Hello Method Handling");
// Method Handler
function sayHi() {
  message.value = "Welcome to Method Handling Vue.js!";
}
const reset = () => {
  message.value = "Hello Method Handling";
};

// Method Handler
// const sayHi = () => {
//   message.value = "Welcome to Vue.js!";
// };

// function sayHi() and const sayHello() : write which one kr ban
</script>

<template>
  <p>{{ message }}</p>

  <!-- <button @click="sayHi">Click me</button> -->
  <br />
  <div>
    <button v-on:click="sayHi" v-if="message === 'Hello Method Handling'">
      Cick me
    </button>
    <button v-else @click="reset">Reset</button>
  </div>
</template>
