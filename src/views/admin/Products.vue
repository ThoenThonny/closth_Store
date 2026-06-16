<template>
  <div class="admin-products space-y-8">
    
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">គ្រប់គ្រងផលិតផល / Product Portfolio</h1>
        <p class="text-sm text-slate-500 mt-1">Manage global inventory catalogs, visibility flags, pricing matrices, and taxonomy assignments.</p>
      </div>
      <router-link 
        to="/admin/products/create" 
        class="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm py-2.5 px-4 rounded-xl shadow-md shadow-indigo-200 active:scale-[0.98] transition-all"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        <span>បន្ថែមផលិតផលថ្មី / Add Product</span>
      </router-link>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      
      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">សរុប / Total Products</span>
          <h3 class="text-2xl font-bold text-slate-900 tracking-tight">{{ products.length }}</h3>
        </div>
        <div class="bg-slate-50 border border-slate-100 text-slate-500 p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Featured Catalog</span>
          <h3 class="text-2xl font-bold text-indigo-600 tracking-tight">{{ featuredCount }}</h3>
        </div>
        <div class="bg-indigo-50 border border-indigo-100 text-indigo-600 p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">ប្រភេទ / Categories</span>
          <h3 class="text-2xl font-bold text-slate-700 tracking-tight">{{ categories.length }}</h3>
        </div>
        <div class="bg-slate-100 border border-slate-200 text-slate-700 p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7v10a2 2 0 002 2h10a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">តម្លៃមធ្យម / Avg Price</span>
          <h3 class="text-2xl font-bold text-slate-900 tracking-tight">${{ avgPrice }}</h3>
        </div>
        <div class="bg-slate-900 text-white p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
      </div>

    </div>

    <div class="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-4 shadow-sm shadow-slate-100/30">
      <div class="flex-1 relative">
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="ស្វែងរកផលិតផល ឬម៉ាកយីហោ... / Search product taxonomy..."
          class="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-4 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
        >
        <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
      </div>

      <div class="relative sm:w-64">
        <select 
          v-model="filterCategory"
          class="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded-xl py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium transition-all appearance-none cursor-pointer"
        >
          <option value="">ប្រភេទទាំងអស់ / All Categories</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </option>
        </select>
        <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400">
          <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50/70 border-b border-slate-200 text-slate-400 font-semibold text-xs tracking-wider uppercase">
              <th class="px-6 py-4 w-24">រូបភាព / Image</th>
              <th class="px-6 py-4">ឈ្មោះ / Details</th>
              <th class="px-6 py-4">ប្រភេទ / Category</th>
              <th class="px-6 py-4">តម្លៃ / Price</th>
              <th class="px-6 py-4">Brand</th>
              <th class="px-6 py-4">Featured</th>
              <th class="px-6 py-4 text-right">សកម្មភាព / Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-sm text-slate-600">
            <tr v-for="product in filteredProducts" :key="product.id" class="hover:bg-slate-50/40 transition-colors">
              <td class="px-6 py-4">
                <img 
                  :src="product.image_url || 'https://placehold.co/60x60?text=Product'" 
                  :alt="product.name"
                  class="w-12 h-12 object-cover rounded-xl border border-slate-100 bg-slate-50 shadow-inner"
                >
              </td>
              <td class="px-6 py-4">
                <div class="space-y-0.5">
                  <p class="font-semibold text-slate-900 leading-tight">{{ product.name }}</p>
                  <p class="text-xs text-slate-400 font-mono">ID: #{{ product.id }}</p>
                </div>
              </td>
              <td class="px-6 py-4 text-slate-500 font-medium">
                {{ product.Category?.name || 'N/A' }}
              </td>
              <td class="px-6 py-4 font-bold text-slate-900">
                ${{ product.price }}
              </td>
              <td class="px-6 py-4 text-slate-500 font-medium">
                {{ product.brand || 'Generic' }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span 
                  v-if="product.featured" 
                  class="inline-flex items-center gap-1 px-2.5 py-0.5 bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold rounded-full"
                >
                  <svg class="w-3 h-3 text-indigo-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  <span>Featured</span>
                </span>
                <span v-else class="inline-flex items-center px-2.5 py-0.5 bg-slate-100 text-slate-500 text-xs font-medium rounded-full">
                  Regular
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right">
                <div class="inline-flex items-center gap-1.5">
                  <button @click="viewProduct(product.id)" class="p-2 text-slate-400 hover:text-indigo-600 bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-100 rounded-xl transition-all" title="View Public Page">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  </button>
                  <router-link :to="`/admin/products/${product.id}/edit`" class="p-2 text-slate-400 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-100 hover:border-slate-200 rounded-xl transition-all block" title="Edit Metadata">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                  </router-link>
                  <button @click="toggleFeatured(product)" class="p-2 text-slate-400 hover:text-amber-500 bg-slate-50 hover:bg-amber-50 border border-slate-100 hover:border-amber-100 rounded-xl transition-all" title="Toggle Highlight Mode">
                    <svg class="w-4 h-4" :class="{'fill-amber-400 text-amber-500': product.featured}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
                  </button>
                  <button @click="confirmDeleteProduct(product.id, product.name)" class="p-2 text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 border border-slate-100 hover:border-rose-100 rounded-xl transition-all" title="Wipe Registry Node">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-16v1a3 3 0 003 3h4m-6-3a3 3 0 01-3-3V1m-4 14v-4" /></svg>
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredProducts.length === 0">
              <td colspan="7" class="px-6 py-12 text-center text-slate-400 italic bg-slate-50/10">No items records correlate with current search keywords criteria.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Transition name="alert-modal">
      <div v-if="alertModal.show" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
        <div class="bg-white rounded-2xl shadow-xl border border-slate-100 max-w-sm w-full p-6 text-center space-y-4 modal-box">
          <div :class="alertModal.type === 'success' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'" class="w-12 h-12 border rounded-full flex items-center justify-center mx-auto shadow-inner">
            <svg v-if="alertModal.type === 'success'" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <div class="space-y-1">
            <h3 class="font-bold text-slate-900 text-base">{{ alertModal.title }}</h3>
            <p class="text-xs text-slate-500 leading-relaxed font-medium">{{ alertModal.message }}</p>
          </div>
          <button @click="alertModal.show = false" :class="alertModal.type === 'success' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200' : 'bg-rose-600 hover:bg-rose-700 shadow-rose-200'" class="w-full text-white font-semibold text-sm py-2 px-4 rounded-xl shadow-md transition-all">
            Dismiss
          </button>
        </div>
      </div>
    </Transition>

    <Transition name="alert-modal">
      <div v-if="deleteModal.show" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl shadow-xl border border-slate-100 max-w-md w-full p-6 space-y-5 modal-box">
          <div class="flex items-start gap-4">
            <div class="bg-rose-50 border border-rose-100 text-rose-600 p-2.5 rounded-xl shadow-inner shrink-0">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-16v1a3 3 0 003 3h4m-6-3a3 3 0 01-3-3V1m-4 14v-4" /></svg>
            </div>
            <div class="space-y-1">
              <h2 class="text-lg font-bold text-slate-900">លុបផលិតផល / Terminate Product</h2>
              <p class="text-xs text-slate-500 font-medium leading-relaxed">តើអ្នកប្រាកដទេថាចង់លុបចោលទិន្នន័យផលិតផលនេះ? សកម្មភាពនេះមិនអាចដកវិញបានទេ!</p>
            </div>
          </div>
          
          <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 text-xs font-semibold text-slate-600 space-y-1">
            <div class="flex justify-between"><span>Product Target Name:</span> <span class="text-slate-900 font-bold">{{ deleteModal.productName }}</span></div>
            <div class="flex justify-between"><span>Product Reference ID:</span> <span class="text-slate-400 font-mono">#{{ deleteModal.productId }}</span></div>
          </div>

          <div class="flex gap-3 justify-end pt-1">
            <button
              @click="deleteModal.show = false"
              class="px-4 py-2 text-xs font-bold border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors"
            >
              បោះបង់ / Cancel
            </button>
            <button
              @click="executeProductDeletion"
              class="px-4 py-2 text-xs font-bold bg-rose-600 text-white rounded-xl hover:bg-rose-700 shadow-md shadow-rose-200 transition-colors"
            >
              លុបចោល / Confirm Wipe
            </button>
          </div>
        </div>
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import api from '../../api';

const products = ref([]);
const categories = ref([]);
const searchQuery = ref('');
const filterCategory = ref('');

// Animated Modal Notification System States
const alertModal = ref({ show: false, title: '', message: '', type: 'success' });
const deleteModal = ref({ show: false, productId: null, productName: '' });

const triggerAlert = (title, message, type = 'success') => {
  alertModal.value = { show: true, title, message, type };
};

const filteredProducts = computed(() => {
  let filtered = products.value;
  
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.brand?.toLowerCase().includes(q)
    );
  }
  
  if (filterCategory.value) {
    filtered = filtered.filter(p => p.category_id == filterCategory.value);
  }
  
  return filtered;
});

const featuredCount = computed(() => products.value.filter(p => p.featured).length);

const avgPrice = computed(() => {
  if (products.value.length === 0) return 0;
  const sum = products.value.reduce((acc, p) => acc + parseFloat(p.price), 0);
  return (sum / products.value.length).toFixed(2);
});

onMounted(async () => {
  await fetchProducts();
  await fetchCategories();
});

const fetchProducts = async () => {
  try {
    const response = await api.products.getAll();
    products.value = response.data.data;
  } catch (error) {
    console.error('Failed to fetch products:', error);
  }
};

const fetchCategories = async () => {
  try {
    const response = await api.categories.getAll();
    categories.value = response.data.data;
  } catch (error) {
    console.error('Failed to fetch categories:', error);
  }
};

const viewProduct = (id) => {
  window.open(`/products/${id}`, '_blank');
};

const toggleFeatured = async (product) => {
  const currentStatus = product.featured;
  try {
    // Optimistic Update local UI layout parameters
    product.featured = !product.featured;
    await api.products.update(product.id, { featured: product.featured });
    triggerAlert('Catalog Updated', 'Product showcase spotlight state updated successfully.', 'success');
  } catch (error) {
    product.featured = currentStatus; // Revert if call drops
    triggerAlert('Mutation Error', 'Failed to communicate with catalog database cluster node.', 'error');
  }
};

const confirmDeleteProduct = (id, name) => {
  deleteModal.value = { show: true, productId: id, productName: name };
};

const executeProductDeletion = async () => {
  const targetId = deleteModal.value.productId;
  deleteModal.value.show = false; // Collapse dialog layer instantly
  
  try {
    await api.products.delete(targetId);
    products.value = products.value.filter(p => p.id !== targetId);
    triggerAlert('Product Wiped', 'The product asset node record was successfully deleted from inventory registries.', 'success');
  } catch (error) {
    triggerAlert('Deletion Denied', error.response?.data?.message || 'Access pipeline token error.', 'error');
  }
};
</script>

<style scoped>
select {
  background-image: none;
}

/* ── MODALS ACCENT ANIMATIONS STEPS ── */
.alert-modal-enter-active,
.alert-modal-leave-active {
  transition: opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.alert-modal-enter-from,
.alert-modal-leave-to {
  opacity: 0;
}

.alert-modal-enter-active .modal-box {
  animation: modal-scale-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.alert-modal-leave-active .modal-box {
  animation: modal-scale-out 0.2s cubic-bezier(0.4, 0, 1, 1);
}

@keyframes modal-scale-in {
  0% { transform: scale(0.92) translateY(6px); opacity: 0; }
  100% { transform: scale(1) translateY(0); opacity: 1; }
}

@keyframes modal-scale-out {
  0% { transform: scale(1) translateY(0); opacity: 1; }
  100% { transform: scale(0.96) translateY(3px); opacity: 0; }
}
</style>