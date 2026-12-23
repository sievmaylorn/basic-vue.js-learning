1. Component Registration មានន័យថា ការចុះឈ្មោះ Component ដើម្បីឱ្យ Vue អាចស្គាល់ និងប្រើប្រាស់ Component នោះនៅក្នុង Application របស់យើង។
=> Vue មានវិធីសាស្ត្រចុះឈ្មោះ Component ចំនួន 2 ប្រភេទ៖
 + Global Registration : មានន័យថា យើងចុះឈ្មោះ Component នៅកម្រិត Application ដើម្បីអាចប្រើវានៅគ្រប់ Component ផ្សេងៗក្នុង App បាន។
Global declare in main.ts and call to use in other file no need to import thier component
ex . 
<script setup lang="ts">
    // No need to import
</script>

<template>
  <MyButton />
</template>


 - Local Registration មានន័យថា Register Component តែនៅក្នុង Component មួយប៉ុណ្ណោះ។
 import thier component to use 
 ex. 
<script setup lang="ts">
import MyButton from './components/MyButton.vue'
</script>

<template>
  <MyButton />
</template>

<!-- --------------------------------------------------------------------------- -->

2. Props (Properties) គឺជាវិធីសាស្ត្រដែលប្រើសម្រាប់បញ្ជូន Data ពី Parent Component ទៅ Child Component។
=> និយាយឱ្យងាយយល់៖
- Parent Component = Component មេ ដែលមាន Data។
- Child Component = Component កូន ដែលទទួល Data ពី Parent។
- Props = ជាមធ្យោបាយសម្រាប់បញ្ជូន Data ពី Parent ទៅ Child។

=> បញ្ជូន Number, Boolean, Array, Object ឬ Variable ➔ ត្រូវតែមាន : 





