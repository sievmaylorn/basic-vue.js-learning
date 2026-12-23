<script setup lang="ts">
// Define props
// defineProps<{
//     message:string
//     name: string
//     age:number
// }>()
// // declaer defindProps like, in App.vue when call to use ; <UserProfile message="Hello Props" name="Mai" :age="21" />

defineProps<{
  message?: string
  name?: string
  age?: number
}>()
// use defindProps like, in App.vue when call to use ;  <UserProfile/>
</script>

<template>
    <div>
        <P>Message : {{ message }}</P>
        <p>Name : {{ name }}</p>
        <p>Age : {{ age }}</p>
    </div>
</template>