<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
import TemplateSyntax1 from './components/learning/Templateyntax/TemplateSyntax1.vue';

// 

import TemplateSyntax2 from './components/learning/Templateyntax/TemplateSyntax2.vue';
import ReactivityFun1  from './components/learning/ReactivityFundamental/ReactivityFun1.vue'
import ReactivityFun2 from './components/learning/ReactivityFundamental/ReactivityFun2.vue';

import Computed1 from './components/learning/Computed/Computed1.vue';
import ClassBinding from './components/learning/ClassAndStyleBinding/ClassBinding.vue';
import StyleBinding from './components/learning/ClassAndStyleBinding/StyleBinding.vue';

import VIF from './components/learning/ConditionalRendering/VIF.vue';
import ListRendering from './components/learning/ListRendering/ListRendering.vue';
import VelseIf from './components/learning/ConditionalRendering/VelseIf.vue';

import EventHandling from './components/learning/EventHandling/EventHandling1.vue';
import EventHandling2 from './components/learning/EventHandling/EventHandling2.vue';
import EventHandlingWithParameter from './components/learning/EventHandling/EventHandlingWithParameter.vue';

import EventObject from './components/learning/EventHandling/EventObject.vue';

import MethodHandler from './components/learning/EventHandling/MethodHandler.vue';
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

    <hr>
    <h2>Class Binding</h2>
    <ClassBinding/>

    <hr>
    <h2>Style Binding</h2>
    <StyleBinding/>

    <hr>
    <h2>Conditional Rendering</h2>
    <p>v-if, v-else</p>
    <VIF/>

    <hr>
    <p>v-if, v-else-if, v-else</p>
    <VelseIf/>

    <hr><h2>List Rendering</h2>
    <ListRendering/>

    <hr>
    <h2>Event Handling</h2>
    <EventHandling/>
<br>
    <p>EventHandling2</p>
    <EventHandling2/>

    <br>
    <p>EventHandlingWithParameter</p>
    <EventHandlingWithParameter/>

    <hr>
    <br>
    <h2>EventObject</h2>
    <EventObject/>

    <br>
    <hr>
    <h2>
      MethodHandler
    </h2>
    <MethodHandler/>

    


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
