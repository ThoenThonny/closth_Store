<template>
  <div id="app" class="min-h-screen flex flex-col">
    <!-- Navbar (always visible) -->
    <Navbar v-if="!isAdminRoute" />

    <!-- Main Content -->
    <main class="flex-1">
      <RouterView />
    </main>

    <!-- Footer (not visible in admin) -->
    <Footer v-if="!isAdminRoute" />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import { useAuthStore } from './store/auth'
import { useCartStore } from './store/cart'
import { useProductStore } from './store/product'

const route = useRoute()
const authStore = useAuthStore()
const cartStore = useCartStore()
const productStore = useProductStore()

// Check if current route is admin
const isAdminRoute = computed(() => route.path.startsWith('/admin'))

onMounted(async () => {
  // Fetch categories on app load (needed for filters)
  await productStore.fetchCategories()

  // If user is authenticated, fetch cart
  if (authStore.isAuthenticated) {
    try {
      await cartStore.fetchCart()
    } catch (error) {
      console.error('Failed to fetch cart:', error)
    }
  }
})
</script>

<style>

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#app {
  
  background-color: #fbf9fb;
}

/* Scrollbar Styling */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}

/* Smooth Scroll */
html {
  scroll-behavior: smooth;
}

/* Selection Color */
::selection {
  background-color: #4F46E5;
  color: white;
}

/* Focus Outline */
*:focus {
  outline: 2px solid #4F46E5;
  outline-offset: 2px;
}

button:focus,
a:focus {
  outline-offset: 2px;
}

/* Custom Animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn 0.3s ease-in-out;
}

/* Loading Spinner */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

/* Transition Classes */
.slide-fade-enter-active {
  transition: all 0.3s ease;
}

.slide-fade-leave-active {
  transition: all 0.2s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateX(10px);
  opacity: 0;
}
</style>