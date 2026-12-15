<script setup lang="ts">
import { ref } from "vue";

const isLoggedIn = ref<boolean>(true);
const name = ref<boolean>(false)
const awesome = ref<boolean>(true)
</script>
<template>
  <div>
    <h2 v-if="isLoggedIn" class="welcome">Welcome back, MAI!</h2>
    <h2 v-if="name">Yes, her name is Lina</h2>
    <h2 v-else>No, she is not lina!</h2>
    

    <button v-on:click="awesome = ! awesome">
        Toggle
    </button>
    <h2 v-if="awesome">Vue ois Awesome!</h2>
    <h2 v-else>Oh no</h2>

  </div>
</template>
<!-- <template v-if="ok">
    <h1>Title</h1>
    <p>Paragraph 1</p>
    <p>Paragraph 2</p>
    <p>Paragraph 3</p>

</template> -->
<!-- v-if, v-else-if, v-else : can also be used on <template> -->

<style scoped>
.welcome {
  font-family: "Georgia", serif;
  color: pink;
}
</style>
