<script setup lang="ts">
    // .prevent
    function submittedForm(){
        alert(`Form summited with relaoding!`)
        console.log('The form submmited!')
    }

    // .stop
    const parentClick = () => alert('Parent Cliked!')
    const childClick = () => alert('Child Click!')


    // .once
    const claim = () =>{
        alert('Success clicked, Cannot click 2 times!')
    }

    // .self
    const boxClick = ()=> alert('Clicked the box itself!')

    // .capture
    const parentFirst = ()=>{
        alert ('1. parent runs First!')
    }
    const childSecond =()=>{
        alert('2. child run Second')
    }

    // passive
    const handleScroll = () =>{
        console.log('Page is Scrolling ..')
    }
    const onScroll = () =>{
        console.log('Scrolling ..')
    }
     
</script>
<template>
    <!-- .prevent -->
     <p>.prevent</p>
    <form action="" @submit.prevent="submittedForm">
        <button type="submit">Submit</button>
    </form>
<br>
    <!-- .stop -->
     <p>.stop</p>
     <div @click="parentClick" style="padding: 18px; background-color: lightblue;">
        <button v-on:click.stop="childClick">Child  Click</button>
     </div>
<br>
     <!-- .once -->
      <p>.once</p>
     <div>
        <button @click.once="claim">Claim One</button>
     </div>

<br>
     <!-- .self -->
      <div @click.self="boxClick" style="padding: 16px; background: lightgreen;">
             Click this green area
        <button>Clicking me won't trigger the box</button>
     </div>
<br>
     <!-- capture -->
      <div @click.capture="parentFirst" style="padding: 16px; background-color: lightgoldenrodyellow;">
        <button @click="childSecond">Click me</button>
      </div>
<br>

      <!-- .passive -->
       <div @scroll.passive="handleScroll" style="height: 200px; overflow-y: auto;">
        <h2>Scroll</h2>
            <div style="height: 800px;">
                Scroll down to dee content
            </div>
       </div>
        <div @scroll.passive="onScroll" style="height: 80px; overflow-y: scroll; border: 1px solid gray;">
            <p v-for="n in 15" :key="n">Line {{ n }}</p>
        </div>
</template>