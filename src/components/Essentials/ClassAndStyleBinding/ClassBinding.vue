<template>
    <div>
        <h1 :class="{ active: isActive}">Hello Class Bidning</h1>
        <button v-on:click="isActive = ! isActive">Toggle Status</button>
   
    </div>
</template>

<script setup lang="ts">
import {ref} from "vue"
    const isActive = ref<boolean>(true)
</script>
<style scoped>
.active{
    background-color: green;
    color: blue;
    font-size: 40px;
}

</style>