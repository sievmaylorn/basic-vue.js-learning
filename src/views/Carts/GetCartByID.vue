<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";
import type { Cart } from "@/types/cart";
const router = useRoute();
const cart = ref<Cart | null>(null);

const getSingleCart = async () => {
  try {
    const id = router.params.id;
    const respone = await axios.get<Cart>(
      `https://fakestoreapi.com/carts/${id}`,
    );
    cart.value = respone.data;
  } catch (error) {
    console.log("Fetching data from Get Cart by ID error ", error);
  }
};
onMounted(() => {
  getSingleCart();
});
</script>

<template>
  <h1>Get Cart By ID :</h1>
  <div v-if="cart">
    <RouterLink to="/carts"> <- Back to Carts</RouterLink>
    <h1>Cart ID : {{ cart.id }}</h1>
    <p>User ID : {{ cart.userId }}</p>
    <p>Date : {{ cart.date }}</p>
    <ul>
      <li v-for="item in cart.products" :key="item.productId">
        Product ID : {{ item.productId }} — Quantity : {{ item.quantity }}
      </li>
    </ul>
  </div>
</template>
