<script setup lang="ts">
import {ref} from 'vue'

// Render Array of Strings
const students = ref<string[]>([
    'Mai',
    'Jack',
    'Anna',
    'Bona',
    'Rachna'
])
</script>

<template>
    <div>
        <!-- Render Array of Strings -->
        <h2>Students list</h2>

        <ul>
            <li v-for="stu in students" :key="stu">{{ students }}</li>
        </ul>
    </div>
</template>