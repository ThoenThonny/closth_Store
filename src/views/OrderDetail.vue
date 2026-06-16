<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
    <div class="w-full mx-auto">
      <button 
        @click="goBack"
        class="group flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 transition-all duration-200 no-print"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 transition-transform group-hover:-translate-x-1" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
        </svg>
        <span class="text-sm font-medium">Back to Orders</span>
      </button>

      <div v-if="loading" class="space-y-6">
        <div class="bg-white rounded-2xl shadow-sm p-6 animate-pulse">
          <div class="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div class="h-4 bg-gray-200 rounded w-1/3"></div>
        </div>
        <div class="grid md:grid-cols-3 gap-6">
          <div class="md:col-span-2 space-y-6">
            <div class="bg-white rounded-2xl shadow-sm p-6 h-96"></div>
            <div class="bg-white rounded-2xl shadow-sm p-6 h-64"></div>
          </div>
          <div class="space-y-6">
            <div class="bg-white rounded-2xl shadow-sm p-6 h-48"></div>
            <div class="bg-white rounded-2xl shadow-sm p-6 h-48"></div>
          </div>
        </div>
      </div>

      <div v-else-if="!order" class="bg-white rounded-2xl shadow-sm p-12 text-center">
        <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 class="text-2xl font-bold text-gray-900 mt-4">Order not found</h3>
        <p class="text-gray-500 mt-2">The order you're looking for doesn't exist</p>
        <button @click="goBack" class="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl transition-all shadow-sm hover:shadow">Go Back</button>
      </div>

      <div v-else class="space-y-6">
        <div class="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div class="flex items-center gap-3 flex-wrap">
                <h1 class="text-3xl font-bold text-gray-900">Order #{{ order.id }}</h1>
                <span :class="statusBadgeClass(order.status)" class="px-3 py-1 text-xs font-semibold rounded-full">
                  {{ getStatusLabel(order.status) }}
                </span>
              </div>
              <p class="text-gray-500 mt-1 text-sm">Placed on {{ formatDate(order.created_at) }}</p>
            </div>
            <button 
              v-if="order.status !== 'cancelled' && order.status !== 'completed'"
              @click="confirmCancel"
              class="px-5 py-2 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-medium rounded-xl transition-colors no-print"
            >
              Cancel Order
            </button>
          </div>
        </div>

        <div class="grid lg:grid-cols-3 gap-6">
          <div class="lg:col-span-2">
            <div class="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
              <div class="p-5 border-b border-gray-100">
                <div class="flex items-center justify-between">
                  <h2 class="text-lg font-semibold text-gray-900">Delivery Tracking Map</h2>
                  <div class="flex gap-2">
                    <button @click="refreshMap" class="p-1.5 text-gray-400 hover:text-gray-600 transition-colors" title="Refresh map">
                      <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </button>
                    <button v-if="droneInfo && droneInfo.current_location" @click="centerOnDrone" class="p-1.5 text-gray-400 hover:text-gray-600 transition-colors" title="Center on drone">
                      <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              <div class="relative">
                <div v-if="!order.latitude || !order.longitude" class="h-96 bg-gray-50 flex flex-col items-center justify-center text-center p-8">
                  <svg class="w-16 h-16 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4" />
                  </svg>
                  <h3 class="text-lg font-medium text-gray-700">No delivery location</h3>
                  <p class="text-gray-500 text-sm mt-1">This order doesn't have saved coordinates.</p>
                </div>
                <div v-else>
                  <div id="tracking-map" class="h-96 w-full bg-gray-100"></div>
                  <div v-if="mapError" class="absolute inset-0 bg-red-50/90 backdrop-blur-sm flex items-center justify-center">
                    <div class="text-center p-6">
                      <svg class="w-12 h-12 text-red-500 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" fill="none"/>
                        <line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" stroke-width="1.5"/>
                        <circle cx="12" cy="16" r="1" fill="currentColor"/>
                      </svg>
                      <p class="text-red-700 font-medium">{{ mapError }}</p>
                      <button @click="retryMap" class="mt-3 px-4 py-1.5 bg-white border border-gray-300 rounded-lg text-sm shadow-sm hover:bg-gray-50">Retry</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="space-y-5">
            <div class="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
              <div class="flex items-center gap-3 mb-4">
                <div class="p-2 bg-blue-50 rounded-xl">
                  <svg class="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 class="font-semibold text-gray-900">Delivery Status</h3>
              </div>
              <div v-if="droneInfo" class="space-y-4">
                <div class="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span class="text-gray-500 text-sm">Drone</span>
                  <span class="font-medium text-gray-900">{{ droneInfo.name || droneInfo.id }}</span>
                </div>
                <div class="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span class="text-gray-500 text-sm">Battery</span>
                  <div class="flex items-center gap-2">
                    <div class="w-24 bg-gray-200 rounded-full h-2">
                      <div class="bg-green-500 h-2 rounded-full" :style="{ width: droneInfo.battery_level + '%' }"></div>
                    </div>
                    <span class="font-medium text-gray-900">{{ droneInfo.battery_level }}%</span>
                  </div>
                </div>
                <div class="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span class="text-gray-500 text-sm">Status</span>
                  <span :class="deliveryStatusClass(droneInfo.delivery_status)" class="px-2 py-0.5 text-xs rounded-full font-medium">
                    {{ formatDeliveryStatus(droneInfo.delivery_status) }}
                  </span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-gray-500 text-sm">Last update</span>
                  <span class="text-sm text-gray-700">{{ droneInfo.last_update ? formatTime(droneInfo.last_update) : '-' }}</span>
                </div>
              </div>
              <div v-else class="text-center py-6">
                <div class="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg class="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p class="text-gray-500 text-sm">No drone assigned yet</p>
              </div>
            </div>

            <div class="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
              <div class="flex items-center gap-3 mb-4">
                <div class="p-2 bg-emerald-50 rounded-xl">
                  <svg class="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 7h6m0 10v-3m-6 3v-3m-6 3h18M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z" />
                  </svg>
                </div>
                <h3 class="font-semibold text-gray-900">Order Summary</h3>
              </div>
              <div class="space-y-3">
                <div class="flex justify-between text-sm">
                  <span class="text-gray-500">Subtotal</span>
                  <span class="font-medium text-gray-900">${{ calculateSubtotal() }}</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-gray-500">Shipping</span>
                  <span class="font-medium text-gray-900">$0.00</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-gray-500">Tax (10%)</span>
                  <span class="font-medium text-gray-900">${{ (parseFloat(order.total_price) * 0.1).toFixed(2) }}</span>
                </div>
                <div class="pt-2 border-t border-gray-100 flex justify-between">
                  <span class="text-base font-semibold text-gray-900">Total</span>
                  <span class="text-xl font-bold text-blue-600">${{ order.total_price }}</span>
                </div>
              </div>
            </div>

            <div class="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
              <div class="flex items-center gap-3 mb-3">
                <div class="p-2 bg-amber-50 rounded-xl">
                  <svg class="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 class="font-semibold text-gray-900">Shipping Address</h3>
              </div>
              <p class="text-sm text-gray-700 whitespace-pre-line">{{ order.shipping_address || 'No address provided' }}</p>
              <p v-if="order.latitude && order.longitude" class="text-xs text-gray-400 mt-2">
                📍 {{ formatCoordinate(order.latitude) }}, {{ formatCoordinate(order.longitude) }}
              </p>
            </div>
          </div>
        </div>

        <div class="grid lg:grid-cols-3 gap-6">
          <div class="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900 mb-6">Order Progress</h2>
            <div class="relative">
              <div class="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
              <div class="absolute left-4 top-0 w-0.5 bg-blue-500 transition-all duration-500" :style="{ height: progressHeight }"></div>
              <div class="space-y-8 relative">
                <div v-for="(step, idx) in orderSteps" :key="step.status" class="flex items-start gap-4">
                  <div :class="isStepCompleted(step.status) ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white border-2 border-gray-300 text-gray-400'" class="w-8 h-8 rounded-full flex items-center justify-center z-10 transition-all">
                    <svg v-if="isStepCompleted(step.status)" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                    <span v-else class="text-sm font-medium">{{ idx + 1 }}</span>
                  </div>
                  <div class="flex-1">
                    <h3 :class="isStepCompleted(step.status) ? 'text-gray-900 font-semibold' : 'text-gray-500'" class="text-sm font-medium">
                      {{ step.label }}
                    </h3>
                    <p class="text-xs text-gray-400 mt-1">{{ step.description }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-2">
            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div class="p-5 border-b border-gray-100">
                <h2 class="text-lg font-semibold text-gray-900">Order Items ({{ order.items?.length || 0 }})</h2>
              </div>
              <div class="divide-y divide-gray-100 max-h-[400px] overflow-y-auto">
                <div v-for="item in order.items" :key="item.id" class="p-4 hover:bg-gray-50 transition">
                  <div class="flex gap-4">
                    <img :src="item.variant?.Product?.image_url || 'https://placehold.co/80x80?text=Product'" class="w-16 h-16 object-cover rounded-xl bg-gray-100" />
                    <div class="flex-1">
                      <h3 class="font-semibold text-gray-900">{{ item.variant?.Product?.name || 'Product' }}</h3>
                      <div class="flex flex-wrap gap-2 mt-1">
                        <span v-if="item.variant?.size" class="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">Size {{ item.variant.size }}</span>
                        <span v-if="item.variant?.color" class="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">Color {{ item.variant.color }}</span>
                        <span class="text-xs text-gray-500">Qty: {{ item.quantity }}</span>
                      </div>
                      <div class="mt-2 text-right">
                        <p class="text-lg font-bold text-gray-900">${{ (parseFloat(item.price) * item.quantity).toFixed(2) }}</p>
                        <p class="text-xs text-gray-400">${{ item.price }} each</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-3 no-print pt-2">
          <button @click="printInvoice" class="px-5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm font-medium transition flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
            Print Invoice
          </button>
          <router-link to="/support" class="px-5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-sm font-medium transition flex items-center gap-2">
            Need Help?
          </router-link>
        </div>
      </div>

      <div v-if="toast.show" :class="['fixed bottom-4 right-4 px-5 py-3 rounded-xl shadow-lg z-50 flex items-center gap-3 text-sm font-medium transition-all duration-300 no-print', toast.type === 'success' ? 'bg-green-500 text-white' : toast.type === 'error' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white']">
        <span>{{ toast.message }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { io } from 'socket.io-client';
import api from '../api';
import { loadGoogleMapsAPI } from '../utils/loadGoogleMaps';

const route = useRoute();
const router = useRouter();

const order = ref(null);
const loading = ref(false);
const droneInfo = ref(null);
const mapError = ref('');

let map = null;
let destMarker = null;
let droneMarker = null;
let routeLine = null;            // Solid green visual trail polyline
let directionsService = null;     // Engine to fetch real road-snapped paths
let socket = null;
let pollingFallback = null;

const toast = ref({ show: false, message: '', type: 'success' });

const orderSteps = [
  { status: 'pending', label: 'Order Placed', description: 'Your order has been received' },
  { status: 'paid', label: 'Payment Confirmed', description: 'Payment has been processed' },
  { status: 'shipped', label: 'Order Shipped', description: 'Your order is on the way' },
  { status: 'completed', label: 'Delivered', description: 'Order has been delivered' }
];
const statusOrder = ['pending', 'paid', 'shipped', 'completed'];

const progressHeight = computed(() => {
  if (!order.value) return '0%';
  const idx = statusOrder.indexOf(order.value.status);
  if (idx === -1) return '0%';
  return `${(idx / (statusOrder.length - 1)) * 100}%`;
});

const showToast = (msg, type = 'success') => {
  toast.value = { show: true, message: msg, type };
  setTimeout(() => (toast.value.show = false), 3000);
};

const fetchOrder = async () => {
  loading.value = true;
  mapError.value = '';
  try {
    const id = route.params.id;
    const res = await api.orders.getById(id);
    order.value = res.data.data;
  } catch (err) {
    console.error(err);
    showToast('Failed to load order details', 'error');
  } finally {
    loading.value = false;
  }
};

const formatCoordinate = (coord) => {
  if (coord === undefined || coord === null) return 'N/A';
  const num = parseFloat(coord);
  return isNaN(num) ? coord : num.toFixed(5);
};

const initMap = async () => {
  if (!order.value?.latitude || !order.value?.longitude) return;
  const key = import.meta.env.VITE_GOOGLE_MAPS_KEY;
  if (!key) {
    mapError.value = 'Google Maps API key missing';
    return;
  }
  try {
    await loadGoogleMapsAPI(key);
    const lat = parseFloat(order.value.latitude);
    const lng = parseFloat(order.value.longitude);
    
    let el = document.getElementById('tracking-map');
    let attempts = 0;
    while (!el && attempts < 20) {
      await new Promise(r => setTimeout(r, 100));
      el = document.getElementById('tracking-map');
      attempts++;
    }
    if (!el) throw new Error('Map container not found after 2 seconds');
    
    if (map) {
      map.setCenter({ lat, lng });
      if (destMarker) destMarker.setPosition({ lat, lng });
      mapError.value = '';
      return;
    }

    // 1. MATCH VIDEO STYLE: Initialize using Hybrid Satellite map type overlay
    map = new google.maps.Map(el, { 
      center: { lat, lng }, 
      zoom: 16, 
      mapTypeId: 'hybrid', // Real-world map textures layer
      mapTypeControl: false, 
      fullscreenControl: false,
      streetViewControl: false
    });

    directionsService = new google.maps.DirectionsService();

    // 2. BLUE TARGET POINT: Customer delivery placement pin markers
    destMarker = new google.maps.Marker({
      position: { lat, lng },
      map,
      title: 'Your delivery location',
      icon: {
        url: 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png', // High visibility blue target pin
        scaledSize: new google.maps.Size(40, 40)
      }
    });

    // 3. VEHICLE DIRECTIONAL ARROW: Dynamic path pointer from your video
    droneMarker = new google.maps.Marker({
      map: null,
      title: 'Drone Tracker',
      icon: {
        path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW, // Renders an SVG arrow
        scale: 6,
        fillColor: '#10B981', // Neon green center fill matches reference video trail lines
        fillOpacity: 1,
        strokeColor: '#047857',
        strokeWeight: 2,
        anchor: new google.maps.Point(0, 0),
        rotation: 0 // Changes dynamically based on telemetry updates
      }
    });

    // 4. ROUTE TRACE PATTERN: Thick high-contrast track trail design
    routeLine = new google.maps.Polyline({
      path: [],
      geodesic: true,
      strokeColor: '#10B981', // Thick matching neon green
      strokeOpacity: 0.85,
      strokeWeight: 7,        // Thick map path trace line
      map: map
    });

    mapError.value = '';
  } catch (err) {
    console.error(err);
    mapError.value = err.message;
  }
};

const refreshMap = () => {
  if (map && order.value?.latitude && order.value?.longitude) {
    const lat = parseFloat(order.value.latitude);
    const lng = parseFloat(order.value.longitude);
    map.setCenter({ lat, lng });
    map.setZoom(16);
    if (destMarker) destMarker.setPosition({ lat, lng });
  } else {
    initMap();
  }
};

const centerOnDrone = () => {
  if (map && droneInfo.value?.current_location) {
    map.setCenter({
      lat: droneInfo.value.current_location.lat,
      lng: droneInfo.value.current_location.lng
    });
    map.setZoom(17);
  }
};

const retryMap = () => {
  mapError.value = '';
  initMap();
};

const updateDronePosition = (lat, lng, battery = null, status = null, heading = 0) => {
  if (!droneMarker || !map) return;
  const dronePos = new google.maps.LatLng(lat, lng);
  
  // Set coordinates and compute moving bearing rotation heading angle
  droneMarker.setPosition(dronePos);
  
  const currentIcon = droneMarker.getIcon();
  if (currentIcon && heading !== undefined) {
    currentIcon.rotation = Number(heading);
    droneMarker.setIcon(currentIcon);
  }
  droneMarker.setMap(map);

  if (droneInfo.value) {
    if (battery !== null) droneInfo.value.battery_level = battery;
    if (status !== null) droneInfo.value.delivery_status = status;
    droneInfo.value.current_location = { lat, lng };
    droneInfo.value.last_update = new Date().toISOString();
  }

  // Hook directions query to lock paths seamlessly across street segments
  if (destMarker && destMarker.getPosition() && routeLine && directionsService) {
    directionsService.route({
      origin: dronePos,
      destination: destMarker.getPosition(),
      travelMode: google.maps.TravelMode.DRIVING
    }, (result, statusResponse) => {
      if (statusResponse === google.maps.DirectionsStatus.OK) {
        routeLine.setPath(result.routes[0].overview_path);
      } else {
        // Linear fallback trace line if service yields limit issues
        routeLine.setPath([dronePos, destMarker.getPosition()]);
      }
    });
  }

  // Readjust viewer window container parameters
  if (destMarker && destMarker.getPosition()) {
    const bounds = new google.maps.LatLngBounds();
    bounds.extend(destMarker.getPosition());
    bounds.extend(dronePos);
    map.fitBounds(bounds);
  }
};

const connectWebSocket = () => {
  const token = localStorage.getItem('token');
  if (!token) return;
  const wsUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';
  socket = io(wsUrl, { auth: { token }, transports: ['websocket'] });
  socket.on('connect', () => {
    console.log('WebSocket connected');
    if (order.value?.id) socket.emit('track-drone', order.value.id);
  });
  socket.on('drone-location', (data) => {
    if (data.latitude && data.longitude) {
      updateDronePosition(data.latitude, data.longitude, data.battery_level, null, data.heading);
    }
  });
  socket.on('connect_error', () => startPollingFallback());
};

const startPollingFallback = () => {
  if (pollingFallback) clearInterval(pollingFallback);
  pollingFallback = setInterval(async () => {
    if (!order.value || order.value.status === 'completed' || order.value.status === 'cancelled') {
      if (pollingFallback) clearInterval(pollingFallback);
      return;
    }
    try {
      const res = await api.tracking.getDroneTracking(order.value.id);
      const data = res.data.data;
      if (data.drone && data.drone.current_location) {
        droneInfo.value = {
          id: data.drone.id,
          name: data.drone.name,
          battery_level: data.drone.battery_level,
          delivery_status: data.delivery_status,
          current_location: data.drone.current_location,
          last_update: data.drone.last_update
        };
        updateDronePosition(
          data.drone.current_location.lat, 
          data.drone.current_location.lng, 
          data.drone.battery_level, 
          data.delivery_status,
          data.drone.current_location.heading
        );
      }
    } catch (err) { console.error('Polling error', err); }
  }, 4000);
};

const disconnectWebSocket = () => {
  if (socket) { socket.emit('stop-tracking', order.value?.id); socket.disconnect(); socket = null; }
  if (pollingFallback) { clearInterval(pollingFallback); pollingFallback = null; }
};

watch(order, async (newOrder) => {
  if (newOrder && newOrder.latitude && newOrder.longitude) {
    await nextTick();
    setTimeout(async () => {
      await initMap();
      try {
        const res = await api.tracking.getDroneTracking(newOrder.id);
        const data = res.data.data;
        if (data.drone && data.drone.current_location) {
          droneInfo.value = {
            id: data.drone.id,
            name: data.drone.name,
            battery_level: data.drone.battery_level,
            delivery_status: data.delivery_status,
            current_location: data.drone.current_location,
            last_update: data.drone.last_update
          };
          updateDronePosition(
            data.drone.current_location.lat, 
            data.drone.current_location.lng, 
            data.drone.battery_level,
            data.delivery_status,
            data.drone.current_location.heading
          );
        }
      } catch (err) {}
      connectWebSocket();
    }, 500);
  }
}, { immediate: true });

const statusBadgeClass = (status) => ({
  pending: 'bg-yellow-100 text-yellow-700',
  paid: 'bg-blue-100 text-blue-700',
  shipped: 'bg-purple-100 text-purple-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700'
}[status] || 'bg-gray-100 text-gray-700');

const deliveryStatusClass = (status) => ({
  assigned: 'bg-yellow-100 text-yellow-700',
  picked_up: 'bg-indigo-100 text-indigo-700',
  in_transit: 'bg-blue-100 text-blue-700',
  delivered: 'bg-green-100 text-green-700',
  failed: 'bg-red-100 text-red-700'
}[status] || 'bg-gray-100 text-gray-700');

const formatDeliveryStatus = (status) => {
  if (!status) return 'Not assigned';
  const labels = { assigned: 'Assigned', picked_up: 'Picked up', in_transit: 'In transit', delivered: 'Delivered', failed: 'Failed' };
  return labels[status] || status;
};

const isStepCompleted = (stepStatus) => {
  if (!order.value) return false;
  return statusOrder.indexOf(stepStatus) <= statusOrder.indexOf(order.value.status);
};

const calculateSubtotal = () => order.value?.items ? order.value.items.reduce((s,i) => s + parseFloat(i.price)*i.quantity,0).toFixed(2) : '0.00';
const confirmCancel = async () => {
  if (!confirm('Cancel this order?')) return;
  try {
    await api.orders.cancel(order.value.id);
    showToast('Order cancelled', 'success');
    await fetchOrder();
    disconnectWebSocket();
  } catch (err) { showToast(err.response?.data?.message || 'Cancel failed', 'error'); }
};
const printInvoice = () => window.print();
const goBack = () => router.go(-1);
const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit'}) : 'N/A';
const getStatusLabel = (s) => ({ pending:'Pending', paid:'Paid', shipped:'Shipped', completed:'Completed', cancelled:'Cancelled' }[s] || s);
const formatTime = (iso) => iso ? new Date(iso).toLocaleTimeString() : '';

onMounted(() => fetchOrder());
onBeforeUnmount(() => disconnectWebSocket());
</script>

<style scoped>
@media print {
  .no-print { display: none; }
  body { background: white; }
}
</style>