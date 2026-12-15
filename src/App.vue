<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
import TemplateSyntax1 from './components/learning/Templateyntax/TemplateSyntax1.vue';

// 

import TemplateSyntax2 from './components/learning/Templateyntax/TemplateSyntax2.vue';
import ReactivityFun1  from './components/learning/ReactivityFundamental/ReactivityFun1.vue'
import ReactivityFun2 from './components/learning/ReactivityFundamental/ReactivityFun2.vue';

import Computed1 from './components/learning/Computed/Computed1.vue';
</script>

<template>
  <!-- <header>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />
    </div>
  </header>

  <main>
    <TheWelcome />
  </main> -->

  <!--  -->
    <TemplateSyntax1/>
    <hr>
    <TemplateSyntax2/>
    <hr>
    <p>Reactivity Fundamental :</p>
    <ReactivityFun1/>
    <ReactivityFun2/>

   <hr>
    <p>Computed properties</p>
    <Computed1/>


</template>

<style scoped>
h1{
  color: gray;
}
/* header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
} */
</style>
