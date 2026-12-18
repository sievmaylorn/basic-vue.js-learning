<script setup lang="ts">
    import {ref, onMounted} from 'vue'
    import axios from 'axios'
    import type { Cart } from '@/types/cart';
    import { getCart } from '@/services/Carts/carts.service';

    const carts = ref<Cart[]>([])

    // const getCart = async () =>{
    //     try{
    //         const respone = await axios.get<Cart[]>(
    //             "https://fakestoreapi.com/carts"
    //         )
    //         carts.value = respone.data
    //     }catch(error){
    //         console.log("Fetching error!", error)
    //     }
    // }

    onMounted(()=>{
        getCart()
    })


</script>

<template>
  <div>
    <h1>Cart List from API:</h1>

    <div v-for="cart in carts" :key="cart.id">
      <p>ID Cart : {{ cart.id }}</p>
      <p>User ID : {{ cart.userId }}</p>
      <p>Date : {{ cart.date }}</p>

      <ul>
        <li v-for="pro in cart.products" :key="pro.productId">
          ProductID : {{ pro.productId }} — Quantity : {{ pro.quantity }}
        </li>
      </ul>
      <hr />
    </div>
  </div>
</template>