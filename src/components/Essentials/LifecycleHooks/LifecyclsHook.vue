<!-- USing onUpdated and onBeforeUpdate -->
<!--Hooks ទាំងពីរនេះទាក់ទងនឹងការផ្លាស់ប្ដូរ Reactive Data។ -->

<script setup lang="ts">
    import {ref, onUpdated, onBeforeUpdate, onBeforeUnmount, onUnmounted} from 'vue'
    const count = ref<number>(0)
        onBeforeUpdate(()=>{
            console.log('Before DOM update!')
        })
    
        onUpdated(()=>{
            console.log('After DOM update!')
        })

        function increase(){
            count.value++
        }

        onBeforeUnmount(()=>{
            console.log('Component will be remove!')
        })

        onUnmounted(()=>{
            console.log('Component has bee removed')
        })

</script>

<template>
    <div>
        <p>{{ count }}</p>
        <button @click="increase">Increase</button>
    </div>

    <h2>
        My component
    </h2>
</template>