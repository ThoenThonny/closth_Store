<template>
  <div class="product-detail bg-gray-50 min-h-screen py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Loading -->
      <div v-if="loading" class="text-center py-20">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p class="mt-4">កំពុងផ្ទុក... / Loading...</p>
      </div>

      <!-- Product -->
      <div v-else-if="product" class="bg-white rounded-lg shadow-lg overflow-hidden">
        <!-- Breadcrumb -->
        <div class="px-8 py-4 bg-gray-50 border-b">
          <nav class="flex text-sm">
            <router-link to="/" class="text-gray-500 hover:text-primary">ទំព័រដើម / Home</router-link>
            <span class="mx-2 text-gray-400">/</span>
            <router-link to="/products" class="text-gray-500 hover:text-primary">ផលិតផល / Products</router-link>
            <span class="mx-2 text-gray-400">/</span>
            <span class="text-gray-900">{{ product.name }}</span>
          </nav>
        </div>

        <div class="grid md:grid-cols-2 gap-8 p-8">
          <!-- Images -->
          <div>
            <div class="aspect-square bg-gray-200 rounded-lg overflow-hidden mb-4">
              <img 
                :src="selectedImage || product.image_url || 'https://via.placeholder.com/600'" 
                :alt="product.name"
                class="w-full h-full object-cover"
              >
            </div>
            
            <!-- Thumbnail Images -->
            <div v-if="product.images && product.images.length > 0" class="grid grid-cols-4 gap-2">
              <div 
                v-for="image in product.images" 
                :key="image.id"
                @click="selectedImage = image.url"
                :class="['aspect-square bg-gray-200 rounded overflow-hidden cursor-pointer border-2', 
                         selectedImage === image.url ? 'border-primary' : 'border-transparent']"
              >
                <img :src="image.url" :alt="product.name" class="w-full h-full object-cover">
              </div>
            </div>
          </div>

          <!-- Product Info -->
          <div>
            <!-- Badge -->
            <div class="flex gap-2 mb-4">
              <span v-if="product.featured" class="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold">
                ⭐ Featured
              </span>
              <span class="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                {{ product.Category?.name }}
              </span>
            </div>

            <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ product.name }}</h1>
            <p class="text-gray-600 mb-4">{{ product.brand }}</p>

            <!-- Price -->
            <div class="mb-6">
              <span class="text-4xl font-bold text-primary">${{ product.price }}</span>
            </div>

            <!-- Description -->
            <div class="mb-6">
              <h3 class="text-lg font-semibold mb-2">ពិពណ៌នា / Description</h3>
              <p class="text-gray-700 leading-relaxed">{{ product.description || 'No description available.' }}</p>
            </div>

            <!-- Variants -->
            <div v-if="product.variants && product.variants.length > 0" class="mb-6">
              <h3 class="text-lg font-semibold mb-3">ជ្រើសរើស / Select Options</h3>
              
              <!-- Size -->
              <div class="mb-4">
                <label class="block text-sm font-medium mb-2">ទំហំ / Size</label>
                <div class="flex gap-2">
                  <button
                    v-for="size in availableSizes"
                    :key="size"
                    @click="selectedSize = size"
                    :class="['px-4 py-2 border rounded-lg font-medium transition',
                             selectedSize === size 
                               ? 'border-primary bg-primary text-white' 
                               : 'border-gray-300 hover:border-primary']"
                  >
                    {{ size }}
                  </button>
                </div>
              </div>

              <!-- Color -->
              <div class="mb-4">
                <label class="block text-sm font-medium mb-2">ពណ៌ / Color</label>
                <div class="flex gap-2">
                  <button
                    v-for="color in availableColors"
                    :key="color"
                    @click="selectedColor = color"
                    :class="['px-4 py-2 border rounded-lg font-medium transition',
                             selectedColor === color 
                               ? 'border-primary bg-primary text-white' 
                               : 'border-gray-300 hover:border-primary']"
                  >
                    {{ color }}
                  </button>
                </div>
              </div>

              <!-- Stock Info -->
              <div v-if="selectedVariant" class="mb-4">
                <p v-if="selectedVariant.stock > 0" class="text-green-600 font-medium">
                  ✅ មាននៅក្នុងស្តុក: {{ selectedVariant.stock }} items
                </p>
                <p v-else class="text-red-600 font-medium">
                  ❌ អស់ស្តុក / Out of stock
                </p>
              </div>
            </div>

            <!-- Quantity -->
            <div class="mb-6">
              <label class="block text-sm font-medium mb-2">បរិមាណ / Quantity</label>
              <div class="flex items-center gap-3">
                <button 
                  @click="quantity = Math.max(1, quantity - 1)"
                  class="w-10 h-10 rounded-lg border border-gray-300 hover:border-primary flex items-center justify-center"
                >
                  -
                </button>
                <input 
                  v-model.number="quantity" 
                  type="number" 
                  min="1"
                  :max="selectedVariant?.stock || 99"
                  class="w-20 text-center border border-gray-300 rounded-lg px-3 py-2"
                >
                <button 
                  @click="quantity++"
                  class="w-10 h-10 rounded-lg border border-gray-300 hover:border-primary flex items-center justify-center"
                >
                  +
                </button>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex gap-4 mb-6">
              <button 
                @click="handleAddToCart"
                :disabled="!canAddToCart"
                class="flex-1 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                🛒 បន្ថែមទៅកន្ត្រក / Add to Cart
              </button>
              <button 
                @click="handleAddToWishlist"
                class="px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-white transition"
              >
                ❤️
              </button>
            </div>

            <!-- Additional Info -->
            <div class="border-t pt-6">
              <div class="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span class="text-gray-600">SKU:</span>
                  <span class="font-medium ml-2">#{{ product.id }}</span>
                </div>
                <div>
                  <span class="text-gray-600">Gender:</span>
                  <span class="font-medium ml-2">{{ product.gender || 'Unisex' }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Reviews Section -->
        <div class="border-t p-8">
          <h2 class="text-2xl font-bold mb-6">វាយតម្លៃ / Reviews</h2>
          
          <!-- Review Form -->
          <div v-if="isAuthenticated" class="bg-gray-50 p-6 rounded-lg mb-6">
            <h3 class="font-semibold mb-4">សរសេរមតិយោបល់ / Write a Review</h3>
            <form @submit.prevent="submitReview">
              <div class="mb-4">
                <label class="block text-sm font-medium mb-2">ពិន្ទុ / Rating</label>
                <div class="flex gap-2">
                  <button 
                    v-for="star in 5" 
                    :key="star"
                    type="button"
                    @click="reviewForm.rating = star"
                    class="text-2xl"
                  >
                    {{ star <= reviewForm.rating ? '⭐' : '☆' }}
                  </button>
                </div>
              </div>
              <div class="mb-4">
                <label class="block text-sm font-medium mb-2">មតិយោបល់ / Comment</label>
                <textarea 
                  v-model="reviewForm.comment"
                  rows="3"
                  class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                  placeholder="សរសេរមតិយោបល់របស់អ្នក..."
                ></textarea>
              </div>
              <button type="submit" class="btn-primary">
                បញ្ជូន / Submit Review
              </button>
            </form>
          </div>

          <!-- Reviews List -->
          <div class="space-y-4">
            <div v-for="review in reviews" :key="review.id" class="border-b pb-4">
              <div class="flex items-center justify-between mb-2">
                <div>
                  <p class="font-semibold">{{ review.User?.name }}</p>
                  <div class="flex text-yellow-400">
                    <span v-for="star in review.rating" :key="star">⭐</span>
                  </div>
                </div>
                <span class="text-sm text-gray-500">{{ formatDate(review.created_at) }}</span>
              </div>
              <p class="text-gray-700">{{ review.comment }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../store/auth';
import { useCartStore } from '../store/cart';
import api from '../api';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const cartStore = useCartStore();

const loading = ref(true);
const product = ref(null);
const selectedImage = ref('');
const selectedSize = ref('');
const selectedColor = ref('');
const quantity = ref(1);
const reviews = ref([]);
const reviewForm = ref({
  rating: 5,
  comment: ''
});

const isAuthenticated = computed(() => authStore.isAuthenticated);

const availableSizes = computed(() => {
  if (!product.value?.variants) return [];
  return [...new Set(product.value.variants.map(v => v.size))].filter(Boolean);
});

const availableColors = computed(() => {
  if (!product.value?.variants) return [];
  return [...new Set(product.value.variants.map(v => v.color))].filter(Boolean);
});

const selectedVariant = computed(() => {
  if (!product.value?.variants) return null;
  return product.value.variants.find(v => 
    v.size === selectedSize.value && v.color === selectedColor.value
  );
});

const canAddToCart = computed(() => {
  if (!product.value?.variants || product.value.variants.length === 0) return true;
  return selectedVariant.value && selectedVariant.value.stock > 0;
});

onMounted(async () => {
  await fetchProduct();
  await fetchReviews();
});

const fetchProduct = async () => {
  try {
    loading.value = true;
    const response = await api.products.getById(route.params.id);
    product.value = response.data.data;
    
    // Set defaults
    if (product.value.images && product.value.images.length > 0) {
      selectedImage.value = product.value.images[0].url;
    }
    if (availableSizes.value.length > 0) {
      selectedSize.value = availableSizes.value[0];
    }
    if (availableColors.value.length > 0) {
      selectedColor.value = availableColors.value[0];
    }
  } catch (error) {
    console.error('Failed to fetch product:', error);
  } finally {
    loading.value = false;
  }
};

const fetchReviews = async () => {
  try {
    const response = await api.reviews.getByProduct(route.params.id);
    reviews.value = response.data.data.reviews;
  } catch (error) {
    console.error('Failed to fetch reviews:', error);
  }
};

const handleAddToCart = async () => {
  if (!isAuthenticated.value) {
    alert('សូមចូលគណនីជាមុនសិន / Please login first');
    router.push({ name: 'login', query: { redirect: route.fullPath } });
    return;
  }

  if (!canAddToCart.value) {
    alert('❌ សូមជ្រើសរើស variant ដែលមាននៅក្នុងស្តុក');
    return;
  }

  try {
    const variantId = selectedVariant.value?.id || product.value.variants[0]?.id;
    await cartStore.addToCart(variantId, quantity.value);
    alert('✅ បានបន្ថែមទៅកន្ត្រក! / Added to cart!');
  } catch (error) {
    alert('❌ បរាជ័យ! / Failed!');
  }
};

const handleAddToWishlist = async () => {
  if (!isAuthenticated.value) {
    alert('សូមចូលគណនីជាមុនសិន / Please login first');
    router.push({ name: 'login', query: { redirect: route.fullPath } });
    return;
  }

  try {
    await api.wishlist.add(product.value.id);
    alert('✅ បានបន្ថែមទៅបញ្ជីចង់បាន! / Added to wishlist!');
  } catch (error) {
    alert(error.response?.data?.message || '❌ បរាជ័យ!');
  }
};

const submitReview = async () => {
  try {
    await api.reviews.create(route.params.id, reviewForm.value);
    alert('✅ បានបញ្ជូនមតិយោបល់! / Review submitted!');
    reviewForm.value = { rating: 5, comment: '' };
    await fetchReviews();
  } catch (error) {
    alert(error.response?.data?.message || '❌ បរាជ័យ!');
  }
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('km-KH');
};
</script>