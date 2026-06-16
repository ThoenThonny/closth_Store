<template>
  <div class="orders-page bg-gray-50 min-h-screen py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-3xl font-bold mb-8">📦 ការបញ្ជាទិញរបស់ខ្ញុំ / My Orders</h1>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-20">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p class="mt-4">កំពុងផ្ទុក... / Loading...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="orders.length === 0" class="bg-white rounded-lg shadow-lg p-12 text-center">
        <svg class="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p class="text-xl text-gray-600 mb-6">អ្នកមិនទាន់មានការបញ្ជាទិញ / You don't have any orders yet</p>
        <router-link to="/products" class="btn-primary inline-block">
          ចាប់ផ្តើមទិញឥឡូវ / Start Shopping
        </router-link>
      </div>

      <!-- Orders List -->
      <div v-else class="space-y-6">
        <div 
          v-for="order in orders" 
          :key="order.id"
          class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
        >
          <!-- Order Header -->
          <div class="bg-gray-50 px-6 py-4 border-b flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 class="text-lg font-semibold">Order #{{ order.id }}</h3>
              <p class="text-sm text-gray-600">{{ formatDate(order.created_at) }}</p>
            </div>
            <div class="flex items-center gap-4">
              <span :class="getStatusClass(order.status)" class="px-4 py-1.5 rounded-full text-sm font-medium">
                {{ getStatusText(order.status) }}
              </span>
              <span class="text-2xl font-bold text-primary">${{ order.total_price }}</span>
            </div>
          </div>

          <!-- Order Items -->
          <div class="p-6">
            <div class="space-y-4 mb-6">
              <div 
                v-for="item in order.items" 
                :key="item.id"
                class="flex gap-4 pb-4 border-b last:border-b-0"
              >
                <img 
                  :src="item.variant?.Product?.image_url || 'https://via.placeholder.com/80'" 
                  :alt="item.variant?.Product?.name"
                  class="w-20 h-20 object-cover rounded"
                >
                <div class="flex-1">
                  <h4 class="font-semibold">{{ item.variant?.Product?.name }}</h4>
                  <p class="text-sm text-gray-600">{{ item.variant?.Product?.brand }}</p>
                  <p class="text-xs text-gray-500 mt-1">
                    Size: {{ item.variant?.size }} • Color: {{ item.variant?.color }}
                  </p>
                  <p class="text-sm font-medium mt-1">
                    ${{ item.price }} × {{ item.quantity }} = ${{ (item.price * item.quantity).toFixed(2) }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Order Details -->
            <div class="grid md:grid-cols-2 gap-6 bg-gray-50 p-4 rounded-lg">
              <div>
                <h4 class="font-semibold mb-2">📍 អាសយដ្ឋានដឹកជញ្ជូន / Shipping Address</h4>
                <p class="text-sm text-gray-700 whitespace-pre-line">{{ order.shipping_address }}</p>
              </div>
              <div>
                <h4 class="font-semibold mb-2">💳 វិធីបង់ប្រាក់ / Payment Method</h4>
                <p class="text-sm text-gray-700">{{ getPaymentMethod(order.payment_method) }}</p>
                
                <h4 class="font-semibold mt-4 mb-2">👤 អតិថិជន / Customer</h4>
                <p class="text-sm text-gray-700">{{ order.User?.name }}</p>
                <p class="text-sm text-gray-600">{{ order.User?.email }}</p>
                <p class="text-sm text-gray-600">{{ order.User?.phone }}</p>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex gap-4 mt-6">
              <button 
                @click="viewOrderDetail(order.id)"
                class="flex-1 bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition"
              >
                👁️ មើលលម្អិត / View Details
              </button>
              <button 
                v-if="canCancel(order.status)"
                @click="cancelOrder(order.id)"
                class="px-6 py-2 border-2 border-red-500 text-red-500 rounded-lg hover:bg-red-50 transition"
              >
                ❌ បោះបង់ / Cancel Order
              </button>
              <button 
                class="px-6 py-2 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 transition"
              >
                🔄 ទិញម្តងទៀត / Reorder
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Summary Stats -->
      <div v-if="orders.length > 0" class="grid md:grid-cols-4 gap-6 mt-8">
        <div class="bg-white rounded-lg shadow p-6">
          <p class="text-gray-600 text-sm">សរុប / Total Orders</p>
          <p class="text-3xl font-bold text-gray-900 mt-2">{{ orders.length }}</p>
        </div>
        <div class="bg-white rounded-lg shadow p-6">
          <p class="text-gray-600 text-sm">កំពុងដំណើរការ / Pending</p>
          <p class="text-3xl font-bold text-yellow-600 mt-2">{{ pendingCount }}</p>
        </div>
        <div class="bg-white rounded-lg shadow p-6">
          <p class="text-gray-600 text-sm">បានបញ្ចប់ / Completed</p>
          <p class="text-3xl font-bold text-green-600 mt-2">{{ completedCount }}</p>
        </div>
        <div class="bg-white rounded-lg shadow p-6">
          <p class="text-gray-600 text-sm">ចំណាយសរុប / Total Spent</p>
          <p class="text-3xl font-bold text-primary mt-2">${{ totalSpent }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useOrderStore } from '../store/order';
import api from '../api';

const router = useRouter();
const orderStore = useOrderStore();

const loading = ref(true);
const orders = ref([]);

const pendingCount = computed(() => 
  orders.value.filter(o => o.status === 'pending').length
);

const completedCount = computed(() => 
  orders.value.filter(o => o.status === 'completed').length
);

const totalSpent = computed(() => 
  orders.value.reduce((sum, o) => sum + parseFloat(o.total_price), 0).toFixed(2)
);

onMounted(async () => {
  await fetchOrders();
});

const fetchOrders = async () => {
  try {
    loading.value = true;
    const response = await api.orders.getAll();
    orders.value = response.data.data;
  } catch (error) {
    console.error('Failed to fetch orders:', error);
  } finally {
    loading.value = false;
  }
};

const getStatusClass = (status) => {
  const classes = {
    pending: 'bg-yellow-100 text-yellow-800',
    paid: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  };
  return classes[status] || 'bg-gray-100 text-gray-800';
};

const getStatusText = (status) => {
  const texts = {
    pending: '⏳ កំពុងរង់ចាំ / Pending',
    paid: '💰 បានបង់ប្រាក់ / Paid',
    shipped: '🚚 កំពុងដឹកជញ្ជូន / Shipped',
    completed: '✅ បានបញ្ចប់ / Completed',
    cancelled: '❌ បានលុបចោល / Cancelled'
  };
  return texts[status] || status;
};

const getPaymentMethod = (method) => {
  const methods = {
    credit_card: '💳 Credit Card',
    cash_on_delivery: '💵 Cash on Delivery / បង់ពេលទទួល',
    bank_transfer: '🏦 Bank Transfer'
  };
  return methods[method] || method;
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('km-KH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const canCancel = (status) => {
  return ['pending', 'paid'].includes(status);
};

const viewOrderDetail = (id) => {
  router.push(`/orders/${id}`);
};

const cancelOrder = async (id) => {
  if (!confirm('តើអ្នកប្រាកដថាចង់បោះបង់ការបញ្ជាទិញនេះ? / Are you sure you want to cancel this order?')) {
    return;
  }

  try {
    await api.orders.cancel(id);
    alert('✅ បានបោះបង់ការបញ្ជាទិញ / Order cancelled successfully!');
    await fetchOrders();
  } catch (error) {
    alert('❌ បរាជ័យ! / Failed! ' + (error.response?.data?.message || ''));
  }
};
</script>