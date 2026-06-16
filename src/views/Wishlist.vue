<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-8xl mx-auto">
      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">My Wishlist</h1>
          <p class="text-gray-600 mt-1">Save your favorite products for later</p>
        </div>
        <div class="flex items-center gap-4">
          <div class="text-sm text-gray-600">
            <span class="font-semibold text-gray-900">{{ wishlist.length }}</span> items
          </div>
          <button 
            v-if="wishlist.length > 0"
            @click="clearWishlist"
            class="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-all shadow-lg hover:shadow-xl"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
            Clear All
          </button>
        </div>
      </div>

      <!-- Filters & Search -->
      <div class="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Search</label>
            <input 
              v-model="filters.search"
              type="text" 
              placeholder="Search products..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            >
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select 
              v-model="filters.category"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            >
              <option value="">All Categories</option>
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                {{ cat.name }}
              </option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
            <select 
              v-model="sortBy"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            >
              <option value="recent">Recently Added</option>
              <option value="name">Name (A-Z)</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
          <div class="flex items-end">
            <button 
              @click="resetFilters"
              class="w-full px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="bg-white rounded-lg shadow-sm p-12 text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto"></div>
        <p class="text-gray-600 mt-4">Loading wishlist...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="filteredWishlist.length === 0" class="bg-white rounded-lg shadow-sm p-12 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-24 w-24 text-gray-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        <h3 class="text-xl font-semibold text-gray-900 mt-4">Your wishlist is empty</h3>
        <p class="text-gray-600 mt-2">Start adding products you love!</p>
        <button 
          @click="goToProducts"
          class="mt-6 bg-pink-600 hover:bg-pink-700 text-white px-6 py-2 rounded-lg transition-colors inline-flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clip-rule="evenodd" />
          </svg>
          Browse Products
        </button>
      </div>

      <!-- Wishlist Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div 
          v-for="item in filteredWishlist" 
          :key="item.id"
          class="bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
        >
          <!-- Product Image -->
          <div class="relative aspect-square bg-gray-100">
            <img 
              v-if="item.Product?.image_url"
              :src="item.Product.image_url"
              :alt="item.Product?.name"
              class="w-full h-full object-cover"
            >
            <div v-else class="w-full h-full flex items-center justify-center bg-gradient-to-br from-pink-100 to-purple-100">
              <span class="text-4xl font-bold text-pink-300">
                {{ getInitials(item.Product?.name) }}
              </span>
            </div>
            
            <!-- Remove Button (Hover) -->
            <button 
              @click="removeFromWishlist(item.product_id)"
              class="absolute top-2 right-2 bg-white/90 hover:bg-red-500 text-gray-700 hover:text-white p-2 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100"
              title="Remove from wishlist"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </button>

            <!-- Featured Badge -->
            <div v-if="item.Product?.featured" class="absolute top-2 left-2 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Featured
            </div>
          </div>

          <!-- Product Info -->
          <div class="p-4">
            <!-- Category -->
            <div class="flex items-center gap-2 mb-2">
              <span class="text-xs font-medium text-pink-600 bg-pink-50 px-2 py-1 rounded">
                {{ item.Product?.Category?.name || 'Uncategorized' }}
              </span>
              <span v-if="item.Product?.brand" class="text-xs text-gray-500">
                {{ item.Product.brand }}
              </span>
            </div>

            <!-- Product Name -->
            <h3 class="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-pink-600 transition-colors">
              {{ item.Product?.name || 'N/A' }}
            </h3>

            <!-- Price -->
            <div class="flex items-baseline gap-2 mb-4">
              <span class="text-2xl font-bold text-gray-900">
                ${{ item.Product?.price || '0.00' }}
              </span>
            </div>

            <!-- Actions -->
            <div class="flex gap-2">
              <button 
                @click="addToCart(item.Product?.id)"
                class="flex-1 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                </svg>
                Add to Cart
              </button>
              <button 
                @click="viewProduct(item.Product?.id)"
                class="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition-colors"
                title="View Details"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                </svg>
              </button>
            </div>

            <!-- Added Date -->
            <div class="mt-3 text-xs text-gray-500 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
              </svg>
              Added {{ formatDate(item.created_at) }}
            </div>
          </div>
        </div>
      </div>

      <!-- Toast Notification -->
      <div 
        v-if="toast.show" 
        :class="{
          'bg-green-500': toast.type === 'success',
          'bg-red-500': toast.type === 'error',
          'bg-blue-500': toast.type === 'info'
        }"
        class="fixed bottom-4 right-4 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2"
      >
        <span>{{ toast.message }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api';

const router = useRouter();

const wishlist = ref([]);
const categories = ref([]);
const loading = ref(false);
const sortBy = ref('recent');

const filters = ref({
  search: '',
  category: ''
});

const toast = ref({
  show: false,
  message: '',
  type: 'success'
});

// Filtered and sorted wishlist
const filteredWishlist = computed(() => {
  let result = wishlist.value;

  // Apply filters
  if (filters.value.search) {
    const search = filters.value.search.toLowerCase();
    result = result.filter(item => 
      item.Product?.name?.toLowerCase().includes(search) ||
      item.Product?.brand?.toLowerCase().includes(search)
    );
  }

  if (filters.value.category) {
    result = result.filter(item => 
      item.Product?.category_id === parseInt(filters.value.category)
    );
  }

  // Apply sorting
  result = [...result].sort((a, b) => {
    switch (sortBy.value) {
      case 'name':
        return (a.Product?.name || '').localeCompare(b.Product?.name || '');
      case 'price-low':
        return (parseFloat(a.Product?.price) || 0) - (parseFloat(b.Product?.price) || 0);
      case 'price-high':
        return (parseFloat(b.Product?.price) || 0) - (parseFloat(a.Product?.price) || 0);
      case 'recent':
      default:
        return new Date(b.created_at) - new Date(a.created_at);
    }
  });

  return result;
});

// Toast notification
const showToast = (message, type = 'success') => {
  toast.value = { show: true, message, type };
  setTimeout(() => {
    toast.value.show = false;
  }, 3000);
};

// Fetch wishlist
const fetchWishlist = async () => {
  loading.value = true;
  try {
    const response = await api.wishlist.get();
    wishlist.value = response.data.data || [];
    showToast(`${wishlist.value.length} items in wishlist`, 'info');
  } catch (error) {
    console.error('Error fetching wishlist:', error);
    showToast('Failed to load wishlist', 'error');
  } finally {
    loading.value = false;
  }
};

// Fetch categories
const fetchCategories = async () => {
  try {
    const response = await api.categories.getAll();
    categories.value = response.data.data || [];
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
};

// Remove from wishlist
const removeFromWishlist = async (productId) => {
  try {
    await api.wishlist.remove(productId);
    wishlist.value = wishlist.value.filter(item => item.product_id !== productId);
    showToast('Removed from wishlist', 'success');
  } catch (error) {
    console.error('Error removing from wishlist:', error);
    showToast('Failed to remove from wishlist', 'error');
  }
};

// Clear all wishlist
const clearWishlist = async () => {
  if (!confirm('Are you sure you want to clear your entire wishlist?')) return;

  try {
    const removePromises = wishlist.value.map(item => 
      api.wishlist.remove(item.product_id)
    );
    await Promise.all(removePromises);
    wishlist.value = [];
    showToast('Wishlist cleared', 'success');
  } catch (error) {
    console.error('Error clearing wishlist:', error);
    showToast('Failed to clear wishlist', 'error');
  }
};

// Add to cart
const addToCart = async (productId) => {
  try {
    // You'll need to get the variant first or have a default variant
    // For now, showing a placeholder message
    showToast('Please select a variant on the product page', 'info');
    viewProduct(productId);
  } catch (error) {
    console.error('Error adding to cart:', error);
    showToast('Failed to add to cart', 'error');
  }
};

// View product details
const viewProduct = (productId) => {
  router.push(`/products/${productId}`);
};

// Go to products page
const goToProducts = () => {
  router.push('/products');
};

// Reset filters
const resetFilters = () => {
  filters.value = { search: '', category: '' };
  sortBy.value = 'recent';
};

// Get product name initials
const getInitials = (name) => {
  if (!name) return '?';
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

// Format date
const formatDate = (dateString) => {
  if (!dateString) return 'Recently';
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

onMounted(() => {
  fetchCategories();
  fetchWishlist();
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>