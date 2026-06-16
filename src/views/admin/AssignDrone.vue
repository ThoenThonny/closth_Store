<template>
  <div class="min-h-screen bg-slate-50 p-6">
    <div class="max-w-7xl mx-auto">
      
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div class="flex items-center gap-4">
          <button 
            @click="$router.push('/admin/orders')"
            class="p-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-all shadow-sm"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div>
            <h1 class="text-2xl font-bold text-slate-900">Drone Assignment Dashboard</h1>
            <p class="text-sm text-slate-500 mt-0.5">Assign an available unit or initialize fleet configurations for Order #{{ orderId }}</p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        <div class="lg:col-span-5 space-y-6">
          
          <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
            <div class="flex items-center gap-3 mb-5">
              <div class="p-2 bg-blue-50 text-blue-600 rounded-xl">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </div>
              <h2 class="font-bold text-slate-900 text-lg">Deploy Delivery Drone</h2>
            </div>

            <div class="space-y-4">
              <div>
                <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Select Active Fleet Drone</label>
                <div class="relative">
                  <select v-model="selectedDroneId" class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl p-3 pl-4 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium transition-all">
                    <option value="">-- Choose an available drone --</option>
                    <option v-for="drone in availableDrones" :key="drone.id" :value="drone.id">
                      🚀 {{ drone.name }} [{{ drone.drone_id }}] • Battery: {{ drone.battery_level }}%
                    </option>
                  </select>
                  <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Estimated Window of Arrival</label>
                <input type="datetime-local" v-model="estimatedArrival" class="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
              </div>

              <div class="pt-2 flex gap-3">
                <button @click="submitAssign" class="flex-1 bg-blue-600 text-white font-semibold py-3 px-4 rounded-xl hover:bg-blue-700 active:scale-[0.98] transition-all shadow-md shadow-blue-200">
                  Confirm Dispatch
                </button>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <button 
              @click="showCreateForm = !showCreateForm"
              class="w-full flex items-center justify-between p-5 bg-white text-slate-700 hover:text-slate-900 transition-colors font-bold text-base"
            >
              <div class="flex items-center gap-3">
                <div class="p-1.5 bg-slate-100 rounded-lg text-slate-600">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <span>Provision New Drone Node</span>
              </div>
              <svg :class="{'rotate-180': showCreateForm}" class="w-5 h-5 text-slate-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
            </button>

            <div v-if="showCreateForm" class="p-6 border-t border-slate-100 bg-slate-50/50 space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-medium text-slate-500 mb-1.5">Drone Asset ID *</label>
                  <input v-model="newDrone.drone_id" type="text" class="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-blue-500 transition-colors" placeholder="DRN-X" />
                </div>
                <div>
                  <label class="block text-xs font-medium text-slate-500 mb-1.5">Callsign/Name *</label>
                  <input v-model="newDrone.name" type="text" class="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-blue-500 transition-colors" placeholder="Speedy" />
                </div>
                <div>
                  <label class="block text-xs font-medium text-slate-500 mb-1.5">Battery Level (%)</label>
                  <input v-model.number="newDrone.battery_level" type="number" class="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-blue-500 transition-colors" min="0" max="100" />
                </div>
                <div>
                  <label class="block text-xs font-medium text-slate-500 mb-1.5">Radius Range (km)</label>
                  <input v-model.number="newDrone.max_range_km" type="number" class="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-blue-500 transition-colors" placeholder="10" />
                </div>
              </div>

              <div class="p-3.5 bg-amber-50/70 rounded-xl border border-amber-200/60 text-xs text-amber-800 space-y-3">
                <div class="flex items-center justify-between font-bold">
                  <span>📍 Baseline Positioning Telemetry</span>
                  <button 
                    type="button"
                    @click="getAdminCurrentLocation"
                    class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-1 px-2.5 rounded-lg text-[11px] transition-colors shadow-sm flex items-center gap-1"
                  >
                    📡 Get Device Location
                  </button>
                </div>
                <div v-if="newDrone.current_latitude && newDrone.current_longitude" class="font-mono flex justify-between bg-white/60 p-2 rounded-lg border border-amber-100">
                  <span>LAT: {{ parseFloat(newDrone.current_latitude).toFixed(6) }}</span>
                  <span>LNG: {{ parseFloat(newDrone.current_longitude).toFixed(6) }}</span>
                </div>
                <span v-else class="text-slate-500 italic block">Click directly on the map container, utilize the map search input block, or click "Get Device Location" to position this unit node.</span>
              </div>

              <div class="flex gap-3 pt-2">
                <button @click="createDrone" :disabled="creating" class="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition-colors disabled:opacity-50">
                  {{ creating ? 'Provisioning Node...' : 'Register Asset' }}
                </button>
              </div>
            </div>
          </div>

          <div v-if="orderDetails" class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
            <h3 class="font-bold text-slate-900 mb-3 text-sm uppercase tracking-wider text-slate-400">Target Delivery Specifications</h3>
            <div class="space-y-2.5 text-sm">
              <div class="flex justify-between"><span class="text-slate-500">Recipient:</span> <span class="font-semibold text-slate-800">{{ orderDetails.User?.name }}</span></div>
              <div class="flex justify-between"><span class="text-slate-500">Invoice Net:</span> <span class="font-semibold text-slate-900">${{ orderDetails.total_price }}</span></div>
              <div class="border-t border-slate-100 my-2 pt-2">
                <span class="text-slate-500 block text-xs mb-1">Destination Base Path Address:</span>
                <span class="text-slate-700 font-medium text-xs">{{ orderDetails.shipping_address }}</span>
              </div>
            </div>
          </div>

        </div>

        <div class="lg:col-span-7 h-full">
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden sticky top-6">
            
            <div class="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row gap-3 items-center">
              <div class="w-full relative">
                <input 
                  id="map-autocomplete-search"
                  type="text" 
                  placeholder="🔍 Search address locations or coordinates..." 
                  class="w-full bg-white border border-slate-200 rounded-xl py-2 px-4 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
                />
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
              </div>
            </div>

            <div class="relative">
              <div id="fleet-deployment-map" class="w-full h-[640px] bg-slate-100"></div>
              <div class="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider pointer-events-none">
                Interactive Fleet View Layers Mode
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../../api';
import { loadGoogleMapsAPI } from '../../utils/loadGoogleMaps';

const route = useRoute();
const router = useRouter();
const orderId = route.params.orderId;

const availableDrones = ref([]);
const selectedDroneId = ref('');
const estimatedArrival = ref('');
const orderDetails = ref(null);

// Create drone forms state
const showCreateForm = ref(false);
const creating = ref(false);
const newDrone = ref({
  drone_id: '',
  name: '',
  battery_level: 100,
  max_range_km: 10,
  current_latitude: '',
  current_longitude: ''
});

// Google Map Canvas Element Variables Handles
let mapInstance = null;
let orderTargetMarker = null;
let newDronePlacerMarker = null;
let mapSearchAutocomplete = null;

onMounted(async () => {
  await fetchAvailableDrones();
  if (orderId) {
    await fetchOrderDetails();
  }
  await initializeDeploymentMap();
});

const fetchAvailableDrones = async () => {
  try {
    const res = await api.drones.getAvailable();
    availableDrones.value = res.data.data;
  } catch (err) {
    console.error('Failed to fetch drones', err);
  }
};

const fetchOrderDetails = async () => {
  try {
    const res = await api.orders.getById(orderId);
    orderDetails.value = res.data.data;
  } catch (err) {
    console.error('Failed to fetch order', err);
  }
};

const initializeDeploymentMap = async () => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_KEY;
  if (!apiKey) {
    console.error('Google Maps integration error: Missing API Key specifier.');
    return;
  }
  
  await loadGoogleMapsAPI(apiKey);
  await nextTick();

  const mapContainer = document.getElementById('fleet-deployment-map');
  if (!mapContainer) return;

  let baselineLat = 11.5564;
  let baselineLng = 104.9282;

  if (orderDetails.value?.latitude && orderDetails.value?.longitude) {
    baselineLat = parseFloat(orderDetails.value.latitude);
    baselineLng = parseFloat(orderDetails.value.longitude);
  }

  mapInstance = new google.maps.Map(mapContainer, {
    center: { lat: baselineLat, lng: baselineLng },
    zoom: 15,
    mapTypeId: 'hybrid',
    fullscreenControl: false,
    streetViewControl: false,
    mapTypeControl: false
  });

  if (orderDetails.value?.latitude && orderDetails.value?.longitude) {
    orderTargetMarker = new google.maps.Marker({
      position: { lat: baselineLat, lng: baselineLng },
      map: mapInstance,
      title: 'Customer Order Destination Target'
    });
  }

  mapInstance.addListener('click', (event) => {
    if (!showCreateForm.value) return;
    const pickedLat = event.latLng.lat();
    const pickedLng = event.latLng.lng();
    assignNewDroneCoordinates(pickedLat, pickedLng);
  });

  const searchInput = document.getElementById('map-autocomplete-search');
  if (searchInput) {
    mapSearchAutocomplete = new google.maps.places.Autocomplete(searchInput, {
      fields: ['geometry', 'formatted_address']
    });
    mapSearchAutocomplete.bindTo('bounds', mapInstance);

    mapSearchAutocomplete.addListener('place_changed', () => {
      const selectedPlace = mapSearchAutocomplete.getPlace();
      if (!selectedPlace.geometry || !selectedPlace.geometry.location) {
        alert('Location placement profile metrics return empty paths context.');
        return;
      }

      if (selectedPlace.geometry.viewport) {
        mapInstance.fitBounds(selectedPlace.geometry.viewport);
      } else {
        mapInstance.setCenter(selectedPlace.geometry.location);
        mapInstance.setZoom(17);
      }

      if (showCreateForm.value) {
        const searchedLat = selectedPlace.geometry.location.lat();
        const searchedLng = selectedPlace.geometry.location.lng();
        assignNewDroneCoordinates(searchedLat, searchedLng);
      }
    });
  }
};

// HTML5 Geolocation Core Engine Hook
const getAdminCurrentLocation = () => {
  if (!navigator.geolocation) {
    alert('Browser របស់ប្រូមិនគាំទ្រមុខងារទាញយកទីតាំង Geolocation ឡើយ។');
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const currentLat = position.coords.latitude;
      const currentLng = position.coords.longitude;

      assignNewDroneCoordinates(currentLat, currentLng);

      if (mapInstance) {
        const newCenter = new google.maps.LatLng(currentLat, currentLng);
        mapInstance.setCenter(newCenter);
        mapInstance.setZoom(17);
      }
    },
    (error) => {
      let errorMsg = 'មិនអាចទាញយកទីតាំងបានឡើយ៖ ';
      switch (error.code) {
        case error.PERMISSION_DENIED:
          errorMsg += 'សូមប្រូចុច "Allow Permission" លើ Browser ដើម្បីឱ្យប្រព័ន្ធដំណើរការ។';
          break;
        case error.POSITION_UNAVAILABLE:
          errorMsg += 'សញ្ញាទីតាំងរបស់ឧបករណ៍មិនមានស្ថិរភាព។';
          break;
        case error.TIMEOUT:
          errorMsg += 'ប្រព័ន្ធស្វែងរកទីតាំងហួសពេលកំណត់ (Timeout)។';
          break;
        default:
          errorMsg += error.message;
      }
      alert(errorMsg);
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    }
  );
};

const assignNewDroneCoordinates = (lat, lng) => {
  newDrone.value.current_latitude = lat;
  newDrone.value.current_longitude = lng;

  if (newDronePlacerMarker) {
    newDronePlacerMarker.setPosition({ lat, lng });
  } else {
    newDronePlacerMarker = new google.maps.Marker({
      position: { lat, lng },
      map: mapInstance,
      title: 'New Drone Fleet Coordinates Node Position',
      animation: google.maps.Animation.DROP,
      icon: {
        path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
        scale: 6,
        fillColor: '#F59E0B',
        fillOpacity: 1,
        strokeColor: '#B45309',
        strokeWeight: 2
      }
    });
  }
};

watch(showCreateForm, (isOpen) => {
  if (!isOpen && newDronePlacerMarker) {
    newDronePlacerMarker.setMap(null);
    newDronePlacerMarker = null;
    newDrone.value.current_latitude = '';
    newDrone.value.current_longitude = '';
  }
});

const createDrone = async () => {
  if (!newDrone.value.drone_id || !newDrone.value.name) {
    alert('Drone ID and Name parameters specifications must be filled.');
    return;
  }
  creating.value = true;
  try {
    const payload = {
      drone_id: newDrone.value.drone_id,
      name: newDrone.value.name,
      battery_level: newDrone.value.battery_level,
      max_range_km: newDrone.value.max_range_km,
      current_latitude: newDrone.value.current_latitude ? parseFloat(newDrone.value.current_latitude) : null,
      current_longitude: newDrone.value.current_longitude ? parseFloat(newDrone.value.current_longitude) : null
    };
    const res = await api.drones.create(payload);
    alert(`Drone asset node ${res.data.data.drone_id} initialized and successfully integrated into operational grid telemetry maps!`);
    
    newDrone.value = { drone_id: '', name: '', battery_level: 100, max_range_km: 10, current_latitude: '', current_longitude: '' };
    showCreateForm.value = false;
    
    await fetchAvailableDrones();
    if (res.data.data.id) {
      selectedDroneId.value = res.data.data.id;
    }
  } catch (err) {
    alert(err.response?.data?.message || 'Fleet initialization dropped.');
  } finally {
    creating.value = false;
  }
};

const submitAssign = async () => {
  if (!selectedDroneId.value) {
    alert('An operational fleet drone target unit node must be actively selected.');
    return;
  }
  try {
    await api.droneDeliveries.assign({
      order_id: orderId,
      drone_id: selectedDroneId.value,
      estimated_arrival: estimatedArrival.value || null
    });
    alert('✅ Delivery drone asset dispatched and tracking streams initialized successfully!');
    router.push('/admin/orders');
  } catch (err) {
    alert(err.response?.data?.message || 'Telemetry connection assignment failure.');
  }
};
</script>

<style scoped>
select {
  background-image: none;
}
</style>