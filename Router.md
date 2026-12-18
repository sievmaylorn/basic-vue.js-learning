+ Vue Router គឺជា Library ដែលប្រើសម្រាប់គ្រប់គ្រងការផ្លាស់ប្ដូរ Page នៅក្នុង Vue.js Application។
+ <RouterLink> និង <RouterView /> 
- <RouterLink> គឺជា Component របស់ Vue Router ដែលប្រើសម្រាប់បង្កើត Link ដើម្បី Navigate ពី Page មួយទៅ Page មួយទៀត។
ex. : 
<template>
  <nav>
    <RouterLink to="/">Home</RouterLink> //តេឡេបញ្ជា (ប៊ូតុងប្ដូរប៉ុស្តិ៍)
    <RouterLink to="/about">About</RouterLink>
  </nav>
</template>

- <RouterView /> គឺជា Component ដែលប្រើសម្រាប់បង្ហាញ Component ឬ Page ដែលត្រូវនឹង Route បច្ចុប្បន្ន។
ex. : 
<template>
  <div>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/about">About</RouterLink>
    <hr />
    <RouterView /> //អេក្រង់ទូរទស្សន៍ (កន្លែងបង្ហាញទំព័រ)
  </div>
</template>