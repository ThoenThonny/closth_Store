<template>
  <div class="admin-drone-map">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold">📍 Drone Fleet Management</h2>
      <button @click="refreshDrones" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
        Refresh
      </button>
    </div>

    <!-- Google Map -->
    <div id="drone-map" style="height: 500px; width: 100%; border-radius: 12px; background: #f0f0f0;"></div>

    <!-- Drone Table -->
    <div class="mt-8 bg-white rounded-lg shadow overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Battery</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="drone in drones" :key="drone.id">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-mono font-bold text-primary">{{ drone.drone_id }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">{{ drone.name }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">
              <div class="flex items-center gap-2">
                <div class="w-16 bg-gray-200 rounded-full h-2">
                  <div class="bg-green-500 h-2 rounded-full" :style="{ width: drone.battery_level + '%' }"></div>
                </div>
                <span>{{ drone.battery_level }}%</span>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span :class="statusClass(drone.status)" class="px-2 py-1 rounded-full text-xs font-medium">
                {{ drone.status }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">
              {{ drone.current_latitude?.toFixed(4) }}, {{ drone.current_longitude?.toFixed(4) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <button @click="centerMap(drone)" class="text-blue-600 hover:text-blue-800 text-sm">
                📍 Center
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import api from '../../api';
import { loadGoogleMapsAPI } from '../../utils/loadGoogleMaps';

const drones = ref([]);
let map = null;
let markers = [];
let interval = null;

const statusClass = (status) => ({
  idle: 'bg-green-100 text-green-800',
  assigned: 'bg-yellow-100 text-yellow-800',
  in_transit: 'bg-blue-100 text-blue-800',
  maintenance: 'bg-red-100 text-red-800'
}[status] || 'bg-gray-100 text-gray-800');

const loadDrones = async () => {
  try {
    const res = await api.drones.getAll();
    drones.value = res.data.data;
    updateMarkers();
  } catch (err) {
    console.error('Failed to load drones:', err);
  }
};

const refreshDrones = () => loadDrones();

const initMap = async () => {
  const key = import.meta.env.VITE_GOOGLE_MAPS_KEY;
  if (!key) {
    console.error('Missing Google Maps API key');
    return;
  }
  await loadGoogleMapsAPI(key);
  map = new google.maps.Map(document.getElementById('drone-map'), {
    center: { lat: 11.5625, lng: 104.9260 },
    zoom: 12,
  });
  await loadDrones();
  // Auto-refresh every 5 seconds
  interval = setInterval(loadDrones, 5000);
};

const updateMarkers = () => {
  if (!map) return;
  markers.forEach(m => m.setMap(null));
  markers = [];
  drones.value.forEach(drone => {
    if (drone.current_latitude && drone.current_longitude) {
      const marker = new google.maps.Marker({
        position: {
          lat: parseFloat(drone.current_latitude),
          lng: parseFloat(drone.current_longitude)
        },
        map,
        title: `${drone.name} (${drone.status})`,
        icon: getDroneIcon(drone.status)
      });
      markers.push(marker);
    }
  });
};

const getDroneIcon = (status) => {
  if (status === 'idle') return 'https://maps.google.com/mapfiles/kml/paddle/grn-circle.png';
  if (status === 'in_transit') return 'https://maps.google.com/mapfiles/kml/paddle/red-circle.png';
  return 'https://maps.google.com/mapfiles/kml/paddle/ylw-circle.png';
};

const centerMap = (drone) => {
  if (map && drone.current_latitude && drone.current_longitude) {
    map.setCenter({
      lat: parseFloat(drone.current_latitude),
      lng: parseFloat(drone.current_longitude)
    });
    map.setZoom(16);
  }
};

onMounted(() => initMap());
onBeforeUnmount(() => {
  if (interval) clearInterval(interval);
});
</script>