<script setup lang="ts">
    function handleClick(event: MouseEvent){
        console.log(event)  
        console.log(event.target)  //When click btn it shows the result in console
    }

    function handleSubmit(){
        console.log('Form submited!')
    }


    function sayHello(){
        console.log('btn hello was cliced!')
    }

    function search(){
        console.log('Searching ..')
    }
</script>
<template>
    <button @click="handleClick">Click Event Object</button>
    <br> <br>
    <div>
        <!-- .prevent -->
        <form action="" @submit.prevent="handleSubmit">
            <input type="text " placeholder="Enter ur name">
            <!-- .prevent ដើម្បីទប់ស្កាត់ Default Behavior នេះ។ -->
            <button type="submit">Submit</button>
        </form>
    </div>
<br>
    <!-- .once -->
    <div>
        <button @click.once="sayHello">Click btn Hello</button>
        <!-- .once : mean Function sayHello នឹងដំណើរការតែមួយដងប៉ុណ្ណោះ សម្រាប់ Element នោះ។  -->
    </div>
  <br>
    <!-- .enter -->
    <div>
        <p>Search something here ..</p>
        <input type="text" placeholder="Press Enter to search" @keyup.enter="search">
    </div>
</template>

<!-- - event = ព័ត៌មានអំពី Event។
- event.target = Element ដែលបានបង្កើត Event។
- console.log() = បង្ហាញព័ត៌មានក្នុង Browser Console។ -->