<script setup lang="ts">
import {ref } from 'vue'
    const message = ref<string>('Hello Form Input Binding!')

    const name = ref<string>()
    const bio = ref<string>()
</script>
<template>
   <div>
     <p>Message is : {{ message }}</p>
    <input type="text" v-model="message" placeholder="Edit me">
   </div>
<br>
    <div>
        <input type="text" v-model="name" placeholder="Enter Name">
        <p>Name : {{ name }}</p>

        <textarea name="Write bio .." v-model="bio" id=""></textarea>
        <p>Bio : {{ bio }}</p>
    </div>
    
</template>