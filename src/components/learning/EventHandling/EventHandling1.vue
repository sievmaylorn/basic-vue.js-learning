<script setup lang="ts">
    import {ref} from 'vue'

    function sayHello(){
        alert`Hello Event handling!`
    }

    const count = ref<number>(0)
    function increase(){
        count.value++
    }
    console.log(`Counter : ${count.value}`)

    function decrease(){
        count.value--
    }
</script>

<template>
    <div>
        <button v-on:click="sayHello">Hello Event Handling</button>
    </div>

    <div>
        <h2>Counter : {{count }}</h2>
        <button @click="increase">Increase</button>
    </div>

    <div>
        <h2>Counter : {{ count }}</h2>
        <button v-on:click="increase">+</button>
        <button v-on:click="decrease">-</button>
    </div>
</template>