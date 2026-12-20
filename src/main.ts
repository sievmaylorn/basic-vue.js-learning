import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import GlobalRegistration from './components/Components In-Depth/ComponentRegistration/GlobalRegistration.vue'

const app = createApp(App)

app.use(router)

// Global Registration
app.component('GlobalRegistration', GlobalRegistration)

app.mount('#app')