<template>
  <h1>Hello, {{ name }}</h1>
  <p>age : {{ age }}</p>
  <p>Univerity :{{ university }}</p>

  <p v-if="isStu">Status : Student</p>

  <p v-else>Status : Not a student</p>

  <button v-on:click="sayHello">say Hello function</button>
  <br />
  <br />
  <button @click="Hello">Hello Function</button>

  <hr />
  <h1>Employyee Info :</h1>
  <p>Name : {{ empName }}</p>
  <p>Age : {{ empAge }}</p>
  <p>Status : {{ isEpm }}</p>
  <p v-if="isEpm">Status : Employee</p>
  <p v-else>Status : Not a Emp</p>

  <ul>
    <li v-for="(item, index) in items" :key="item">
      {{ index + 1 }}.{{ item }}
    </li>
  </ul>
</template>

<script setup lang="ts">
import { ref } from "vue";
const name = ref<string>("Ammay");
const age = ref<number>(21);
const university = ref<string>("RUPP");
const isStu = ref<boolean>(true);

const items = ref<string[]>(["A", "B", "C", "D"]);

function sayHello() {
  alert(`say Hello : ${name.value}`);
}

function Hello() {
  alert(`Hello : ${name.value} ${age.value} ${university.value} `);
}

const empName = ref("Rotha");
const empAge = ref(25);
const isEpm = ref(true);
</script>
