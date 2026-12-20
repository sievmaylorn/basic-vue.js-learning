<script setup lang="ts">
import {ref, onMounted} from 'vue'

// 1. Create template Ref
const usernameInput = ref<HTMLInputElement | null>(null)
// - usernameInput គឺជាឈ្មោះ Reference។
// - ref() បង្កើត Reactive Reference។
// - HTMLInputElement បញ្ជាក់ថា Element ដែលយើងចង់យកគឺជា HTML Input។
// - null មានន័យថាដំបូងវាមិនទាន់មាន Element នៅឡើយទេ។

// 2. Access HTML Element
onMounted(() => {
    usernameInput.value?.focus()
})
// - onMounted() រត់ក្រោយពេល Vue បង្កើត Component និង DOM រួចរាល់។
// - .value ប្រើសម្រាប់ Access ទៅកាន់ Element ដែល Ref កំពុងចង្អុលទៅ។
// - ?.focus() ហៅ Method focus() ប្រសិនបើ Element មាន។


const emailInput = ref<HTMLInputElement | null>(null)
    
function focusEmail(){
        emailInput.value?.focus()
}

const inputRefs = ref<HTMLInputElement[]>([])
const users = ref<string[]>(['May', 'Rith', 'Anna', 'Jel'])
onMounted(() => {
    inputRefs.value[0]?.focus()
})

</script>

<template>
    <!-- Ref with input form  -->
    <div>
        <h1>Login Form </h1>

        <input type="text" ref="usernameInput" placeholder="Enter Username">
    </div>

    <!-- Template Ref use with button -->
    <div>
        <h1>Input Email : </h1>
        <input type="email" ref="emailInput" placeholder="Enter your email">

        <button v-on:click="focusEmail">Click Focus Input</button>
    </div>

    <!-- Template Ref use with v-for  -->
     <h1>Input Ref with Array</h1>
    <div v-for="user in users" :key="user">
        <input ref="inputRefs" :value="user">
    </div>
    
</template>
<!--Result : ពេល Page បើក Cursor នឹងទៅនៅក្នុង Input ដោយស្វ័យប្រវត្តិ។ -->