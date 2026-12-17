<script setup lang="ts">
import {ref } from 'vue'
    const message = ref<string>('Hello Form Input Binding!')

    const chat = ref<string>('')

    const name = ref<string>()
    const bio = ref<string>()

    // Checkbox
    const isAgree = ref<boolean>(false)
    const skills = ref<string[]>([])

    // Radio Button (ជ្រើសបានតែ ១ តម្លៃ = string)
    const gender = ref<string>('Male')

    // Select Dropdown (string)
    const role = ref<string>('')

    // Modifiers:
    const username = ref<string>('')
    const age = ref<number>(0)

    // checkbox
    const check = ref<boolean>(false)

    // Picked
    const pick = ref<string>()

    // Select
    const select = ref<string>('')

    // Value Binding
    const toggle = ref<string>('no')

    const status = ref<number>(0)
    const activeVal = 1
    const inactiveVal = 0 

</script>
<template>
    <h1>FormInput.vue</h1>
   <div>
     <p>Message is : {{ message }}</p>
    <input type="text" v-model="message" placeholder="Edit me">
   </div>
<br>
    <div>
        <input type="text" v-model="name" placeholder="Enter Name">
        <p>Name : {{ name }}</p>

        <textarea name="Write bio .." v-model="bio" id=""></textarea>
        <p>Bio : {{ bio }}</p>
    </div>

    <br>
    <label>
        <input type="checkbox" v-model="isAgree">
        Agree terms {{ isAgree }}
    </label>

    <!-- Checkbox -->
    <div>
        <h2>Checkbox</h2>
        <label for="">
            <input type="checkbox" value="HTML" v-model="skills">HTML
        </label>
        <label for="">
            <input type="checkbox" value="CSS" v-model="skills">CSS
        </label>
        <label for="">
            <input type="checkbox" value="JS" v-model="skills">JS
        </label>
        <p>The skills : {{ skills }}</p>
    </div>

    <!-- Radio Button (ជ្រើសបានតែ ១ តម្លៃ = string)-->
    <div>
        <h2>Radio Button</h2>
        <label for="">
            <input type="radio" value="Male" v-model="gender">
            Male
        </label>

        <label for="">
            <input type="radio" value="Female" v-model="gender">
        Female
        </label>

        <p>Select gender : {{ gender }}</p>
    </div>

    <!-- Select Dropdown (string) -->
     <h2>Drop Down </h2>
     <select v-model="role" name="" id="">
        <option disabled value="">Pls select a role :</option>
        <option value="frontend">Frontend Developer</option>
        <option value="Backend">Backend Developer</option>
        <option value="UX/UI Design">UX/UI design</option>
     </select>
     <p>Role : {{ role }}</p>

     <!-- User v-model Modifiers: -->
      <div>
        <h2>User v-model Modifiers: </h2>
        <input v-model.trim.lazy="username"  placeholder="Username" type="text">
        <br>
        <br>
        <input v-model.number="age" placeholder="Age" type="text">
        <p>Username :{{ username }}</p>
        <p>Age : {{ age }}</p>
      </div>

      <span>Multiline message is : </span>
      <p style="white-space: pre-line;">{{ chat }}</p>
      <textarea v-model="chat" placeholder="add multiple lines" name="" id=""></textarea>

      <!-- --------------------------From Essential---------------------------- -->
      <!-- Checkbox -->
       <br>
       <p>Checkbox</p>
       <input type="checkbox" v-model="check">
       <label for="checkbox">{{ check }}</label>

       <!-- Picked -->
        <p>Picked</p>
        <div>
            <h2>Picked : {{ pick }}</h2>
            <input type="radio" v-model="pick" value="One">
            <label for="one">One</label>

            <input type="radio" v-model="pick" value="Two">
            <label for="two">Two</label>

            <input type="radio" v-model="pick" value="three">
            <label for="three">Three</label>
        </div>
        
        <!-- Select -->
         <p>Select</p>
       <p>Selected : {{ select }}</p>
        <select v-model="select" multiple>
            <option value="" disabled>Select pls :</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
        </select>

        <!-- Value Binding  -->
         <br><br>
         <p>==> ធម្មតា Checkbox ឱ្យតែ true / false ប៉ុន្តែ true-value និង false-value 
            អនុញ្ញាតឱ្យអ្នកកំណត់តម្លៃផ្ទាល់ខ្លួនតាមចិត្តជំនួស true / false</p>
         <p>Toggle </p>
         <input type="checkbox" v-model="toggle" true-value="yes" false-value="no">
         <p>Toggle :{{ toggle }}</p>

         <br>
         <input type="checkbox" v-model="status" :true-value="activeVal" :fasle-value="inactiveVal">
            <p>Status :{{ status }}</p>
            
</template>