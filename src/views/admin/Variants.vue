<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-8xl mx-auto">
      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Variants Management</h1>
          <p class="text-gray-600 mt-1">Manage product variants, sizes, colors, and stock</p>
        </div>
        <button 
          @click="openCreateModal"
          class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-all shadow-lg hover:shadow-xl"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
          </svg>
          Add Variant
        </button>
      </div>

      <!-- Filters & Search -->
      <div class="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Search</label>
            <input 
              v-model="filters.search"
              type="text" 
              placeholder="Search variants..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Product</label>
            <select 
              v-model="filters.productId"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Products</option>
              <option v-for="product in products" :key="product.id" :value="product.id">
                {{ product.name }}
              </option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Stock Status</label>
            <select 
              v-model="filters.stockStatus"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Stock</option>
              <option value="in-stock">In Stock</option>
              <option value="low-stock">Low Stock</option>
              <option value="out-of-stock">Out of Stock</option>
            </select>
          </div>
          <div class="flex items-end">
            <button 
              @click="resetFilters"
              class="w-full px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">Total Variants</p>
              <p class="text-3xl font-bold text-gray-900 mt-1">{{ stats.total }}</p>
            </div>
            <div class="bg-blue-100 p-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">In Stock</p>
              <p class="text-3xl font-bold text-green-600 mt-1">{{ stats.inStock }}</p>
            </div>
            <div class="bg-green-100 p-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">Low Stock</p>
              <p class="text-3xl font-bold text-yellow-600 mt-1">{{ stats.lowStock }}</p>
            </div>
            <div class="bg-yellow-100 p-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">Out of Stock</p>
              <p class="text-3xl font-bold text-red-600 mt-1">{{ stats.outOfStock }}</p>
            </div>
            <div class="bg-red-100 p-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="bg-white rounded-lg shadow-sm p-12 text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p class="text-gray-600 mt-4">Loading variants...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="filteredVariants.length === 0" class="bg-white rounded-lg shadow-sm p-12 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-gray-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <h3 class="text-xl font-semibold text-gray-900 mt-4">No variants found</h3>
        <p class="text-gray-600 mt-2">Get started by creating your first variant</p>
        <button 
          @click="openCreateModal"
          class="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
        >
          Create Variant
        </button>
      </div>

      <!-- Variants Table -->
      <div v-else class="bg-white rounded-lg shadow-sm overflow-hidden">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Color</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="variant in filteredVariants" :key="variant.id" class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <img 
                    v-if="variant.Product?.image_url" 
                    :src="variant.Product?.image_url" 
                    :alt="variant.Product?.name"
                    class="h-10 w-10 rounded object-cover"
                  >
                  <div class="h-10 w-10 bg-gray-200 rounded flex items-center justify-center" v-else>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900">{{ variant.Product?.name || 'N/A' }}</div>
                    <div class="text-sm text-gray-500">{{ variant.Product?.brand || '' }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                  {{ variant.size || 'N/A' }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-sm text-gray-900">{{ variant.color || 'N/A' }}</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center gap-2">
                  <button 
                    @click="adjustStock(variant, -1)"
                    class="p-1 text-red-600 hover:bg-red-50 rounded"
                    :disabled="variant.stock === 0"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" />
                    </svg>
                  </button>
                  <input 
                    type="number" 
                    :value="variant.stock"
                    @change="updateStockManual(variant, $event.target.value)"
                    min="0"
                    class="w-20 px-2 py-1 text-center border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                  <button 
                    @click="adjustStock(variant, 1)"
                    class="p-1 text-green-600 hover:bg-green-50 rounded"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
                    </svg>
                  </button>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span 
                  :class="{
                    'bg-green-100 text-green-800': variant.stock > 10,
                    'bg-yellow-100 text-yellow-800': variant.stock > 0 && variant.stock <= 10,
                    'bg-red-100 text-red-800': variant.stock === 0
                  }"
                  class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                >
                  {{ getStockStatus(variant.stock) }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div class="flex gap-2">
                  <button 
                    @click="openEditModal(variant)"
                    class="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-50 rounded"
                    title="Edit"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  </button>
                  <button 
                    @click="confirmDelete(variant.id)"
                    class="text-red-600 hover:text-red-900 p-1 hover:bg-red-50 rounded"
                    title="Delete"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Create/Edit Modal -->
      <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
          <h2 class="text-2xl font-bold mb-4">{{ editMode ? 'Edit Variant' : 'Create Variant' }}</h2>
          
          <form @submit.prevent="saveVariant">
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Product <span class="text-red-500">*</span>
                </label>
                <select 
                  v-model="form.product_id" 
                  required
                  :disabled="editMode"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                >
                  <option value="">Select Product</option>
                  <option v-for="product in products" :key="product.id" :value="product.id">
                    {{ product.name }}
                  </option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Size</label>
                <input 
                  v-model="form.size" 
                  type="text"
                  placeholder="e.g., S, M, L, XL"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Color</label>
                <input 
                  v-model="form.color" 
                  type="text"
                  placeholder="e.g., Red, Blue, Black"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Stock <span class="text-red-500">*</span>
                </label>
                <input 
                  v-model.number="form.stock" 
                  type="number"
                  required
                  min="0"
                  placeholder="0"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
              </div>
            </div>

            <div class="flex gap-3 mt-6">
              <button 
                type="button"
                @click="closeModal"
                class="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit"
                :disabled="saving"
                class="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:bg-blue-400"
              >
                {{ saving ? 'Saving...' : (editMode ? 'Update' : 'Create') }}
              </button>
            </div>
          </form>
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
import api from '../../api'; // Import your existing API configuration

const variants = ref([]);
const products = ref([]);
const loading = ref(false);
const saving = ref(false);
const showModal = ref(false);
const editMode = ref(false);

const filters = ref({
  search: '',
  productId: '',
  stockStatus: ''
});

const form = ref({
  product_id: '',
  size: '',
  color: '',
  stock: 0
});

const toast = ref({
  show: false,
  message: '',
  type: 'success'
});

// Stats
const stats = computed(() => ({
  total: variants.value.length,
  inStock: variants.value.filter(v => v.stock > 10).length,
  lowStock: variants.value.filter(v => v.stock > 0 && v.stock <= 10).length,
  outOfStock: variants.value.filter(v => v.stock === 0).length
}));

// Filtered variants
const filteredVariants = computed(() => {
  let result = variants.value;

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase();
    result = result.filter(v => 
      v.Product?.name?.toLowerCase().includes(search) ||
      v.size?.toLowerCase().includes(search) ||
      v.color?.toLowerCase().includes(search)
    );
  }

  if (filters.value.productId) {
    result = result.filter(v => v.product_id === parseInt(filters.value.productId));
  }

  if (filters.value.stockStatus === 'in-stock') {
    result = result.filter(v => v.stock > 10);
  } else if (filters.value.stockStatus === 'low-stock') {
    result = result.filter(v => v.stock > 0 && v.stock <= 10);
  } else if (filters.value.stockStatus === 'out-of-stock') {
    result = result.filter(v => v.stock === 0);
  }

  return result;
});

// Toast notification
const showToast = (message, type = 'success') => {
  toast.value = { show: true, message, type };
  setTimeout(() => {
    toast.value.show = false;
  }, 3000);
};

// Fetch all variants from all products
const fetchVariants = async () => {
  loading.value = true;
  try {
    // First get all products
    const productsResponse = await api.products.getAll();
    const allProducts = productsResponse.data.data || [];
    
    // Then fetch variants for each product
    const variantsPromises = allProducts.map(async (product) => {
      try {
        const variantsResponse = await api.variants.getByProduct(product.id);
        return variantsResponse.data.data || [];
      } catch (error) {
        console.error(`Error fetching variants for product ${product.id}:`, error);
        return [];
      }
    });
    
    const variantsArrays = await Promise.all(variantsPromises);
    variants.value = variantsArrays.flat();
    
    showToast(`Loaded ${variants.value.length} variants`, 'success');
  } catch (error) {
    console.error('Error fetching variants:', error);
    showToast('Failed to load variants', 'error');
  } finally {
    loading.value = false;
  }
};

const fetchProducts = async () => {
  try {
    const response = await api.products.getAll();
    products.value = response.data.data || [];
  } catch (error) {
    console.error('Error fetching products:', error);
    showToast('Failed to load products', 'error');
  }
};

// Modal functions
const openCreateModal = () => {
  editMode.value = false;
  form.value = { product_id: '', size: '', color: '', stock: 0 };
  showModal.value = true;
};

const openEditModal = (variant) => {
  editMode.value = true;
  form.value = {
    id: variant.id,
    product_id: variant.product_id,
    size: variant.size || '',
    color: variant.color || '',
    stock: variant.stock
  };
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  form.value = { product_id: '', size: '', color: '', stock: 0 };
};

// CRUD operations
const saveVariant = async () => {
  saving.value = true;
  try {
    if (editMode.value) {
      // Update existing variant
      await api.variants.update(form.value.id, {
        size: form.value.size,
        color: form.value.color,
        stock: form.value.stock
      });
      showToast('Variant updated successfully', 'success');
    } else {
      // Create new variant
      await api.variants.create({
        product_id: form.value.product_id,
        size: form.value.size,
        color: form.value.color,
        stock: form.value.stock
      });
      showToast('Variant created successfully', 'success');
    }
    
    await fetchVariants();
    closeModal();
  } catch (error) {
    console.error('Error saving variant:', error);
    const errorMsg = error.response?.data?.message || 'Failed to save variant';
    showToast(errorMsg, 'error');
  } finally {
    saving.value = false;
  }
};

const updateStockManual = async (variant, newStock) => {
  const stock = parseInt(newStock) || 0;
  try {
    await api.variants.updateStock(variant.id, { stock });
    variant.stock = stock;
    showToast('Stock updated', 'success');
  } catch (error) {
    console.error('Error updating stock:', error);
    showToast('Failed to update stock', 'error');
    await fetchVariants();
  }
};

const adjustStock = async (variant, adjustment) => {
  try {
    await api.variants.updateStock(variant.id, { adjustment });
    variant.stock = Math.max(0, variant.stock + adjustment);
    showToast('Stock adjusted', 'success');
  } catch (error) {
    console.error('Error adjusting stock:', error);
    showToast('Failed to adjust stock', 'error');
    await fetchVariants();
  }
};

const confirmDelete = async (id) => {
  if (!confirm('Are you sure you want to delete this variant?')) return;
  
  try {
    await api.variants.delete(id);
    showToast('Variant deleted successfully', 'success');
    await fetchVariants();
  } catch (error) {
    console.error('Error deleting variant:', error);
    showToast('Failed to delete variant', 'error');
  }
};

const resetFilters = () => {
  filters.value = { search: '', productId: '', stockStatus: '' };
};

const getStockStatus = (stock) => {
  if (stock === 0) return 'Out of Stock';
  if (stock <= 10) return 'Low Stock';
  return 'In Stock';
};

onMounted(() => {
  fetchProducts();
  fetchVariants();
});
</script>

<style scoped>
input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  opacity: 1;
}
</style>