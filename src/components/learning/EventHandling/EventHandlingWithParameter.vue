<script setup lang="ts">
    function greet(name: string, address: string, tel:string){
        alert(`Hello : ${name}, Address: ${address}, Telephone : ${tel}`)
    }

    // List Data :
    const emp = [
        {id: 1, name:'Saya'},
        {id:2, name:'Ben'},
        {id:3, name:'jen'}
    ];
    function showEmployee
</script>

<template>
    <div>
        <button @click="greet('Mesa','PP','012345678')">CLick btn parameter</button>
    </div>
</template>