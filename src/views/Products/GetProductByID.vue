<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";
import type { Product } from "@/types/product";

const router = useRoute();
const product = ref<Product | null>(null);

const getSinglePro = async () => {
  try {
    const id = router.params.id;
    const response = await axios.get<Product>(
      `https://fakestoreapi.com/products/${id}`,
    );
    product.value = response.data;
  } catch (error) {
    console.log("Get product by ID error", error);
  }
};
onMounted(() => {
  getSinglePro();
});
</script>

<template>
  <h1>Get Product by ID :</h1>
  <div v-if="product">
    <RouterLink to="/products">← Back to Products</RouterLink>
        <h1>{{ product.title }}</h1>
        <img :src="product.image" width="150" alt="" />
        <p>ID: {{ product.id }}</p>
        <p>Price: ${{ product.price }}</p>
        <p>Category: {{ product.category }}</p>
        <p>Description: {{ product.description }}</p>
        <p>Rate: {{ product.rating.rate }} ({{ product.rating.count }} reviews)</p>
  </div>
  <p v-else>Loading...</p>
</template>
