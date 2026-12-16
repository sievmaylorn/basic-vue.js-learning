<script setup lang="ts">
import {ref} from 'vue'
    const isVisible = ref<boolean>(true)
</script>

<template>
    <div>
        <h2 v-show="isVisible">
            Hello v-show
        </h2>

        <button v-on:click="isVisible = ! isVisible">Click v-show</button>
        <p v-show="isVisible">Hello Vue.js is correct.</p>
        <p v-show="!isVisible">Hello Vue.js is not correct.</p>
    </div>
</template>