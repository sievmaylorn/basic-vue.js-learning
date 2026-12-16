<script setup lang="ts">
import {ref} from 'vue'
function greet(name: string, address: string, tel: string) {
  alert(`Hello : ${name}, Address: ${address}, Telephone : ${tel}`)
}

// List Data :
const emps = [
  { id: 1, name: 'Saya' },
  { id: 2, name: 'Ben' },
  { id: 3, name: 'jen' },
]

function showEmployee(name: string) {
  alert(name)
}

const count = ref<number>(0)
</script>

<template>
  <div>
    <button @click="greet('Mesa', 'PP', '012345678')">Click btn parameter</button>
  </div>

  <div>
    <h1>Employee List</h1>
    <div v-for="emp in emps" :key="emp.id">
      <span>{{ emp.name }}</span>
      <br>
      <button v-on:click="showEmployee(emp.name)">View Emp Info</button>
    </div>
  </div>
<br>
  <div>
    <button @click="count++">Add 1</button>
    <span>
        Counter : {{ count }}
    </span>
  </div>
</template>