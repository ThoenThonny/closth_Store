<template>
  <div class="admin-dashboard space-y-8">
    
    <div>
      <h1 class="text-2xl font-bold tracking-tight text-slate-900">Dashboard Overview</h1>
      <p class="text-sm text-slate-500 mt-1">Real-time store performance data metrics and platform activity metrics.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      
      <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm shadow-slate-100/40">
        <div class="flex items-center justify-between">
          <div class="space-y-2">
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Total Products</span>
            <h3 class="text-3xl font-bold tracking-tight text-slate-900">{{ stats.totalProducts }}</h3>
          </div>
          <div class="bg-slate-50 text-slate-600 border border-slate-100 p-3 rounded-xl shadow-inner">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm shadow-slate-100/40">
        <div class="flex items-center justify-between">
          <div class="space-y-2">
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Total Orders</span>
            <h3 class="text-3xl font-bold tracking-tight text-slate-900">{{ stats.totalOrders }}</h3>
          </div>
          <div class="bg-slate-50 text-slate-600 border border-slate-100 p-3 rounded-xl shadow-inner">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm shadow-slate-100/40">
        <div class="flex items-center justify-between">
          <div class="space-y-2">
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Active Accounts</span>
            <h3 class="text-3xl font-bold tracking-tight text-slate-900">{{ stats.totalUsers }}</h3>
          </div>
          <div class="bg-slate-50 text-slate-600 border border-slate-100 p-3 rounded-xl shadow-inner">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm shadow-slate-100/40">
        <div class="flex items-center justify-between">
          <div class="space-y-2">
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Gross Revenue</span>
            <h3 class="text-3xl font-bold tracking-tight text-slate-900">${{ stats.totalRevenue }}</h3>
          </div>
          <div class="bg-slate-50 text-slate-600 border border-slate-100 p-3 rounded-xl shadow-inner">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div class="flex items-center gap-2.5">
          <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7 12l3-3 3 3 4-4M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          <div>
            <h2 class="font-bold text-slate-900 text-base">អត្រាការលក់ប្រចាំខែនិងឆ្នាំ / Monthly Sales Revenue</h2>
            <p class="text-xs text-slate-400 mt-0.5">Analytical distribution of storefront checkouts.</p>
          </div>
        </div>
        
        <div class="relative">
          <select 
            v-model="selectedYear" 
            @change="processChartData"
            class="text-xs bg-slate-50 border border-slate-200 rounded-xl py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-semibold text-slate-700 appearance-none cursor-pointer"
          >
            <option v-for="year in availableYears" :key="year" :value="year">ឆ្នាំ {{ year }}</option>
          </select>
          <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
          </div>
        </div>
      </div>

      <div class="h-80 w-full relative pt-2">
        <Bar v-if="chartDataReady" :data="chartData" :options="chartOptions" />
        <div v-else class="h-full w-full flex items-center justify-center text-slate-400 text-sm italic">
          Processing layout graphs telemetry logs...
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <router-link to="/admin/categories" class="group bg-white rounded-2xl border border-slate-200/80 p-6 hover:border-indigo-300 shadow-sm shadow-slate-100/40 hover:shadow-md transition-all flex items-start gap-4">
        <div class="bg-slate-50 border border-slate-100 p-3 rounded-xl text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:border-indigo-100 transition-colors">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
        </div>
        <div>
          <h3 class="text-base font-bold text-slate-900 mb-0.5 group-hover:text-indigo-600 transition-colors">Taxonomy Structures</h3>
          <p class="text-xs text-slate-500 font-medium">Configure store taxonomy, categories metadata parameters, global flags.</p>
        </div>
      </router-link>

      <router-link to="/admin/orders" class="group bg-white rounded-2xl border border-slate-200/80 p-6 hover:border-indigo-300 shadow-sm shadow-slate-100/40 hover:shadow-md transition-all flex items-start gap-4">
        <div class="bg-slate-50 border border-slate-100 p-3 rounded-xl text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:border-indigo-100 transition-colors">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <div>
          <h3 class="text-base font-bold text-slate-900 mb-0.5 group-hover:text-indigo-600 transition-colors">Order Ledgers Processing</h3>
          <p class="text-xs text-slate-500 font-medium">Verify historical logs ledger details, fulfillment paths tracking, statuses overrides.</p>
        </div>
      </router-link>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../../api';

// Chart.js Module Registration Bindings Components
import { Bar } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const stats = ref({
  totalProducts: 0,
  totalOrders: 0,
  totalUsers: 0,
  totalRevenue: 0
});

// Graph Component Engine Processing Reactive States
const allOrdersRaw = ref([]);
const availableYears = ref([]);
const selectedYear = ref(new Date().getFullYear());
const chartDataReady = ref(false);
const chartData = ref({ labels: [], datasets: [] });

// Monochromatic Chart.js Theme Configurations
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false }
  },
  scales: {
    y: {
      grid: { color: '#f1f5f9' },
      ticks: { color: '#94a3b8', font: { size: 11 } }
    },
    x: {
      grid: { display: false },
      ticks: { color: '#64748b', font: { size: 11, weight: '600' } }
    }
  }
};

onMounted(async () => {
  await fetchDashboardData();
});

const fetchDashboardData = async () => {
  try {
    const productsRes = await api.products.getAll();
    stats.value.totalProducts = productsRes.data.count || productsRes.data.data.length;

    const ordersRes = await api.orders.getAll();
    allOrdersRaw.value = ordersRes.data.data;
    stats.value.totalOrders = allOrdersRaw.value.length;
    stats.value.totalRevenue = allOrdersRaw.value.reduce((sum, order) => sum + parseFloat(order.total_price), 0).toFixed(2);

    const usersRes = await api.users.getAll();
    stats.value.totalUsers = usersRes.data.count || usersRes.data.data.length;

    // Process Years and populate Graph Metrics Canvas loops
    extractAvailableYears();
    processChartData();

  } catch (error) {
    console.error('Failed to fetch dashboard data:', error);
  }
};

// Filters list of array structures to get distinct checkout year indices
const extractAvailableYears = () => {
  const yearsSet = new Set();
  allOrdersRaw.value.forEach(order => {
    if (order.created_at) {
      const year = new Date(order.created_at).getFullYear();
      yearsSet.add(year);
    }
  });
  if (yearsSet.size === 0) yearsSet.add(new Date().getFullYear());
  availableYears.value = Array.from(yearsSet).sort((a, b) => b - a);
  if (!availableYears.value.includes(selectedYear.value)) {
    selectedYear.value = availableYears.value[0];
  }
};

// Maps backend order array sets into localized monthly metrics
const processChartData = () => {
  chartDataReady.value = false;
  
  // Initialize Khmer Month structures array indices variables logs
  const khmerMonths = ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'];
  const monthlyRevenueAccumulator = Array(12).fill(0);

  allOrdersRaw.value.forEach(order => {
    if (!order.created_at) return;
    const dateObj = new Date(order.created_at);
    
    if (dateObj.getFullYear() === parseInt(selectedYear.value)) {
      const monthIndex = dateObj.getMonth();
      monthlyRevenueAccumulator[monthIndex] += parseFloat(order.total_price || 0);
    }
  });

  // Assign datasets back onto the active Chart canvas parameters definitions
  chartData.value = {
    labels: khmerMonths,
    datasets: [
      {
        label: 'ចំណូលសរុប ($)',
        backgroundColor: '#4f46e5', // Clean uniform core Indigo branding match
        hoverBackgroundColor: '#3730a3',
        borderRadius: 8,
        data: monthlyRevenueAccumulator.map(val => parseFloat(val.toFixed(2)))
      }
    ]
  };

  chartDataReady.value = true;
};
</script>

<style scoped>
select {
  background-image: none;
}
</style>