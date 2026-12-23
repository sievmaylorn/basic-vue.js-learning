<script setup lang="ts">
import UserProfile from '../ChildComponent/UserProfile.vue';

const message:string = 'Hello Props'
const userName: string = 'Mai'
const userAge: number = 21

</script>

<template>
    <div>
        <h1>User Profile</h1>

        <UserProfile
        :message="message"
        :name="userName"
        :age="userAge"
        />
    </div>
</template>