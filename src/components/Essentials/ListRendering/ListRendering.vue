<script setup lang="ts">
import { ref } from "vue";

// Render Array of Strings
const students = ref<string[]>(["Mai", "Jack", "Anna", "Bona", "Rachna"]);

// Array of Objects
interface Emp {
  id: number;
  name: string;
  position: string;
  status: string;
}
// Array of objects
const emp: Emp[] = [
  {
    id: 1,
    name: "Mai",
    position: "Frontend Developer",
    status: "Active",
  },
  {
    id: 2,
    name: "Dara",
    position: "Backend Developer",
    status: "Inactive",
  },
  {
    id: 3,
    name: "Sokha",
    position: "UI Designer",
    status: "Active",
  },
];

// Access Index in v-for
const names = ['Chan', 'Vy', 'Jen']
</script>

<template>
  <!-- Render Array of Strings -->
  <div>
    <h2>Students list</h2>

    <ul>
      <li v-for="stu in students" :key="stu">{{ students }}</li>
    </ul>
  </div>
  <!-- Array of Objects -->
  <div>
    <!-- <h1>Employee List</h1> -->
    <!-- Array of Objects -->
    <div>
      <h1>Employee List</h1>
      <h5>{{ emp }}</h5>
      <div v-for="e in emp" :key="e.id">
        <!-- key គឺជា Unique Identifier ដែលជួយឱ្យ Vue សម្គាល់ថា Item មួយណាជា Item មួយណា នៅពេល Data ផ្លាស់ប្ដូរ។ -->
        <p>{{ e.name }}</p>
        <p>{{ e.position }}</p>
        <p>{{ e.status }}</p>
      </div>
    </div>
  </div>

  <!-- Access Index in v-for -->
   <h2>Access Index in v-for</h2>
   <div v-for="(name, index) in names"::key="names">
        {{ index + 1 }}.{{ name }}
   </div>
</template>
