<script setup lang="ts">
import {ref, onMounted} from 'vue'
import axios from 'axios'

import type { User } from '@/types/user';
import { getUser } from '@/services/Users/users.service';

const users = ref<User[]>([])
// const getUser = async () => {
//     try{
//         const respone = await axios.get<User[]>(
//             `https://fakestoreapi.com/users`
//         )
//         users.value = respone.data
//     }catch(err){
//         console.log("Fetching users error!", err)
//     }
// }
onMounted( () => {
    getUser()
})

</script>

<template>
    <div>
        <h1>User List :</h1>

        <div v-for="user in users"::key="user">
            
        <hr>
            <p>User ID : {{ user.id }}</p>
            <p>Name : {{ user.name }}</p>
            <p>Email : {{ user.email }}</p>

            <p>First name : {{ user.name.firstname }}</p>
            <p>Last Name : {{ user.name.lastname }}</p>

            <p>Username : {{ user.username }}</p>
            <p>Password : {{ user.password }}</p>
            <p>Phone : {{ user.password }}</p>

            <p>Address : {{ user.address.city }}</p>
            <p>Street : {{ user.address.street }}</p>
            <p>Number : {{ user.address.number }}</p>

            <p>Zip Code : {{ user.address.zipcode }}</p>
            <p>Lang : {{ user.address.geolocation.lang }}</p>
            <p>lat : {{ user.address.geolocation.lat }}</p>
        </div>
       
    </div>
</template>