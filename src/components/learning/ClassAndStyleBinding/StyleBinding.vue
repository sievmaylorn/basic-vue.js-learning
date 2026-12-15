<script setup lang="ts">
import { ref } from "vue";
const textColor = ref<string>("red");
const btnColor = ref<string>("yellow");
function Welcome() {
  alert ("Welcome to Style Binding with vue");
}
</script>

<template>
  <div>
    <h1 :style="{ color: textColor }">Hello Style Binding</h1>
    <div>
      <button :style="{ backgroundColor: btnColor }" @click="Welcome" class="btn">
        Click welcome
      </button>
    </div>
  </div>
</template>
<style scoped>
    .btn{
        color: blueviolet;
        background-color: v-bind(btnColor);
        padding: 8px 16px;
        border-radius: 10px;
    }
</style>
