<template>
  <nav class="bg-white/95 backdrop-blur-md shadow-md sticky top-0 z-50 border-b border-gray-100">
    <div class=" w-full mx-auto px-4 sm:px-6 lg:px-14">
      <div class="flex  items-center justify-between h-16">
        <!-- Left: Desktop Menu -->
        <div class="hidden lg:flex gap-5  items-center space-x-10">
          <router-link 
            to="/" 
            class="text-gray-800  hover:text-pink-500 font-medium text-xl transition-colors duration-200"
          >
            Home
          </router-link>
          <router-link 
            to="/products" 
            class="text-gray-800 hover:text-pink-500 font-medium text-xl transition-colors duration-200"
          >
            Products
          </router-link>
          <router-link 
            to="/about" 
            class="text-gray-800 hover:text-pink-500 font-medium text-xl transition-colors duration-200"
          >
            About
          </router-link>
          <router-link 
            to="/contact" 
            class="text-gray-800 hover:text-pink-500 font-medium text-xl transition-colors duration-200"
          >
            Contact
          </router-link>
        </div>

        <!-- Center: Logo -->
        <div class="flex-shrink-0 flex items-center">
          <router-link to="/" class="flex items-center space-x-3 group">
           
            <i class="text-3xl font-bold text-black tracking-tight">Couple Store</i>
          </router-link>
        </div>

        <!-- Right: Actions -->
        <div class="flex items-center space-x-6">
          <!-- Cart -->
          <router-link to="/cart" class="relative group">
            <div class="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <svg class="h-6 w-6 text-gray-700 group-hover:text-primary transition-colors" 
                   fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <transition name="fade">
              <span v-if="cartCount > 0" 
                    class="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-lg animate-pulse">
                {{ cartCount }}
              </span>
            </transition>
          </router-link>

          <!-- User Menu (Authenticated) -->
          <div v-if="isAuthenticated" class="relative">
            <button 
              @click="showUserMenu = !showUserMenu"
              class="flex items-center space-x-3 hover:bg-gray-100 rounded-xl px-3 py-2 transition-all duration-200 group"
            >
              <div class="w-9 h-9 bg-gradient-to-br from-primary to-pink-500 rounded-full flex items-center justify-center text-white font-semibold shadow-md">
                {{ user?.name?.charAt(0).toUpperCase() || 'U' }}
              </div>
              <span class="hidden md:block text-gray-700 font-medium group-hover:text-pink-500 transition-colors">
                {{ user?.name?.split(' ')[0] || 'User' }}
              </span>
              <svg class="h-4 w-4 text-gray-500" :class="{ 'rotate-180': showUserMenu }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <!-- Dropdown Menu -->
            <transition name="slide-fade">
              <div v-if="showUserMenu" 
                   class="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div class="py-2">
                  <router-link to="/profile" @click="showUserMenu = false"
                    class="flex items-center px-4 py-3 text-gray-800 hover:bg-gray-50 transition-colors">
                    <svg class="h-5 w-5 mr-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Profile
                  </router-link>
                  <router-link to="/orders" @click="showUserMenu = false"
                    class="flex items-center px-4 py-3 text-gray-800 hover:bg-gray-50 transition-colors">
                    <svg class="h-5 w-5 mr-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    My Orders
                  </router-link>
                  <router-link to="/wishlist" @click="showUserMenu = false"
                    class="flex items-center px-4 py-3 text-gray-800 hover:bg-gray-50 transition-colors">
                    <svg class="h-5 w-5 mr-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    Wishlist
                  </router-link>
                  <router-link v-if="isAdmin" to="/admin" @click="showUserMenu = false"
                    class="flex items-center px-4 py-3 text-purple-600 hover:bg-purple-50 font-medium transition-colors">
                   
                    Admin Dashboard
                  </router-link>
                  <hr class="my-2 border-gray-200">
                  <button @click="handleLogout" 
                    class="w-full flex items-center px-4 py-3 text-red-600 hover:bg-red-50 transition-colors font-medium">
                    <svg class="h-5 w-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </button>
                </div>
              </div>
            </transition>
          </div>

          <!-- Login / Register -->
          <div v-else class="hidden sm:flex items-center space-x-4">
            <router-link to="/login" 
              class="text-gray-700 hover:text-pink-500 font-medium transition-colors">
              Login
            </router-link>
            <span class="text-gray-300">|</span>
            <router-link to="/register" 
              class="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-5 py-2.5 rounded-xl transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Register
            </router-link>
          </div>

          <!-- Mobile Menu Button -->
          <button @click="showMobileMenu = !showMobileMenu" class="lg:hidden p-2">
            <svg class="h-7 w-7 text-gray-700" :class="{ 'hidden': showMobileMenu }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg class="h-7 w-7 text-gray-700" :class="{ 'hidden': !showMobileMenu }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu (Slide Down) -->
      <transition name="slide-down">
        <div v-if="showMobileMenu" class="lg:hidden bg-white border-t border-gray-100">
          <div class="px-4 pt-4 pb-6 space-y-3">
            <router-link to="/" @click="showMobileMenu = false"
              class="block py-3 text-lg font-medium text-gray-800 hover:text-primary transition-colors">
             Home
            </router-link>
            <router-link to="/products" @click="showMobileMenu = false"
              class="block py-3 text-lg font-medium text-gray-800 hover:text-primary transition-colors">
              Products
            </router-link>
            <router-link to="/about" @click="showMobileMenu = false"
              class="block py-3 text-lg font-medium text-gray-800 hover:text-primary transition-colors">
              About
            </router-link>
            <router-link to="/contact" @click="showMobileMenu = false"
              class="block py-3 text-lg font-medium text-gray-800 hover:text-primary transition-colors">
               Contact
            </router-link>

            <!-- Mobile Auth Buttons -->
            <div v-if="!isAuthenticated" class="pt-6 flex flex-col space-y-3">
              <router-link to="/login" @click="showMobileMenu = false"
                class="text-center bg-primary text-white py-3 rounded-xl font-medium hover:bg-primary/90 transition-all">
                Login
              </router-link>
              <router-link to="/register" @click="showMobileMenu = false"
                class="text-center border-2 border-primary text-primary py-3 rounded-xl font-medium hover:bg-primary hover:text-white transition-all">
                Register
              </router-link>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'
import { useCartStore } from '../store/cart'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const showUserMenu = ref(false)
const showMobileMenu = ref(false)

const isAuthenticated = computed(() => authStore.isAuthenticated)
const isAdmin = computed(() => authStore.isAdmin)
const user = computed(() => authStore.user)
const cartCount = computed(() => cartStore.itemCount)

const handleLogout = () => {
  authStore.logout()
  showUserMenu.value = false
  showMobileMenu.value = false
  router.push('/')
}

// Close menus when clicking outside
const closeMenus = () => {
  showUserMenu.value = false
  showMobileMenu.value = false
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.slide-fade-enter-active, .slide-fade-leave-active {
  transition: all 0.3s ease;
}
.slide-fade-enter-from, .slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.slide-down-enter-active, .slide-down-leave-active {
  transition: all 0.3s ease;
}
.slide-down-enter-from, .slide-down-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>