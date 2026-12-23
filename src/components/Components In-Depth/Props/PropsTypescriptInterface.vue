<script setup lang="ts">
    interface User {
        name: string
        age:number
        email:string
    }

    const props = defineProps<User>()
</script>

<template>
    <div>
        <p>{{ props.name }}</p>
        <p>{{ props.age }}</p>
        <p>{{ props.email }}</p>

        <!-- Can also use without props {{ name }} -->
    </div>
</template>