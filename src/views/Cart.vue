<template>
  <div class="cart-page bg-gray-50 min-h-screen py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-3xl font-bold mb-8">🛒 កន្ត្រករបស់ខ្ញុំ / My Cart</h1>

      <!-- Empty Cart -->
      <div v-if="!loading && cartItems.length === 0" class="bg-white rounded-lg shadow-lg p-12 text-center">
        <svg class="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <p class="text-xl text-gray-600 mb-6">កន្ត្រករបស់អ្នកទទេ / Your cart is empty</p>
        <router-link to="/products" class="btn-primary inline-block">
          ទិញឥឡូវ / Start Shopping
        </router-link>
      </div>

      <!-- Cart Items -->
      <div v-else class="grid lg:grid-cols-3 gap-8">
        <!-- Items List -->
        <div class="lg:col-span-2 space-y-4">
          <div 
            v-for="item in cartItems" 
            :key="item.id"
            class="bg-white rounded-lg shadow p-6 flex gap-6"
          >
            <!-- Image -->
            <div class="w-24 h-24 flex-shrink-0">
              <img 
                :src="item.variant?.Product?.image_url || 'https://via.placeholder.com/100'" 
                :alt="item.variant?.Product?.name"
                class="w-full h-full object-cover rounded"
              >
            </div>

            <!-- Info -->
            <div class="flex-1">
              <h3 class="font-semibold text-lg mb-1">{{ item.variant?.Product?.name }}</h3>
              <p class="text-gray-600 text-sm mb-2">{{ item.variant?.Product?.brand }}</p>
              <div class="text-sm text-gray-500">
                <span>Size: {{ item.variant?.size }}</span>
                <span class="mx-2">•</span>
                <span>Color: {{ item.variant?.color }}</span>
              </div>
              <p class="text-primary font-bold text-xl mt-2">${{ item.variant?.Product?.price }}</p>
            </div>

            <!-- Quantity & Actions -->
            <div class="flex flex-col items-end justify-between">
              <button 
                @click="removeItem(item.id)"
                class="text-red-600 hover:text-red-800"
              >
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>

              <div class="flex items-center gap-2 mt-4">
                <button 
                  @click="updateQuantity(item.id, item.quantity - 1)"
                  :disabled="item.quantity <= 1"
                  class="w-8 h-8 border rounded hover:bg-gray-100 disabled:opacity-50"
                >
                  -
                </button>
                <span class="w-12 text-center font-medium">{{ item.quantity }}</span>
                <button 
                  @click="updateQuantity(item.id, item.quantity + 1)"
                  class="w-8 h-8 border rounded hover:bg-gray-100"
                >
                  +
                </button>
              </div>

              <p class="text-lg font-bold mt-2">
                ${{ (item.variant?.Product?.price * item.quantity).toFixed(2) }}
              </p>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-lg shadow-lg p-6 sticky top-24">
            <h2 class="text-xl font-bold mb-6">សង្ខេប / Order Summary</h2>
            
            <div class="space-y-3 mb-6">
              <div class="flex justify-between">
                <span class="text-gray-600">Subtotal</span>
                <span class="font-semibold">${{ cartTotal }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Shipping</span>
                <span class="font-semibold">$0.00</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Tax</span>
                <span class="font-semibold">${{ (cartTotal * 0.1).toFixed(2) }}</span>
              </div>
              <div class="border-t pt-3 flex justify-between text-lg">
                <span class="font-bold">Total</span>
                <span class="font-bold text-primary">
                  ${{ (parseFloat(cartTotal)  + parseFloat(cartTotal) * 0.1).toFixed(2) }}
                </span>
              </div>
            </div>

            <router-link to="/checkout" class="btn-primary w-full block text-center mb-3">
              ទៅទំព័របង់ប្រាក់ / Proceed to Checkout
            </router-link>
            
            <router-link to="/products" class="text-primary text-center block hover:underline">
              បន្តទិញទំនិញ / Continue Shopping
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useCartStore } from '../store/cart';

const cartStore = useCartStore();

const loading = computed(() => false);
const cartItems = computed(() => cartStore.items);
const cartTotal = computed(() => cartStore.total);

onMounted(() => {
  cartStore.fetchCart();
});

const updateQuantity = async (itemId, newQuantity) => {
  if (newQuantity < 1) return;
  await cartStore.updateQuantity(itemId, newQuantity);
};

const removeItem = async (itemId) => {
  if (confirm('តើអ្នកប្រាកដទេថាចង់លុប? / Are you sure?')) {
    await cartStore.removeItem(itemId);
  }
};
</script>