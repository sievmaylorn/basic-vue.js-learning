<script setup lang="ts">
import TemplateSyntax1 from './components/Essentials/Templateyntax/TemplateSyntax1.vue';

// 

import TemplateSyntax2 from './components/Essentials/Templateyntax/TemplateSyntax2.vue';
import ReactivityFun1  from './components/Essentials/ReactivityFundamental/ReactivityFun1.vue'
import ReactivityFun2 from './components/Essentials/ReactivityFundamental/ReactivityFun2.vue';

import Computed1 from './components/Essentials/Computed/Computed1.vue';
import ClassBinding from './components/Essentials/ClassAndStyleBinding/ClassBinding.vue';
import StyleBinding from './components/Essentials/ClassAndStyleBinding/StyleBinding.vue';

import VIF from './components/Essentials/ConditionalRendering/VIF.vue';
import ListRendering from './components/Essentials/ListRendering/ListRendering.vue';
import VelseIf from './components/Essentials/ConditionalRendering/VelseIf.vue';

import EventHandling from './components/Essentials/EventHandling/EventHandling1.vue';
import EventHandling2 from './components/Essentials/EventHandling/EventHandling2.vue';
import EventHandlingWithParameter from './components/Essentials/EventHandling/EventHandlingWithParameter.vue';

import EventObject from './components/Essentials/EventHandling/EventObject.vue';
import MethodHandler from './components/Essentials/EventHandling/MethodHandler.vue';
import EventModifiers from './components/Essentials/EventHandling/EventModifiers.vue';

import FormInput from './components/Essentials/ReactivityFundamental/FormInputBindings/FormInput.vue';
import Watch from './components/Essentials/Watchers/Watch.vue';
import DeepWatcher from './components/Essentials/Watchers/DeepWatcher.vue';

import ProductView from './views/Products/ProductView.vue';
import TemplateRefs from './components/Essentials/TemplateRefs/TemplateRefs.vue';
import UseTemplateRef from './components/Essentials/TemplateRefs/useTemplateRef.vue';
import FunctionRef from './components/Essentials/TemplateRefs/Function Ref/FunctionRef.vue';
import OnMounted from './components/Essentials/LifecycleHooks/onMounted.vue';
import LifecyclsHook from './components/Essentials/LifecycleHooks/LifecyclsHook.vue';
import OnUnmounted from './components/Essentials/LifecycleHooks/onUnmounted .vue';
import UserProfile from './components/Components In-Depth/Props/ChildComponent/UserProfile.vue';
import PropsTypescriptInterface from './components/Components In-Depth/Props/PropsTypescriptInterface.vue';
import SubScreen from './components/Sub-Screen/SubScreen.vue';
import ScreenPopup from './components/Screen Popup/ScreenPopup.vue';
import MarketplaceBanner, { type BannerSlide } from './components/MarketplaceBanner.vue';
const handleCta = (slide: BannerSlide) => {
  console.log('Clicked:', slide.ctaLink);
};

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
};

const scrollToBottom = () => {
  window.scrollTo({
    top: document.documentElement.scrollHeight,
    behavior: 'smooth',
  });
};
// import GlobalRegistration from './components/Components In-Depth/ComponentRegistration/GlobalRegistration.vue';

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
    

    <br><hr>
    <h2 :style="{color:'red'}">EventModifiers</h2>
    <EventModifiers/>

    <br>
    <hr>
    <h2 style="color: blueviolet;">FormInput</h2>
    <FormInput/>

    <br>
    <hr>
    <h2 style="color: yellow; font-size: 30px; background-color: black;">Watcher </h2>
    <Watch/>

    <br>
    <hr>
    <h2 style="color: red; font-size: 30; background-color: aquamarine;">DeepWatcher</h2>
    <DeepWatcher/>

    <br>
    <hr>
    <h1>Get API from Product : </h1>
    <!-- <ProductView/> -->

    <!-- Using route with Products -->
         <div>
      <nav>
        <RouterLink to="/products">Products</RouterLink> |
        <RouterLink to="/carts">Carts</RouterLink>
      </nav>
      <RouterView />
    </div>

    <br>
    <hr>
    <TemplateRefs/>

    <br>
    <hr>
    <h1>userTemplateRef for Vue 3.5+</h1>
    <UseTemplateRef/>

    <br>
    <hr>
    <h1>Function Ref</h1>
    <FunctionRef/>

    <br>
    <hr>
    <h1>Lifecycls Hooks</h1>
    <OnMounted/>
    
    <hr>
    <h1>Using onMouted with onBeforeMount</h1>
    <LifecyclsHook/>

    <br>
    <h1>Timer :</h1>
    <OnUnmounted />

    <div>
      <hr>
      <br>
      <h1>ComponentRegistration</h1>
      <GlobalRegistration/>
      

    </div>
    
    <hr><br>
    <div>
      <h1>Props :</h1>
      <UserProfile/>
      <h1>Props with Typescript :</h1>
      <PropsTypescriptInterface name="Jenna" :age=23 email="jenna@gmail.com"/>
    </div>

    <hr><br>
    <div>
      <h1>SubScreen</h1>
      <SubScreen/>

    </div>

    <hr>
    <br>
    <div><h1>ScreenPopup</h1>
      <ScreenPopup/>


    </div>
     
    <h1>MarketplaceBanner Slide</h1>
    <main style="padding: 1.5rem;">
      <MarketplaceBanner :interval-ms="4500" @cta-click="handleCta" />
    </main>

    <div class="scroll-controls">
      <button type="button" @click="scrollToTop">↑ Top</button>
      <button type="button" @click="scrollToBottom">↓ Bottom</button>
    </div>

</template>

<style scoped>
h1{
  color: gray;
}

.scroll-controls {
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  z-index: 1000;
}

.scroll-controls button {
  padding: 0.6rem 1rem;
  border: none;
  border-radius: 8px;
  background-color: #1e293b;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.scroll-controls button:hover {
  background-color: #334155;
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
