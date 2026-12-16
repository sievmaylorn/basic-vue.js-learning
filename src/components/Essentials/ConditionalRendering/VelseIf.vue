<script setup lang="ts">
import {ref} from 'vue'
const userRole = ref<string>('admin')
</script>
<template>
    <div>
        <h2 v-if="userRole === 'admin' ">
            Welcome Admin!
        </h2>
        <h2 v-else-if="userRole === 'user' ">
            Welcome User!
        </h2>
        <h2 v-else-if="userRole === 'customer' ">
            Welcome Customer!
        </h2>
        <h2 v-else>
            Unknown Role!
        </h2>
    </div>
</template>