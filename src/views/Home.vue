<template>
  <div class="home min-h-screen bg-slate-50 antialiased">
    <!-- Hero Section with Carousel -->
    <section class="hero relative overflow-hidden" aria-label="Welcome Banner">
      <!-- Carousel Container -->
      <div class="relative h-[85vh] md:h-[80vh] lg:h-[90vh] overflow-hidden bg-gray-950">
        <!-- Carousel Images -->
        <div 
          v-for="(image, index) in carouselImages" 
          :key="index"
          class="absolute inset-0 transition-all duration-1000 ease-in-out transform"
          :class="{ 
            'opacity-100 scale-100 z-10': currentCarouselIndex === index, 
            'opacity-0 scale-105 z-0': currentCarouselIndex !== index 
          }"
        >
          <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px] mix-blend-multiply"></div>
          <img 
            :src="image" 
            :alt="'Premium couple fashion styling slide ' + (index + 1)"
            class="w-full h-full object-cover object-center"
            :class="imageLoading ? 'opacity-0' : 'opacity-100 transition-opacity duration-700'"
            @load="handleImageLoad"
            loading="eager"
          />
        </div>

        <!-- Advanced Ambient Gradients -->
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent z-20"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-slate-950/50 via-transparent to-slate-950/50 z-20"></div>

        <!-- Hero Text & CTA Content Area -->
        <div class="relative z-30 h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 max-w-7xl mx-auto">
          <div class="max-w-4xl mx-auto">
            <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 shadow-inner tracking-wide animate-fade-in-up">
              <span class="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse"></span>
              <span class="text-white font-medium text-xs md:text-sm uppercase tracking-widest">The Luxury Couple Collection</span>
            </div>
            
            <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-white tracking-tight mb-6 animate-fade-in-up">
              <span class="block bg-gradient-to-r from-white via-pink-100 to-purple-200 bg-clip-text text-transparent">
                Couple Store
              </span>
              <span class="text-white/90 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-wide mt-3 block font-sans">
                Curated Fashion for Partners
              </span>
            </h1>
            
            <p class="text-base sm:text-lg md:text-xl text-slate-200/90 mb-10 max-w-2xl mx-auto font-normal leading-relaxed animate-fade-in-up animation-delay-300">
              Discover matching high-end silhouettes, synchronized apparel lineups, and accessories designed to celebrate your unique story.
            </p>
            
            <div class="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center items-center animate-fade-in-up animation-delay-600">
              <router-link 
                to="/products" 
                class="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-4 rounded-full font-bold text-base shadow-lg shadow-purple-900/30 inline-flex items-center justify-center min-w-[200px] transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl"
              >
                <span>Explore Catalog</span>
                <svg class="w-5 h-5 ml-2 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </router-link>
              
              <router-link 
                to="/collections" 
                class="group bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-base backdrop-blur-md inline-flex items-center justify-center min-w-[200px] transition-all duration-300 shadow-sm"
              >
                <span>Browse Lookbook</span>
              </router-link>
            </div>
          </div>
        </div>

        <!-- Carousel Minimalist Navigation Sliders -->
        <button 
          @click="prevCarousel"
          class="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 bg-black/20 hover:bg-white text-white hover:text-slate-900 p-3 rounded-full backdrop-blur-sm border border-white/10 hover:border-white transition-all duration-300 group shadow-md"
          aria-label="Previous slide"
        >
          <svg class="w-5 h-5 md:w-6 md:h-6 transform group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button 
          @click="nextCarousel"
          class="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 bg-black/20 hover:bg-white text-white hover:text-slate-900 p-3 rounded-full backdrop-blur-sm border border-white/10 hover:border-white transition-all duration-300 group shadow-md"
          aria-label="Next slide"
        >
          <svg class="w-5 h-5 md:w-6 md:h-6 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <!-- Carousel Linear Indicators -->
        <div class="absolute bottom-10 left-0 right-0 z-30 flex justify-center space-x-2.5">
          <button 
            v-for="(_, index) in carouselImages" 
            :key="index"
            @click="setCarouselIndex(index)"
            class="transition-all duration-300 h-1 rounded-full"
            :class="currentCarouselIndex === index ? 'bg-white w-12 shadow-sm' : 'bg-white/30 hover:bg-white/50 w-3'"
            :aria-label="'Go to slide ' + (index + 1)"
          ></button>
        </div>

        <!-- Downward Dynamic Scroll Hint -->
        <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 animate-bounce hidden lg:block opacity-60">
          <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>

      <!-- Fluid Curvature Wave Section Divider -->
      <div class="absolute bottom-0 left-0 right-0 z-20 pointer-events-none transform translate-y-0.5">
        <svg class="w-full h-10 md:h-14 lg:h-20 text-slate-50" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0 0v46.29c47.79 22.2 103.59 32.17 158 28 70.36-5.37 136.33-33.31 206.8-37.5 73.84-4.36 147.54 16.88 218.2 35.26 69.27 18 138.3 24.88 209.4 13.08 36.15-6 69.85-17.84 104.45-29.34C989.49 25 1113-14.29 1200 52.47V0z" fill="currentColor"></path>
        </svg>
      </div>
    </section>

    <!-- Value Propositions Features Grid -->
    <section class="py-16 md:py-24 bg-slate-50 relative" aria-labelledby="features-heading">
      <div class="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="text-xs font-bold tracking-widest text-purple-600 uppercase bg-purple-100 px-3.5 py-1.5 rounded-full inline-block mb-3">Service Guarantees</span>
          <h2 id="features-heading" class="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Crafting Premium Experiences For
            <span class="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Every Pair</span>
          </h2>
          <p class="text-base sm:text-lg text-slate-600 max-w-xl mx-auto">
            From design curation through express drop-shipping ecosystem logistics.
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Card 1 -->
          <div class="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 relative group">
            <div class="w-14 h-14 bg-gradient-to-br from-purple-50 to-indigo-50 text-purple-600 rounded-xl mb-6 flex items-center justify-center shadow-inner group-hover:from-purple-600 group-hover:to-indigo-600 group-hover:text-white transition-all duration-300">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">Premium Quality Textiles</h3>
            <p class="text-slate-600 leading-relaxed text-sm sm:text-base">
              Carefully engineered premium blended fabrics curated meticulously for resilience, daily comfort, and dynamic texture parity.
            </p>
          </div>

          <!-- Card 2 -->
          <div class="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 relative group">
            <div class="w-14 h-14 bg-gradient-to-br from-pink-50 to-rose-50 text-pink-600 rounded-xl mb-6 flex items-center justify-center shadow-inner group-hover:from-pink-600 group-hover:to-rose-600 group-hover:text-white transition-all duration-300">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">Transparent Pricing Model</h3>
            <p class="text-slate-600 leading-relaxed text-sm sm:text-base">
              Luxury aesthetics distributed at fair ecosystem values. No inflated markups, just direct-to-consumer premium standards.
            </p>
          </div>

          <!-- Card 3 -->
          <div class="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 relative group">
            <div class="w-14 h-14 bg-gradient-to-br from-amber-50 to-orange-50 text-amber-600 rounded-xl mb-6 flex items-center justify-center shadow-inner group-hover:from-amber-600 group-hover:to-orange-600 group-hover:text-white transition-all duration-300">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">Next-Gen Drone Routing</h3>
            <p class="text-slate-600 leading-relaxed text-sm sm:text-base">
              Integrated real-time drone distribution capability maps for regional hubs. Speed deliveries so you can celebrate moments earlier.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products Showcase Section -->
    <section class="py-16 md:py-24 bg-white border-y border-slate-100" aria-labelledby="products-heading">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <span class="text-xs font-bold tracking-widest text-purple-600 uppercase bg-purple-100 px-3.5 py-1.5 rounded-full inline-block mb-3">Vault Core</span>
            <h2 id="products-heading" class="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Trending Look-Pairs
            </h2>
            <p class="text-base text-slate-600 mt-2">
              The highest-rated apparel assemblies selected directly by modern couples.
            </p>
          </div>
          
          <router-link 
            to="/products" 
            class="group text-purple-600 hover:text-purple-700 font-bold inline-flex items-center text-base transition-colors"
          >
            <span>View Complete Lineup</span>
            <svg class="w-5 h-5 ml-1.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </router-link>
        </div>

        <!-- Skeleton Loading Framework States -->
        <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="n in 4" :key="n" class="animate-pulse bg-white border border-slate-100 rounded-2xl p-4">
            <div class="bg-slate-200 rounded-xl aspect-square mb-4"></div>
            <div class="h-4 bg-slate-200 rounded w-2/3 mb-3"></div>
            <div class="h-3 bg-slate-200 rounded w-1/2 mb-5"></div>
            <div class="flex justify-between items-center">
              <div class="h-6 bg-slate-200 rounded w-1/4"></div>
              <div class="h-8 bg-slate-200 rounded w-1/3"></div>
            </div>
          </div>
        </div>

        <!-- Absolute Empty State Modals -->
        <div v-else-if="featuredProducts.length === 0" class="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200 px-4">
          <div class="inline-flex items-center justify-center w-16 h-16 bg-slate-100 text-slate-400 rounded-full mb-4">
            <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 11m8 4V5" />
            </svg>
          </div>
          <h3 class="text-xl font-bold text-slate-800 mb-1">Catalog Restocking Ongoing</h3>
          <p class="text-slate-500 mb-6 max-w-sm mx-auto text-sm">Our new seasonal high-end drops are currently being synchronized to our servers.</p>
          <router-link to="/products" class="inline-flex items-center justify-center font-bold px-6 py-3 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-sm transition-colors">
            Browse Global Catalog
          </router-link>
        </div>

        <!-- Dynamic Product Active Layout Feed -->
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="product in featuredProducts" 
            :key="product.id"
            class="group bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
            @click="goToProduct(product.id)"
          >
            <!-- Image Wrappers -->
            <div class="relative aspect-square overflow-hidden bg-slate-50">
              <img 
                :src="getProductImage(product)" 
                :alt="product.name"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                @error="handleImageError"
                loading="lazy"
              />
              
              <div class="absolute top-3 left-3 z-10">
                <span v-if="product.featured" class="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm">
                  Best Match
                </span>
              </div>

              <!-- Quickview Overlay Veil -->
              <div class="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px]">
                <span class="bg-white text-slate-950 px-5 py-2.5 rounded-full text-xs font-bold transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                  View Specifications
                </span>
              </div>
            </div>

            <!-- Descriptive Body Metas -->
            <div class="p-5 flex-1 flex flex-col">
              <div class="flex items-start justify-between gap-2 mb-1.5">
                <h3 class="font-bold text-base text-slate-900 group-hover:text-purple-600 transition-colors truncate" :title="product.name">
                  {{ product.name }}
                </h3>
                <span v-if="product.gender" class="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 uppercase tracking-wider">
                  {{ formatGender(product.gender) }}
                </span>
              </div>
              
              <p class="text-slate-500 text-xs sm:text-sm line-clamp-2 mb-4 flex-1 leading-relaxed">
                {{ product.description || 'Perfect gift architectural match-up set configurations for modern couples.' }}
              </p>
              
              <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-4 mt-auto">
                <div class="flex flex-col">
                  <span class="text-xl font-extrabold text-slate-900">${{ formatPrice(product.price) }}</span>
                  <span v-if="product.Category" class="text-[11px] font-medium text-purple-600 uppercase tracking-wider mt-0.5">
                    {{ product.Category.name }}
                  </span>
                </div>
                
                <button 
                  @click.stop="addToCart(product)" 
                  class="bg-slate-900 hover:bg-purple-600 text-white p-2.5 rounded-xl transition-all duration-300 transform active:scale-95 flex items-center justify-center group/btn shadow-sm"
                  title="Add to Cart Bundle"
                >
                  <svg class="w-5 h-5 group-hover/btn:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="text-center mt-14" v-if="featuredProducts.length > 0">
          <router-link 
            to="/products" 
            class="inline-flex items-center bg-slate-950 text-white hover:bg-slate-800 px-8 py-4 rounded-xl font-bold transition-all duration-300 transform hover:-translate-y-0.5 shadow-md shadow-slate-950/10 text-base"
          >
            <span>Explore Full Collection Vault</span>
            <svg class="w-5 h-5 ml-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Curated Grid Categories Archetypes -->
    <section class="py-16 md:py-24 bg-slate-50" v-if="categories.length > 0" aria-labelledby="categories-heading">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="text-xs font-bold tracking-widest text-purple-600 uppercase bg-purple-100 px-3.5 py-1.5 rounded-full inline-block mb-3">Strategic Categories</span>
          <h2 id="categories-heading" class="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Find Your Ideal Alignment
          </h2>
          <p class="text-base sm:text-lg text-slate-600 max-w-md mx-auto">
            Discover style archetypes categorized explicitly for pairing flexibility.
          </p>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="category in categories" 
            :key="category.id"
            @click="filterByCategory(category.id)"
            class="group relative overflow-hidden rounded-2xl bg-white border border-slate-100 p-8 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div class="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-purple-50 text-purple-600 mb-6 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path :d="getCategoryIconPath(category.name)" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" />
                </svg>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-2 group-hover:text-purple-600 transition-colors">{{ category.name }}</h3>
              <p class="text-slate-500 text-sm line-clamp-2 leading-relaxed">{{ category.description || 'Premium architectural sets configured for double wear silhouettes.' }}</p>
            </div>

            <div class="mt-6 pt-4 border-t border-slate-50 text-xs font-bold text-purple-600 group-hover:text-purple-700 inline-flex items-center gap-1">
              <span>Browse Segment</span>
              <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Marketing Call-To-Action (CTA) Area -->
    
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useProductStore } from '../store/product';
import { useCartStore } from '../store/cart';
import { useAuthStore } from '../store/auth';

const router = useRouter();
const productStore = useProductStore();
const cartStore = useCartStore();
const authStore = useAuthStore();

const loading = ref(true);
const imageLoading = ref(true);

const carouselImages = [
  'https://images.unsplash.com/photo-1516589091380-5d8e87df6999?w=1600&q=80',
  'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1600&q=80',
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1600&q=80',
  'https://images.unsplash.com/photo-1520876255369-3632a5ff5c4a?w=1600&q=80'
];

const currentCarouselIndex = ref(0);
let carouselInterval = null;

const startCarousel = () => {
  carouselInterval = setInterval(() => {
    currentCarouselIndex.value = (currentCarouselIndex.value + 1) % carouselImages.length;
  }, 6000);
};

const nextCarousel = () => {
  currentCarouselIndex.value = (currentCarouselIndex.value + 1) % carouselImages.length;
  resetCarouselInterval();
};

const prevCarousel = () => {
  currentCarouselIndex.value = currentCarouselIndex.value === 0 
    ? carouselImages.length - 1 
    : currentCarouselIndex.value - 1;
  resetCarouselInterval();
};

const setCarouselIndex = (index) => {
  currentCarouselIndex.value = index;
  resetCarouselInterval();
};

const resetCarouselInterval = () => {
  if (carouselInterval) {
    clearInterval(carouselInterval);
    startCarousel();
  }
};

const handleImageLoad = () => {
  imageLoading.value = false;
};

const featuredProducts = computed(() => {
  if (!productStore.products || !Array.isArray(productStore.products)) return [];
  return productStore.products.filter(p => p.featured === true).slice(0, 4);
});

const categories = computed(() => {
  if (!productStore.categories || !Array.isArray(productStore.categories)) return [];
  return productStore.categories.slice(0, 4);
});

const getCategoryIconPath = (categoryName) => {
  if (!categoryName) return "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z";
  const lowerName = categoryName.toLowerCase();
  
  if (lowerName.includes('shoe') || lowerName.includes('sneaker') || lowerName.includes('footwear')) {
    return "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z";
  }
  if (lowerName.includes('cloth') || lowerName.includes('apparel') || lowerName.includes('shirt') || lowerName.includes('fashion')) {
    return "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z";
  }
  if (lowerName.includes('accessor') || lowerName.includes('bag') || lowerName.includes('watch')) {
    return "M20 7h-4.18A3 3 0 0013 4h-2a3 3 0 00-2.82 3H4a2 2 0 00-2 2v8a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zm-8 9a4 4 0 110-8 4 4 0 010 8z";
  }
  return "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z";
};

const getProductImage = (product) => {
  if (product?.images?.length > 0) {
    const mainImage = product.images.find(img => img.isMain === true || img.is_main === true);
    if (mainImage?.url) return mainImage.url;
    if (product.images[0]?.url) return product.images[0].url;
  }
  if (product?.image_url) return product.image_url;
  return 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80';
};

const handleImageError = (event) => {
  event.target.src = 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80';
};

const formatPrice = (price) => {
  if (!price) return '0.00';
  return parseFloat(price).toFixed(2);
};

const formatGender = (gender) => {
  if (!gender) return 'Unisex';
  const genderMap = { 'unisex': 'Unisex', 'male': 'Men', 'female': 'Women', 'men': 'Men', 'women': 'Women' };
  return genderMap[gender.toLowerCase()] || gender;
};

onMounted(async () => {
  startCarousel();
  try {
    loading.value = true;
    await Promise.allSettled([
      productStore.fetchProducts(),
      productStore.fetchCategories()
    ]);
  } catch (error) {
    console.error('Ecosystem connection failures:', error);
  } finally {
    loading.value = false;
  }
});

onUnmounted(() => {
  if (carouselInterval) clearInterval(carouselInterval);
});

const goToProduct = (id) => {
  router.push(`/products/${id}`);
};

const filterByCategory = (categoryId) => {
  router.push({ path: '/products', query: { category: categoryId } });
};

const addToCart = async (product) => {
  if (!authStore.isAuthenticated) {
    router.push('/login');
    return;
  }

  try {
    const variantId = product.variants?.[0]?.id;
    if (!variantId) {
      router.push(`/products/${product.id}`);
      return;
    }

    await cartStore.addToCart({ variant_id: variantId, quantity: 1 });
    window.dispatchEvent(new CustomEvent('cart-notification', {
      detail: { type: 'success', message: 'Item provisioned into your cart!', productName: product.name }
    }));
  } catch (error) {
    console.error('Cart state exception rejected:', error);
  }
};
</script>

<style scoped>
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.animation-delay-300 {
  animation-delay: 150ms;
}

.animation-delay-600 {
  animation-delay: 300ms;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>