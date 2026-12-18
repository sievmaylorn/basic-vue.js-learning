<script setup lang="ts">
import {ref, onMounted} from "vue"
// - ref៖ ប្រើសម្រាប់បង្កើត Reactive State ដើម្បីឱ្យ Vue ដឹងពេលទិន្នន័យផ្លាស់ប្តូរ។
// - onMounted៖ ប្រើសម្រាប់ដំណើរការកូដនៅពេល Component ត្រូវបានបង្ហាញលើ Page។
// - axios៖ Library សម្រាប់ផ្ញើ Request ទៅ API។
// - Product៖ Import Interface ដែលយើងបានបង្កើតក្នុង src/types/product.ts។
import axios from "axios"

import type { Product } from "@/types/product";
import { getProducts } from "@/services/Products/product.service";

// Store products from API
const products = ref<Product[]>([]);

// // Get products from backend API
// const getProduct = async () =>{
//     try{
//         const respone = await axios.get<Product[]>(
//             "https://fakestoreapi.com/products"
//         )
//         products.value = respone.data

//     }catch(error){
//         console.log("Error Fetching data", error)
//     }
// }

// Run when pag loads
onMounted(()=>{
    getProducts()
})
</script>

<template>
    <div>
        <h1>Product List</h1>
        <div v-for="product in products"::key="product.id">
            <img :src="product.image" width="100" alt="">
            <p>ID : {{ product.id }}</p>
            <h3>Product title : {{ product.title }}</h3>
            <p>Price : {{ product.price }}</p>
            <p>Description : {{ product.description }}</p>
            <p>Category : {{ product.category }}</p>
            <p>Rating : {{ product.rating }}</p>
            <p>Rate: {{ product.rating.rate }}</p>
            <p>Count : {{ product.rating.count }}</p>
        </div>
    </div>

</template>