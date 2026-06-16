<template>
  <div class="products-page min-h-screen">
    <!-- Hero Section -->
    <section class="hero-section relative overflow-hidden bg-gradient-to-r from-pink-100 via-pink-50 to-rose-50 py-16 md:py-24">
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-pink-200 rounded-full opacity-20 blur-3xl"></div>
        <div class="absolute -bottom-32 -left-32 w-96 h-96 bg-rose-200 rounded-full opacity-20 blur-3xl"></div>
      </div>
      
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 animate-fade-in-up">
            <span class="block">Discover Our</span>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">
              Beautiful Collection
            </span>
          </h1>
          <p class="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8 animate-fade-in-up animation-delay-300">
            Find the perfect products for you and your loved one. Quality, style, and comfort in every piece.
          </p>
          <div class="animate-fade-in-up animation-delay-600">
            <div class="inline-flex items-center px-4 py-2 bg-white rounded-full shadow-lg mb-8">
              <span class="text-sm font-medium text-gray-700">✨ Premium Quality</span>
              <span class="mx-2 text-gray-300">•</span>
              <span class="text-sm font-medium text-gray-700">💝 Perfect for Couples</span>
              <span class="mx-2 text-gray-300">•</span>
              <span class="text-sm font-medium text-gray-700">🚚 Fast Shipping</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Wave Divider -->
      <div class="absolute bottom-0 left-0 right-0 transform translate-y-1">
        <svg class="w-full h-12 md:h-20 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39 56.44c58-10.79 114.16-30.13 172-41.86 82.39-16.72 168.19-17.73 250.45-.39C823.78 31 906.67 72 985.66 92.83c70.05 18.48 146.53 26.09 214.34 3V0H0v27.35a600.21 600.21 0 00321.39 29.09z" fill="currentColor"></path>
        </svg>
      </div>
    </section>

    <!-- Main Content -->
    <section class="py-12 md:py-16 bg-white">
      <div class="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col lg:flex-row gap-8">
          <!-- Sidebar Filters -->
          <aside class="lg:w-72 animate-slide-in-left">
            <!-- Search Box -->
            <div class="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 mb-6 shadow-lg border border-pink-100">
              <div class="relative">
                <input 
                  v-model="filters.search" 
                  @input="applyFilters"
                  type="text" 
                  placeholder="Search products..."
                  class="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:ring-2 focus:ring-pink-200 focus:outline-none transition-all duration-300"
                >
                <svg class="absolute left-4 top-3.5 w-5 h-5 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <!-- Categories -->
            <div class="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
              <h3 class="text-lg font-bold text-gray-900 mb-4 pb-3 border-b border-gray-100">Categories</h3>
              <div class="space-y-2">
                <button 
                  v-for="category in categories" 
                  :key="category.id"
                  @click="toggleCategory(category.id)"
                  :class="[
                    'w-full text-left px-4 py-3 rounded-lg transition-all duration-300 flex items-center justify-between group',
                    filters.category === category.id 
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg transform -translate-x-1' 
                      : 'hover:bg-pink-50 hover:pl-5'
                  ]"
                >
                  <span class="font-medium">{{ category.name }}</span>
                  <span v-if="filters.category === category.id" class="text-sm opacity-90">✓</span>
                </button>
                <button 
                  @click="toggleCategory('')"
                  :class="[
                    'w-full text-left px-4 py-3 rounded-lg transition-all duration-300 flex items-center justify-between group',
                    filters.category === '' 
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg transform -translate-x-1' 
                      : 'hover:bg-pink-50 hover:pl-5'
                  ]"
                >
                  <span class="font-medium">All Categories</span>
                </button>
              </div>
            </div>

            <!-- Price Range -->
            <div class="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
              <h3 class="text-lg font-bold text-gray-900 mb-4 pb-3 border-b border-gray-100">Price Range</h3>
              <div class="space-y-4">
                <div>
                  <label class="text-sm font-medium text-gray-600 block mb-2">Minimum Price</label>
                  <div class="relative">
                    <span class="absolute left-3 top-3 text-gray-400">$</span>
                    <input 
                      type="number" 
                      v-model="filters.minprice" 
                      @input="applyFilters"
                      placeholder="0"
                      class="w-full pl-8 pr-4 py-3 rounded-xl border-2 border-pink-100 focus:border-pink-400 focus:ring-2 focus:ring-pink-200 focus:outline-none transition-all duration-300"
                    >
                  </div>
                </div>
                <div>
                  <label class="text-sm font-medium text-gray-600 block mb-2">Maximum Price</label>
                  <div class="relative">
                    <span class="absolute left-3 top-3 text-gray-400">$</span>
                    <input 
                      type="number" 
                      v-model="filters.maxprice" 
                      @input="applyFilters"
                      placeholder="1000"
                      class="w-full pl-8 pr-4 py-3 rounded-xl border-2 border-pink-100 focus:border-pink-400 focus:ring-2 focus:ring-pink-200 focus:outline-none transition-all duration-300"
                    >
                  </div>
                </div>
              </div>
            </div>

            <!-- Gender -->
            <div class="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h3 class="text-lg font-bold text-gray-900 mb-4 pb-3 border-b border-gray-100">Gender</h3>
              <div class="grid grid-cols-2 gap-2">
                <button 
                  v-for="gender in genderOptions" 
                  :key="gender.value"
                  @click="toggleGender(gender.value)"
                  :class="[
                    'px-4 py-3 rounded-xl transition-all duration-300 text-center group',
                    filters.gender === gender.value 
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg' 
                      : 'bg-gray-50 hover:bg-pink-50 hover:shadow-md'
                  ]"
                >
                  <div class="flex flex-col items-center">
                    <span class="text-xl mb-1">{{ gender.icon }}</span>
                    <span class="text-sm font-medium">{{ gender.label }}</span>
                  </div>
                </button>
              </div>
            </div>

            <!-- Clear Filters -->
            <button 
              @click="clearFilters"
              class="w-full mt-6 px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-50 hover:from-gray-200 hover:to-gray-100 text-gray-700 font-semibold rounded-xl shadow border border-gray-200 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Clear All Filters
            </button>
          </aside>

          <!-- Products Grid -->
          <main class="flex-1 animate-slide-in-right">
            <!-- Results Header -->
            <div class="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
              <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 class="text-2xl font-bold text-gray-900">Our Collection</h2>
                  <p class="text-gray-600 mt-1">
                    Found <span class="font-bold text-pink-600">{{ products.length }}</span> products
                  </p>
                </div>
                <div class="flex items-center gap-4">
                  <div class="flex items-center gap-2">
                    <span class="text-sm text-gray-600">Sort by:</span>
                    <select 
                      v-model="filters.sort" 
                      @change="applyFilters"
                      class="px-3 py-2 rounded-lg border-2 border-pink-100 focus:border-pink-400 focus:ring-2 focus:ring-pink-200 focus:outline-none transition-all duration-300"
                    >
                      <option value="newest">Newest First</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="popular">Most Popular</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <!-- Loading State -->
            <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div v-for="n in 6" :key="n" class="animate-pulse">
                <div class="bg-gray-200 rounded-2xl aspect-square mb-4"></div>
                <div class="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div class="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>

            <!-- Products Grid -->
            <div v-else-if="products.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div 
                v-for="product in products" 
                :key="product.id"
                class="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2"
                @click="goToProduct(product.id)"
              >
                <div class="relative aspect-square overflow-hidden bg-gradient-to-br from-pink-50 to-rose-50">
                  <img 
                    :src="getProductImage(product)" 
                    :alt="product.name"
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    @error="handleImageError"
                  />
                  <div class="absolute top-4 right-4">
                    <span v-if="product.featured" class="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      ⭐ Featured
                    </span>
                  </div>
                  <div class="absolute bottom-4 left-4">
                    <span v-if="product.gender" class="text-xs font-medium px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-gray-700 shadow">
                      {{ formatGender(product.gender) }}
                    </span>
                  </div>
                  <div class="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div class="p-6">
                  <div class="flex justify-between items-start mb-2">
                    <h3 class="font-bold text-lg text-gray-900 group-hover:text-pink-600 transition-colors duration-300 truncate">
                      {{ product.name }}
                    </h3>
                    <div v-if="product.brand" class="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {{ product.brand }}
                    </div>
                  </div>
                  <p class="text-gray-600 text-sm mb-4 line-clamp-2">
                    {{ product.description || 'Premium quality product for couples' }}
                  </p>
                  <div class="flex items-center justify-between">
                    <div>
                      <span class="text-2xl font-bold text-gray-900">${{ formatPrice(product.price) }}</span>
                      <div v-if="product.Category" class="text-xs text-gray-500 mt-1 flex items-center gap-1">
                        <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                        </svg>
                        {{ product.Category.name }}
                      </div>
                    </div>
                    <button 
                      @click.stop="quickAddToCart(product)" 
                      class="group/btn bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg hover:shadow-xl"
                    >
                      <svg class="w-4 h-4 group-hover/btn:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- No Results -->
            <div v-else class="text-center py-20 bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl">
              <div class="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-pink-200 to-rose-200 rounded-full mb-6">
                <span class="text-4xl">😔</span>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">No Products Found</h3>
              <p class="text-gray-600 mb-8 max-w-md mx-auto">
                We couldn't find any products matching your criteria. Try adjusting your filters.
              </p>
              <button 
                @click="clearFilters"
                class="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-xl hover:shadow-pink-200 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Reset Filters
              </button>
            </div>

            <!-- Load More Button (Optional) -->
            <div v-if="products.length > 0 && products.length % 9 === 0" class="text-center mt-12">
              <button 
                @click="loadMore"
                class="inline-flex items-center gap-2 bg-gradient-to-r from-gray-100 to-gray-50 hover:from-gray-200 hover:to-gray-100 text-gray-700 px-8 py-4 rounded-xl font-semibold border border-gray-200 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg"
              >
                Load More Products
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </main>
        </div>
      </div>
    </section>

    <!-- CTA Banner -->
    <section class="py-12 md:py-16 bg-gradient-to-r from-pink-500 to-rose-500">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-2xl md:text-3xl font-bold text-white mb-4">
          Can't Find What You're Looking For?
        </h2>
        <p class="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
          Contact our style consultants for personalized recommendations
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link 
            to="/contact" 
            class="bg-white text-pink-600 px-8 py-3 rounded-xl font-bold hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Contact Us
          </router-link>
          <router-link 
            to="/collections" 
            class="bg-transparent border-2 border-white text-white px-8 py-3 rounded-xl font-bold hover:bg-white/10 transition-all duration-300"
          >
            Browse Collections
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useProductStore } from '../store/product';
import { useCartStore } from '../store/cart';
import { useAuthStore } from '../store/auth';
import api from '../api';

const router = useRouter();
const route = useRoute();
const productStore = useProductStore();
const cartStore = useCartStore();
const authStore = useAuthStore();

const loading = ref(true);
const filters = ref({
  category: route.query.category || '',
  search: '',
  minprice: '',
  maxprice: '',
  gender: '',
  sort: 'newest'
});

const genderOptions = [
  { value: 'men', label: 'Men', icon: '👨' },
  { value: 'women', label: 'Women', icon: '👩' },
  { value: 'unisex', label: 'Unisex', icon: '👫' },
  { value: '', label: 'All', icon: '👥' }
];

const products = computed(() => {
  let filtered = [...productStore.products];
  
  // Apply search filter
  if (filters.value.search) {
    const searchLower = filters.value.search.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(searchLower) || 
      (p.description && p.description.toLowerCase().includes(searchLower)) ||
      (p.brand && p.brand.toLowerCase().includes(searchLower))
    );
  }
  
  // Apply category filter
  if (filters.value.category) {
    filtered = filtered.filter(p => p.category_id == filters.value.category);
  }
  
  // Apply price filters
  if (filters.value.minprice) {
    filtered = filtered.filter(p => parseFloat(p.price) >= parseFloat(filters.value.minprice));
  }
  if (filters.value.maxprice) {
    filtered = filtered.filter(p => parseFloat(p.price) <= parseFloat(filters.value.maxprice));
  }
  
  // Apply gender filter
  if (filters.value.gender) {
    filtered = filtered.filter(p => p.gender === filters.value.gender);
  }
  
  // Apply sorting
  switch (filters.value.sort) {
    case 'price-low':
      filtered.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
      break;
    case 'price-high':
      filtered.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
      break;
    case 'newest':
      filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      break;
    case 'popular':
      filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      break;
  }
  
  return filtered;
});

const categories = computed(() => productStore.categories);

onMounted(async () => {
  await productStore.fetchCategories();
  await applyFilters();
});

watch(() => route.query, (newQuery) => {
  if (newQuery.category) {
    filters.value.category = newQuery.category;
    applyFilters();
  }
});

const applyFilters = async () => {
  loading.value = true;
  try {
    await productStore.fetchProducts();
  } finally {
    loading.value = false;
  }
};

const clearFilters = () => {
  filters.value = {
    category: '',
    search: '',
    minprice: '',
    maxprice: '',
    gender: '',
    sort: 'newest'
  };
  applyFilters();
};

const toggleCategory = (categoryId) => {
  filters.value.category = categoryId;
  applyFilters();
};

const toggleGender = (genderValue) => {
  filters.value.gender = genderValue;
  applyFilters();
};

const loadMore = () => {
  // Implement pagination logic here
  console.log('Load more products');
};

const goToProduct = (id) => {
  router.push(`/products/${id}`);
};

// Products.vue - quickAddToCart (កូដដូចគ្នា)
const quickAddToCart = async (product) => {
  if (!authStore.isAuthenticated) {
    router.push('/login');
    return;
  }

  try {
    let variantId = product.variants?.[0]?.id;

    if (!variantId) {
      const res = await api.variants.getByProduct(product.id);
      const variants = res.data?.data || res.data || [];
      variantId = variants[0]?.id;
    }

    if (!variantId) {
      router.push(`/products/${product.id}`);
      return;
    }

    await cartStore.addToCart(variantId, 1);

    window.dispatchEvent(new CustomEvent('cart-notification', {
      detail: { type: 'success', message: 'បានបន្ថែមទៅកន្ត្រក!', productName: product.name }
    }));

  } catch (error) {
    console.error('Failed to add to cart:', error);
    window.dispatchEvent(new CustomEvent('cart-notification', {
      detail: { type: 'error', message: 'បន្ថែមមិនបានទេ!', productName: product.name }
    }));
  }
};

const getProductImage = (product) => {
  if (product.images && product.images.length > 0) {
    const mainImage = product.images.find(img => img.isMain === true);
    if (mainImage && mainImage.url) {
      return mainImage.url;
    }
    if (product.images[0].url) {
      return product.images[0].url;
    }
  }

  if (product.image_url) {
    return product.image_url;
  }

  const category = product.Category?.name || '';
  const placeholders = {
    'Sneakers': 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=800&fit=crop',
    'Clothing': 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=800&fit=crop',
    'Accessories': 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=800&fit=crop',
    'Jewelry': 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=800&fit=crop'
  };

  for (const [key, url] of Object.entries(placeholders)) {
    if (category.toLowerCase().includes(key.toLowerCase())) {
      return url;
    }
  }

  return 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=800&fit=crop';
};

const handleImageError = (event) => {
  event.target.src = 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=800&fit=crop';
};

const formatPrice = (price) => {
  if (!price) return '0.00';
  return parseFloat(price).toFixed(2);
};

const formatGender = (gender) => {
  const genderMap = {
    'unisex': 'Unisex',
    'male': 'Men',
    'female': 'Women',
    'men': 'Men',
    'women': 'Women'
  };
  return genderMap[gender.toLowerCase()] || gender;
};
</script>

<style scoped>
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-in-left {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slide-in-right {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-fade-in-up {
  animation: fade-in-up 0.8s ease-out forwards;
}

.animate-slide-in-left {
  animation: slide-in-left 0.6s ease-out forwards;
}

.animate-slide-in-right {
  animation: slide-in-right 0.6s ease-out forwards;
}

.animation-delay-300 {
  animation-delay: 300ms;
}

.animation-delay-600 {
  animation-delay: 600ms;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Custom scrollbar for select elements */
select::-webkit-scrollbar {
  width: 8px;
}

select::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

select::-webkit-scrollbar-thumb {
  background: #f472b6;
  border-radius: 4px;
}

select::-webkit-scrollbar-thumb:hover {
  background: #db2777;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .hero-section {
    padding-top: 80px;
    padding-bottom: 100px;
  }
  
  .hero-section h1 {
    font-size: 2.5rem;
  }
}
</style>