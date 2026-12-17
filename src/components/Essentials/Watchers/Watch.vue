<script setup lang="ts">
import {ref, watch} from 'vue'
    const username = ref<string>('John')

    watch(username, (newValue, oldValue)=>{
        console.log("Old Name :", oldValue)
        console.log("New Name :", newValue)
    })

    const question = ref<string>('')
    const answer = ref<string>('Pls typing sign ?')
    watch(question, (newQuestion, oldQuestion)=>{
        console.log(`Change from "${oldQuestion}" to "${newQuestion} "`)
        if(newQuestion.includes('?')) {
            answer.value = 'Thinking about answer ..'
        }
    })
</script>

<template>
    <input v-model="username" type="text">
    <p>Username : {{ username }}</p>

    <input v-model="question" placeholder="Ask a question?" type="text">
    <p>{{ answer }}</p>
</template>