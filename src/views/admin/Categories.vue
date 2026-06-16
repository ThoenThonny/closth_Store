<template>
  <div class="admin-categories space-y-8">
    
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">គ្រប់គ្រងប្រភេទ / Category Taxonomy</h1>
        <p class="text-sm text-slate-500 mt-1">Configure global catalog structural taxonomy tags, parent nodes hierarchies, and trace product allocation loads.</p>
      </div>
      <button 
        @click="openCreateModal" 
        class="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm py-2.5 px-4 rounded-xl shadow-md shadow-indigo-200 active:scale-[0.98] transition-all"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        <span>បន្ថែមប្រភេទថ្មី / Add Category</span>
      </button>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
      
      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">សរុប / Total Categories</span>
          <h3 class="text-2xl font-bold text-slate-900 tracking-tight">{{ categories.length }}</h3>
        </div>
        <div class="bg-slate-50 border border-slate-100 text-slate-500 p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7v10a2 2 0 002 2h10a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">មានផលិតផល / With Products</span>
          <h3 class="text-2xl font-bold text-indigo-600 tracking-tight">{{ categoriesWithProducts }}</h3>
        </div>
        <div class="bg-indigo-50 border border-indigo-100 text-indigo-600 p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">ទទេ / Empty Nodes</span>
          <h3 class="text-2xl font-bold text-slate-500 tracking-tight">{{ emptyCategories }}</h3>
        </div>
        <div class="bg-slate-100 border border-slate-200 text-slate-500 p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 12H4" /></svg>
        </div>
      </div>

    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="category in categories" 
        :key="category.id"
        class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
      >
        <div>
          <div class="flex items-start justify-between mb-4">
            <div class="bg-slate-50 text-slate-600 border border-slate-100 p-3 rounded-xl shadow-inner">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7v10a2 2 0 002 2h10a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>
            </div>
            
            <div class="inline-flex items-center gap-1">
              <button @click="openEditModal(category)" class="p-2 text-slate-400 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-xl transition-all" title="Modify Configuration">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
              </button>
              <button @click="confirmDeleteCategory(category)" class="p-2 text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 border border-slate-100 hover:border-rose-100 rounded-xl transition-all" title="Wipe Taxonomy Node">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-16v1a3 3 0 003 3h4m-6-3a3 3 0 01-3-3V1m-4 14v-4" /></svg>
              </button>
            </div>
          </div>
          
          <h3 class="text-base font-bold text-slate-900 tracking-tight mb-1">{{ category.name }}</h3>
          <p class="text-xs text-slate-400 font-medium line-clamp-2 h-8 mb-4">{{ category.description || 'No specialized node metrics description recorded.' }}</p>
        </div>
        
        <div class="flex items-center justify-between text-xs font-medium border-t border-slate-100 pt-3.5">
          <span class="text-slate-400 font-mono">NODE ID: #{{ category.id }}</span>
          <span class="bg-indigo-50 border border-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full font-semibold">
            {{ category.productCount || 0 }} products
          </span>
        </div>
      </div>
    </div>

    <Transition name="alert-modal">
      <div 
        v-if="showModal" 
        class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        @click.self="closeModal"
      >
        <div class="bg-white rounded-2xl shadow-xl border border-slate-100 max-w-md w-full p-6 space-y-6 modal-box">
          <div class="flex justify-between items-center border-b border-slate-100 pb-3">
            <h2 class="text-base font-bold text-slate-900">
              {{ editingCategory ? 'កែប្រែប្រភេទ / Edit Category Node' : 'បន្ថែមប្រភេទថ្មី / Provision New Category' }}
            </h2>
            <button @click="closeModal" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <form @submit.prevent="handleSubmit" class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">ឈ្មោះប្រភេទ / Category Name *</label>
              <input 
                v-model="form.name"
                type="text" 
                required
                class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                placeholder="T-Shirts, Hoodies, etc."
              >
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">ពិពណ៌នា / Description</label>
              <textarea 
                v-model="form.description"
                rows="3"
                class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium resize-none"
                placeholder="Taxonomy metadata distribution specifications..."
              ></textarea>
            </div>

            <div class="flex gap-3 pt-3 border-t border-slate-100">
              <button 
                type="submit" 
                :disabled="loading"
                class="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-2.5 px-4 rounded-xl shadow-md transition-colors disabled:opacity-40"
              >
                {{ loading ? 'កំពុងរក្សាទុក...' : (editingCategory ? 'រក្សាទុក / Save Changes' : 'បន្ថែមប្រភេទ / Register Node') }}
              </button>
              <button 
                type="button"
                @click="closeModal"
                class="px-5 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-sm font-semibold transition-colors"
              >
                បោះបង់ / Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>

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
          <button type="button" @click="alertModal.show = false" :class="alertModal.type === 'success' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200' : 'bg-rose-600 hover:bg-rose-700 shadow-rose-200'" class="w-full text-white font-semibold text-sm py-2 px-4 rounded-xl shadow-md transition-all">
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
              <h2 class="text-lg font-bold text-slate-900">លុបប្រភេទផលិតផល / Terminate Category</h2>
              <p class="text-xs text-slate-500 font-medium leading-relaxed">តើអ្នកប្រាកដទេថាចង់លុបចោលទិន្នន័យប្រភេទនេះ? សកម្មភាពនេះមិនអាចដកវិញបានទេ!</p>
            </div>
          </div>
          
          <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 text-xs font-semibold text-slate-600 space-y-1">
            <div class="flex justify-between"><span>Category Label Name:</span> <span class="text-slate-900 font-bold">{{ deleteModal.categoryName }}</span></div>
            <div class="flex justify-between"><span>Structural Reference ID:</span> <span class="text-slate-400 font-mono">#{{ deleteModal.categoryId }}</span></div>
          </div>

          <div class="flex gap-3 justify-end pt-1">
            <button
              @click="deleteModal.show = false"
              class="px-4 py-2 text-xs font-bold border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors"
            >
              បោះបង់ / Cancel
            </button>
            <button
              @click="executeCategoryDeletion"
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

const categories = ref([]);
const showModal = ref(false);
const loading = ref(false);
const editingCategory = ref(null);

const form = ref({
  name: '',
  description: ''
});

// Custom Core Notification System Telemetry State Flags
const alertModal = ref({ show: false, title: '', message: '', type: 'success' });
const deleteModal = ref({ show: false, categoryId: null, categoryName: '' });

const triggerAlert = (title, message, type = 'success') => {
  alertModal.value = { show: true, title, message, type };
};

const categoriesWithProducts = computed(() => 
  categories.value.filter(c => c.productCount > 0).length
);

const emptyCategories = computed(() => 
  categories.value.filter(c => !c.productCount || c.productCount === 0).length
);

onMounted(async () => {
  await fetchCategories();
});

const fetchCategories = async () => {
  try {
    const response = await api.categories.getAll();
    categories.value = response.data.data;
    
    // Fetch product count indices load balancing allocation constraints mapped natively
    const productsResponse = await api.products.getAll();
    const products = productsResponse.data.data;
    
    categories.value.forEach(category => {
      category.productCount = products.filter(p => p.category_id === category.id).length;
    });
  } catch (error) {
    console.error('Failed to fetch categories:', error);
  }
};

const openCreateModal = () => {
  editingCategory.value = null;
  form.value = { name: '', description: '' };
  showModal.value = true;
};

const openEditModal = (category) => {
  editingCategory.value = category;
  form.value = {
    name: category.name,
    description: category.description || ''
  };
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  editingCategory.value = null;
  form.value = { name: '', description: '' };
};

const handleSubmit = async () => {
  try {
    loading.value = true;

    if (editingCategory.value) {
      await api.categories.update(editingCategory.value.id, form.value);
      triggerAlert('សកម្មភាពជោគជ័យ', 'ទិន្នន័យប្រភេទត្រូវបានផ្លាស់ប្តូរត្រឹមត្រូវ។ / Updated successfully!', 'success');
    } else {
      await api.categories.create(form.value);
      triggerAlert('សកម្មភាពជោគជ័យ', 'ប្រភេទថ្មីត្រូវបានបញ្ចូលក្នុងរចនាសម្ព័ន្ធរួចរាល់។ / Added successfully!', 'success');
    }

    await fetchCategories();
    closeModal();
  } catch (error) {
    triggerAlert('ប្រតិបត្តិការបរាជ័យ', error.response?.data?.message || 'Taxonomy data reject mutation rules.', 'error');
  } finally {
    loading.value = false;
  }
};

const confirmDeleteCategory = (category) => {
  if (category.productCount > 0) {
    triggerAlert(
      'ការលុបត្រូវបានបដិសេធ', 
      `មិនអាចលុបបានទេ! ប្រភេទនេះមានផលិតផលចំនួន ${category.productCount} កំពុងប្រើប្រាស់។ / Cannot delete! Node contains dependent assets records.`, 
      'error'
    );
    return;
  }
  deleteModal.value = { show: true, categoryId: category.id, categoryName: category.name };
};

const executeCategoryDeletion = async () => {
  const targetId = deleteModal.value.categoryId;
  deleteModal.value.show = false;
  
  try {
    await api.categories.delete(targetId);
    categories.value = categories.value.filter(c => c.id !== targetId);
    triggerAlert('Wipe Accomplished', 'Taxonomy node removed securely from system indexes.', 'success');
  } catch (error) {
    triggerAlert('Wipe Refused', error.response?.data?.message || 'Access constraint failure.', 'error');
  }
};
</script>

<style scoped>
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