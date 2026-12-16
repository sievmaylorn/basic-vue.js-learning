<template>
  <div>
    <h1>My name is : {{ name }}</h1>
    <p class="age">I'm {{ age }} year old.</p>
    <p>I live in {{ address }}.</p>
  </div>

  <div>
    <!--1. Text interpolation -->
    <h1>{{ message }}</h1>

    <!-- 2. Attribute binding -->
     <img src="https://i.pinimg.com/736x/6e/25/53/6e25530fb304557a8a9832e90b354269.jpg" alt="message" width="300">

     <!-- 3. Directive -->
      <p v-if="isActive">Status : working</p>
      <ul>
        <li v-for="(item, index) in items" :key="item">
            {{ index + 1 }}.{{ item }}
        </li>
      </ul>

     <div class="k">
         <!-- 4. Event listener -->
       <button v-on:click="increment">Clicked {{ count }}</button>

       <!-- 5. Two-way binding -->
        <input v-model="message" placeholder="Typing here">
     </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const name = "AnMay";
const age = 21;
const address = "Cambodia";

const message = ref<string>("Hello Vue!");
const imageUrl = ref<string>('https://i.pinimg.com/736x/6e/25/53/6e25530fb304557a8a9832e90b354269.jpg')
const isActive = ref<boolean>(true)
const items = ref<string[]>(['A', 'B', 'C', 'D'])
const count = ref<number>(0)

    function increment():void{
        count.value++
    }

</script>

<style scoped>
div {
  color: rgb(218, 14, 48);
}
.age {
  color: blue;
}
.k{
display: flex;
gap: 10px;
}
</style
