<template>
  <div class="product-form space-y-8">
    
    <div>
      <h1 class="text-2xl font-bold tracking-tight text-slate-900">
        {{ isEdit ? 'កែប្រែផលិតផល / Edit Product' : 'បន្ថែមផលិតផលថ្មី / Create New Product' }}
      </h1>
      <p class="text-sm text-slate-500 mt-1">Configure product listing properties, catalog categories data, pricing values, and manage assets.</p>
    </div>

    <form @submit.prevent="handleSubmit" class="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 w-full space-y-6">
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div class="md:col-span-2">
          <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">ឈ្មោះផលិតផល / Product Name *</label>
          <input 
            v-model="form.name"
            type="text" 
            required
            class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
            placeholder="Cool T-Shirt"
          >
        </div>

        <div class="md:col-span-2">
          <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">ពិពណ៌នា / Description</label>
          <textarea 
            v-model="form.description"
            rows="4"
            class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium resize-none"
            placeholder="Detailed metadata description specs..."
          ></textarea>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">តម្លៃ / Price *</label>
          <input 
            v-model="form.price"
            type="number" 
            step="0.01"
            required
            class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-mono font-bold"
            placeholder="29.99"
          >
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Brand</label>
          <input 
            v-model="form.brand"
            type="text"
            class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
            placeholder="Nike"
          >
        </div>

        <div class="relative">
          <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">ប្រភេទ / Category *</label>
          <div class="relative">
            <select 
              v-model="form.category_id"
              required
              class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium appearance-none cursor-pointer"
            >
              <option value="">ជ្រើសរើស / Select...</option>
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                {{ cat.name }}
              </option>
            </select>
            <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>

        <div class="relative">
          <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Target Segment Gender</label>
          <div class="relative">
            <select 
              v-model="form.gender"
              class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium appearance-none cursor-pointer"
            >
              <option value="unisex">Unisex</option>
              <option value="men">Men</option>
              <option value="women">Women</option>
            </select>
            <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>

        <div class="md:col-span-2 pt-2">
          <label class="inline-flex items-center gap-3 cursor-pointer group">
            <input 
              v-model="form.featured"
              type="checkbox"
              class="w-4 h-4 rounded text-indigo-600 border-slate-300 focus:ring-indigo-500/20 accent-indigo-600 cursor-pointer"
            >
            <span class="text-sm font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">ធ្វើជា Featured Product / Spotlight Showcase</span>
          </label>
        </div>

        <div class="md:col-span-2 space-y-4">
          <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider">រូបភាព / Image Assets Management</label>
          
          <div class="flex items-center justify-center w-full">
            <label class="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-200 border-dashed rounded-2xl cursor-pointer bg-slate-50/50 hover:bg-slate-50 transition-colors">
              <div class="flex flex-col items-center justify-center pt-5 pb-6">
                <svg class="w-8 h-8 text-slate-400 mb-2" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p class="text-xs text-slate-600 font-semibold">ជ្រើសរើសរូបភាព / Click to upload product media</p>
                <p class="text-[10px] text-slate-400 mt-1">PNG, JPG, or WEBP (Multiple images allowed)</p>
              </div>
              <input 
                @change="handleFileChange"
                type="file" 
                multiple
                accept="image/*"
                class="hidden"
              >
            </label>
          </div>

          <div v-if="imagePreviews.length > 0" class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4 p-4 border border-slate-100 bg-slate-50 rounded-2xl">
            <div v-for="(preview, idx) in imagePreviews" :key="idx" class="relative group aspect-square rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm shadow-slate-100">
              <img :src="preview.url" class="w-full h-full object-cover" />
              <button 
                type="button"
                @click="removeSelectedFile(idx)"
                class="absolute top-1.5 right-1.5 bg-slate-900/80 backdrop-blur-sm text-white p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-rose-600"
                title="Remove image"
              >
                <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          </div>
        </div>

      </div>

      <div class="flex items-center gap-3 pt-4 border-t border-slate-100">
        <button 
          type="submit" 
          :disabled="loading"
          class="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-2.5 px-6 rounded-xl shadow-md shadow-indigo-100 disabled:opacity-40 transition-all cursor-pointer"
        >
          <svg v-if="loading" class="w-4 h-4 animate-spin text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
          <span>{{ loading ? 'កំពុងរក្សាទុក...' : (isEdit ? 'រក្សាទុកផលិតផល / Save Changes' : 'បន្ថែមផលិតផល / Create Product') }}</span>
        </button>
        
        <router-link to="/admin/products" class="px-5 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-sm font-semibold transition-colors">
          បោះបង់ / Cancel
        </router-link>
      </div>

    </form>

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
          <button type="button" @click="handleDismissAlert" :class="alertModal.type === 'success' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200' : 'bg-rose-600 hover:bg-rose-700 shadow-rose-200'" class="w-full text-white font-semibold text-sm py-2 px-4 rounded-xl shadow-md transition-all">
            Dismiss
          </button>
        </div>
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../../api';

const route = useRoute();
const router = useRouter();

const loading = ref(false);
const categories = ref([]);

// State separation: `uploadedFiles` tracks raw File blobs for the multipart upload payload,
// while `imagePreviews` manages an object schema tracking preview URLs alongside origin types.
const uploadedFiles = ref([]);
const imagePreviews = ref([]);

const form = ref({
  name: '',
  description: '',
  price: '',
  brand: '',
  category_id: '',
  gender: 'unisex',
  featured: false
});

// Custom Animated Form Notification Modal Core States
const alertModal = ref({ show: false, title: '', message: '', type: 'success' });
const redirectAfterDismiss = ref(false);

const triggerAlert = (title, message, type = 'success', shouldRedirect = false) => {
  alertModal.value = { show: true, title, message, type };
  redirectAfterDismiss.value = shouldRedirect;
};

const handleDismissAlert = () => {
  alertModal.value.show = false;
  if (redirectAfterDismiss.value) {
    router.push('/admin/products');
  }
};

const isEdit = computed(() => !!route.params.id);

onMounted(async () => {
  await fetchCategories();
  if (isEdit.value) {
    await fetchProduct();
  }
});

const fetchCategories = async () => {
  try {
    const response = await api.categories.getAll();
    categories.value = response.data.data;
  } catch (error) {
    console.error('Failed to fetch categories:', error);
  }
};

const fetchProduct = async () => {
  try {
    const response = await api.products.getById(route.params.id);
    const product = response.data.data;
    form.value = {
      name: product.name,
      description: product.description,
      price: product.price,
      brand: product.brand,
      category_id: product.category_id,
      gender: product.gender || 'unisex',
      featured: product.featured
    };

    // Populate existing asset URLs from your backend records context
    if (product.image_url) {
      imagePreviews.value.push({ url: product.image_url, isExisting: true });
    } else if (product.ProductImages && product.ProductImages.length > 0) {
      imagePreviews.value = product.ProductImages.map(img => ({
        url: img.image_url,
        isExisting: true
      }));
    }
  } catch (error) {
    console.error('Failed to fetch product:', error);
  }
};

const handleFileChange = (event) => {
  const selectedFiles = Array.from(event.target.files);
  
  selectedFiles.forEach(file => {
    uploadedFiles.value.push(file);
    
    const reader = new FileReader();
    reader.onload = (e) => {
      imagePreviews.value.push({
        url: e.target.result,
        isExisting: false,
        fileIndex: uploadedFiles.value.length - 1
      });
    };
    reader.readAsDataURL(file);
  });
};

const removeSelectedFile = (index) => {
  const targetPreview = imagePreviews.value[index];
  
  // If it's a newly added file blob, wipe it out of the payload queue arrays
  if (!targetPreview.isExisting) {
    uploadedFiles.value.splice(targetPreview.fileIndex, 1);
    
    // Readjust relative tracker keys index mappings for remaining elements
    imagePreviews.value.forEach(preview => {
      if (!preview.isExisting && preview.fileIndex > targetPreview.fileIndex) {
        preview.fileIndex--;
      }
    });
  } else {
    // Optional: Add logic to notify your backend to delete this specific image resource node
    console.log('Remove database linked resource:', targetPreview.url);
  }
  
  imagePreviews.value.splice(index, 1);
};

const handleSubmit = async () => {
  try {
    loading.value = true;

    // Use FormData uniform payloads for BOTH states to seamlessly bundle binary assets upload operations
    const formData = new FormData();
    Object.keys(form.value).forEach(key => {
      formData.append(key, form.value[key]);
    });
    
    uploadedFiles.value.forEach(file => {
      formData.append('images', file);
    });

    // Append instructions indicating remaining initial images if your API supports asset array filters adjustments
    const preservedUrls = imagePreviews.value.filter(p => p.isExisting).map(p => p.url);
    formData.append('existing_images', JSON.stringify(preservedUrls));

    if (isEdit.value) {
      await api.products.update(route.params.id, formData);
      triggerAlert('សកម្មភាពជោគជ័យ', 'ទិន្នន័យផលិតផលត្រូវបានកែប្រែរួចរាល់នៅក្នុងប្រព័ន្ធ។ / Updated successfully!', 'success', true);
    } else {
      await api.products.create(formData);
      triggerAlert('សកម្មភាពជោគជ័យ', 'ផលិតផលថ្មីត្រូវបានបញ្ចូលទៅក្នុងឃ្លាំងរួចរាល់។ / Added successfully!', 'success', true);
    }
  } catch (error) {
    triggerAlert('ប្រតិបត្តិការបរាជ័យ', error.response?.data?.message || 'Access pipeline token validation error.', 'error', false);
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
select {
  background-image: none;
}

/* ── CUSTOM ALERT MODAL TRANSITIONS ── */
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