import { createApp } from 'vue'
import './style.css'
import App from './App.vue'




import { createPinia } from 'pinia'

import router from './router'


const app = createApp(App)

// Use Pinia for state management
app.use(createPinia())

// Use Vue Router
app.use(router)

// Global Error Handler
app.config.errorHandler = (err, instance, info) => {
  console.error('Global error:', err)
  console.error('Error info:', info)
}

// Global Warning Handler (Development only)
if (import.meta.env.DEV) {
  app.config.warnHandler = (msg, instance, trace) => {
    console.warn('Warning:', msg)
  }
}

// Mount the app
app.mount('#app')
