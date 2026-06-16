<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-8xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <h1 class="text-3xl font-bold text-gray-900">My Profile</h1>
        <p class="text-gray-600 mt-1">Manage your account information and preferences</p>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="bg-white rounded-lg shadow-sm p-12 text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p class="text-gray-600 mt-4">Loading profile...</p>
      </div>

      <!-- Profile Content -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Left Sidebar - Profile Card -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-lg shadow-sm p-6 sticky top-6">
            <!-- Avatar -->
            <div class="flex flex-col items-center mb-6">
              <div class="relative">
                <div class="h-32 w-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                  <span class="text-white font-bold text-4xl">
                    {{ getInitials(user.name) }}
                  </span>
                </div>
                <div class="absolute bottom-0 right-0 bg-green-500 h-8 w-8 rounded-full border-4 border-white flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                  </svg>
                </div>
              </div>
              <h2 class="text-2xl font-bold text-gray-900 mt-4">{{ user.name }}</h2>
              <p class="text-gray-600">{{ user.email }}</p>
              <span 
                :class="{
                  'bg-purple-100 text-purple-800': user.role === 'admin',
                  'bg-green-100 text-green-800': user.role === 'user'
                }"
                class="mt-3 px-4 py-1 inline-flex text-sm leading-5 font-semibold rounded-full"
              >
                {{ user.role === 'admin' ? '👑 Admin' : '👤 User' }}
              </span>
            </div>

            <!-- Quick Stats -->
            <div class="border-t border-gray-200 pt-6 space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-gray-600">Member Since</span>
                <span class="font-semibold text-gray-900">{{ formatDate(user.created_at) }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-gray-600">Total Orders</span>
                <span class="font-semibold text-gray-900">{{ stats.totalOrders }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-gray-600">Wishlist Items</span>
                <span class="font-semibold text-gray-900">{{ stats.wishlistItems }}</span>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="mt-6 space-y-3">
              <button 
                @click="activeTab = 'orders'"
                class="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                </svg>
                View Orders
              </button>
              <button 
                @click="goToWishlist"
                class="w-full bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                </svg>
                View Wishlist
              </button>
            </div>
          </div>
        </div>

        <!-- Right Content - Tabs -->
        <div class="lg:col-span-2">
          <!-- Tab Navigation -->
          <div class="bg-white rounded-t-lg shadow-sm">
            <div class="border-b border-gray-200">
              <nav class="flex -mb-px">
                <button
                  v-for="tab in tabs"
                  :key="tab.id"
                  @click="activeTab = tab.id"
                  :class="{
                    'border-blue-500 text-blue-600': activeTab === tab.id,
                    'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300': activeTab !== tab.id
                  }"
                  class="flex-1 py-4 px-6 text-center border-b-2 font-medium text-sm transition-colors"
                >
                  {{ tab.label }}
                </button>
              </nav>
            </div>
          </div>

          <!-- Tab Content -->
          <div class="bg-white rounded-b-lg shadow-sm p-6">
            <!-- Profile Information Tab -->
            <div v-if="activeTab === 'profile'" class="space-y-6">
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Personal Information</h3>
              
              <form @submit.prevent="updateProfile">
                <div class="space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      Full Name <span class="text-red-500">*</span>
                    </label>
                    <input 
                      v-model="profileForm.name" 
                      type="text"
                      required
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      Email Address <span class="text-red-500">*</span>
                    </label>
                    <input 
                      v-model="profileForm.email" 
                      type="email"
                      required
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input 
                      v-model="profileForm.phone" 
                      type="tel"
                      placeholder="+1234567890"
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <textarea 
                      v-model="profileForm.address" 
                      rows="3"
                      placeholder="123 Main St, City, Country"
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    ></textarea>
                  </div>
                </div>

                <div class="flex gap-3 mt-6">
                  <button 
                    type="button"
                    @click="resetProfileForm"
                    class="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    :disabled="saving"
                    class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:bg-blue-400"
                  >
                    {{ saving ? 'Saving...' : 'Save Changes' }}
                  </button>
                </div>
              </form>
            </div>

            <!-- Security Tab -->
            <div v-if="activeTab === 'security'" class="space-y-6">
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Change Password</h3>
              
              <form @submit.prevent="changePassword">
                <div class="space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      Current Password <span class="text-red-500">*</span>
                    </label>
                    <input 
                      v-model="passwordForm.currentPassword" 
                      type="password"
                      required
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      New Password <span class="text-red-500">*</span>
                    </label>
                    <input 
                      v-model="passwordForm.newPassword" 
                      type="password"
                      required
                      minlength="6"
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                    <p class="text-xs text-gray-500 mt-1">Minimum 6 characters</p>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      Confirm New Password <span class="text-red-500">*</span>
                    </label>
                    <input 
                      v-model="passwordForm.confirmPassword" 
                      type="password"
                      required
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                  </div>
                </div>

                <div class="flex gap-3 mt-6">
                  <button 
                    type="button"
                    @click="resetPasswordForm"
                    class="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    :disabled="saving"
                    class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:bg-blue-400"
                  >
                    {{ saving ? 'Updating...' : 'Update Password' }}
                  </button>
                </div>
              </form>
            </div>

            <!-- Orders Tab -->
            <div v-if="activeTab === 'orders'" class="space-y-6">
              <div class="flex justify-between items-center mb-4">
                <h3 class="text-xl font-semibold text-gray-900">Order History</h3>
                <button 
                  @click="fetchOrders"
                  class="text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clip-rule="evenodd" />
                  </svg>
                  Refresh
                </button>
              </div>

              <!-- Orders List -->
              <div v-if="orders.length === 0" class="text-center py-12">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-gray-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <h4 class="text-lg font-semibold text-gray-900 mt-4">No orders yet</h4>
                <p class="text-gray-600 mt-2">Start shopping to see your orders here</p>
                <button 
                  @click="goToProducts"
                  class="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  Browse Products
                </button>
              </div>

              <div v-else class="space-y-4">
                <div 
                  v-for="order in orders" 
                  :key="order.id"
                  class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div class="flex justify-between items-start mb-3">
                    <div>
                      <h4 class="font-semibold text-gray-900">Order #{{ order.id }}</h4>
                      <p class="text-sm text-gray-600">{{ formatDate(order.created_at) }}</p>
                    </div>
                    <span 
                      :class="{
                        'bg-yellow-100 text-yellow-800': order.status === 'pending',
                        'bg-blue-100 text-blue-800': order.status === 'paid',
                        'bg-purple-100 text-purple-800': order.status === 'shipped',
                        'bg-green-100 text-green-800': order.status === 'completed',
                        'bg-red-100 text-red-800': order.status === 'cancelled'
                      }"
                      class="px-3 py-1 text-xs font-semibold rounded-full"
                    >
                      {{ order.status.toUpperCase() }}
                    </span>
                  </div>
                  
                  <div class="flex justify-between items-center">
                    <div class="text-sm text-gray-600">
                      <span>{{ order.items?.length || 0 }} items</span>
                      <span class="mx-2">•</span>
                      <span class="font-semibold text-gray-900">${order.total_price}</span>
                    </div>
                    <button 
                      @click="viewOrder(order.id)"
                      class="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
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
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api';

const router = useRouter();

const user = ref({});
const orders = ref([]);
const loading = ref(false);
const saving = ref(false);
const activeTab = ref('profile');

const stats = ref({
  totalOrders: 0,
  wishlistItems: 0
});

const tabs = [
  { id: 'profile', label: 'Profile' },
  { id: 'security', label: 'Security' },
  { id: 'orders', label: 'Orders' }
];

const profileForm = ref({
  name: '',
  email: '',
  phone: '',
  address: ''
});

const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
});

const toast = ref({
  show: false,
  message: '',
  type: 'success'
});

// Toast notification
const showToast = (message, type = 'success') => {
  toast.value = { show: true, message, type };
  setTimeout(() => {
    toast.value.show = false;
  }, 3000);
};

// Fetch user profile
const fetchProfile = async () => {
  loading.value = true;
  try {
    const response = await api.auth.getMe();
    user.value = response.data.data;
    
    // Populate form
    profileForm.value = {
      name: user.value.name || '',
      email: user.value.email || '',
      phone: user.value.phone || '',
      address: user.value.address || ''
    };
  } catch (error) {
    console.error('Error fetching profile:', error);
    showToast('Failed to load profile', 'error');
  } finally {
    loading.value = false;
  }
};

// Fetch orders
const fetchOrders = async () => {
  try {
    const response = await api.orders.getAll();
    orders.value = response.data.data || [];
    stats.value.totalOrders = orders.value.length;
  } catch (error) {
    console.error('Error fetching orders:', error);
  }
};

// Fetch wishlist count
const fetchWishlistCount = async () => {
  try {
    const response = await api.wishlist.get();
    stats.value.wishlistItems = response.data.data?.length || 0;
  } catch (error) {
    console.error('Error fetching wishlist:', error);
  }
};

// Update profile
const updateProfile = async () => {
  saving.value = true;
  try {
    await api.users.update(user.value.id, profileForm.value);
    user.value = { ...user.value, ...profileForm.value };
    showToast('Profile updated successfully', 'success');
  } catch (error) {
    console.error('Error updating profile:', error);
    showToast(error.response?.data?.message || 'Failed to update profile', 'error');
  } finally {
    saving.value = false;
  }
};

// Change password
const changePassword = async () => {
  if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
    showToast('Passwords do not match', 'error');
    return;
  }

  if (passwordForm.value.newPassword.length < 6) {
    showToast('Password must be at least 6 characters', 'error');
    return;
  }

  saving.value = true;
  try {
    // You'll need to add a change password endpoint to your API
    await api.users.update(user.value.id, {
      password: passwordForm.value.newPassword
    });
    showToast('Password changed successfully', 'success');
    resetPasswordForm();
  } catch (error) {
    console.error('Error changing password:', error);
    showToast(error.response?.data?.message || 'Failed to change password', 'error');
  } finally {
    saving.value = false;
  }
};

// Reset forms
const resetProfileForm = () => {
  profileForm.value = {
    name: user.value.name || '',
    email: user.value.email || '',
    phone: user.value.phone || '',
    address: user.value.address || ''
  };
};

const resetPasswordForm = () => {
  passwordForm.value = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };
};

// Navigation
const viewOrder = (orderId) => {
  router.push(`/orders/${orderId}`);
};

const goToProducts = () => {
  router.push('/products');
};

const goToWishlist = () => {
  router.push('/wishlist');
};

// Helpers
const getInitials = (name) => {
  if (!name) return '?';
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

onMounted(() => {
  fetchProfile();
  fetchOrders();
  fetchWishlistCount();
});
</script>

<style scoped>
/* Smooth transitions */
* {
  transition: all 0.2s ease;
}
</style>