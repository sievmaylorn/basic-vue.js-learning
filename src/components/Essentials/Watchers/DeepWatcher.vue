<script setup lang="ts">
import {ref,watch} from 'vue'

    // Nested Object :
    const emps =ref({
        name: "John",
        age: 25,
        address: {
            street: "st 371",
            city: "Phnom Penh"
        }

    })

    watch(emps, (newValue, oldVaue) =>{
        console.log("Emp changed!")
        console.log(newValue)
    },
    {
        deep : true
    }
    )

    // Update Employee
    function updateEmp(){
        emps.value.name = 'Anna',
        emps.value.age = 28,
        emps.value.address.street= 'st 271',
        emps.value.address.city = 'Kompong Spue'
    }

    // Students
    // Array of Objects with Interface
    interface Student{
        name:String,
        age:number,
        major:string,
        uni:string
    }
    const stus = ref<Student[]>([
        { 
            name:'Ben',
            age:20,
            major:'IT',
            uni:'RUPP'
        },
         {
        name: 'Dara',
        age: 21,
        major: 'CS',
        uni: 'RUPP'
    },
    {
        name: 'John',
        age: 22,
        major: 'SE',
        uni: 'RUPP'
    }
    ])
   
</script>

<template>
    <p>Employee Info :</p>
    <p>Name : {{ emps.name }}</p>
    <p>Age : {{ emps.age }}</p>
    <p>Address : {{ emps.address.street }}, {{ emps.address.city }}</p>

    <button v-on:click="emps.address.city='Siem Reap'">
        Change City
    </button>
<br><br>
    <button @click="updateEmp">Click to Update Emps</button>

    <!-- Add emps info : -->
     <br><br>
     <div>
        <input v-model="emps.name" placeholder="name" type="text">
        <input v-model="emps.age" placeholder="age" type="text">
        <input v-model="emps.address.street" placeholder="street" type="text">
        <input v-model="emps.address.city" placeholder="city" type="text">
     </div>

     <!-- Student Info -->
     <div>
        <h3 style="color: blue;">Students info : </h3>
        <p v-for="(stus, index) in stus"::key="index">
            Student name : {{ stus.name }}
            <br>
            Age : {{ stus.age }}
            <br>
            Major :{{ stus.major }}
            <br>
            University : {{ stus.uni }}
        </p>

     </div>
</template>