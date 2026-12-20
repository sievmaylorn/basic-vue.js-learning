<template>
    <button @click="Hi" class="my-btn">Click Me</button>
</template>
<style scoped>
.my-btn{
    background-color: purple;
    font-weight: bold;
    color: white;
    padding: 15px 25px;
}
</style>
<script setup lang="ts">
function Hi(){
    alert('Hello ComponentRegistration')
}
</script>