<template>
  <div class="map-picker">
    <div class="search-container">
      <div class="search-icon">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="18" height="18">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input ref="searchInput" type="text" placeholder="Search location..." class="search-input" />
      <button @click="useCurrentLocation" class="current-location-btn" title="Use my current location">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="18" height="18">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>
    </div>
    <div id="map" class="map-container"></div>
    <div class="mt-3 text-sm">
      <p v-if="address" class="address-info">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="14" height="14" class="inline mr-1">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span class="font-medium">{{ address }}</span>
      </p>
      <p v-else class="text-gray-500">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="14" height="14" class="inline mr-1">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Click on the map or search to select delivery location
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { loadGoogleMapsAPI } from '../utils/loadGoogleMaps.js';

const emit = defineEmits(['location-selected']);

const address = ref('');
let map = null;
let marker = null;
let geocoder = null;
let autocomplete = null;
const searchInput = ref(null);

const updateLocation = (lat, lng) => {
  if (!geocoder) return;
  geocoder.geocode({ location: { lat, lng } }, (results, status) => {
    if (status === 'OK' && results[0]) {
      address.value = results[0].formatted_address;
      emit('location-selected', { lat, lng, address: address.value });
    } else {
      address.value = `Lat: ${lat.toFixed(6)}, Lng: ${lng.toFixed(6)}`;
      emit('location-selected', { lat, lng, address: address.value });
    }
  });
};

const setMapCenter = (lat, lng) => {
  map.setCenter({ lat, lng });
  marker.setPosition({ lat, lng });
  updateLocation(lat, lng);
};

const useCurrentLocation = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setMapCenter(latitude, longitude);
      },
      () => alert('Unable to get your location')
    );
  } else {
    alert('Geolocation not supported');
  }
};

onMounted(async () => {
  const key = import.meta.env.VITE_GOOGLE_MAPS_KEY;
  if (!key) {
    console.error('Missing VITE_GOOGLE_MAPS_KEY');
    return;
  }
  await loadGoogleMapsAPI(key);
  
  const defaultCenter = { lat: 11.5625, lng: 104.9260 };
  map = new google.maps.Map(document.getElementById('map'), {
    center: defaultCenter,
    zoom: 14,
  });
  marker = new google.maps.Marker({
    position: defaultCenter,
    map: map,
    draggable: true,
  });
  geocoder = new google.maps.Geocoder();
  updateLocation(defaultCenter.lat, defaultCenter.lng);

  autocomplete = new google.maps.places.Autocomplete(searchInput.value, {
    types: ['geocode', 'establishment'],
    componentRestrictions: { country: 'kh' }
  });
  autocomplete.bindTo('bounds', map);
  autocomplete.addListener('place_changed', () => {
    const place = autocomplete.getPlace();
    if (!place.geometry?.location) return;
    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();
    map.setCenter({ lat, lng });
    marker.setPosition({ lat, lng });
    updateLocation(lat, lng);
  });

  map.addListener('click', (e) => {
    const { lat, lng } = e.latLng;
    marker.setPosition({ lat, lng });
    updateLocation(lat, lng);
  });
  marker.addListener('dragend', (e) => {
    const { lat, lng } = e.latLng;
    updateLocation(lat, lng);
  });
});
</script>

<style scoped>
.map-picker {
  background: white;
  border-radius: 12px;
  padding: 4px;
}
.search-container {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  position: relative;
}
.search-icon {
  position: absolute;
  left: 12px;
  color: #9ca3af;
}
.search-input {
  flex: 1;
  padding: 10px 12px 10px 36px;
  border: 1px solid #e2e8f0;
  border-radius: 30px;
  font-size: 14px;
  outline: none;
  transition: all 0.2s;
}
.search-input:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59,130,246,0.2);
}
.current-location-btn {
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 30px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}
.current-location-btn:hover {
  background: #e2e8f0;
}
.map-container {
  height: 350px;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
}
.address-info {
  background: #f8fafc;
  padding: 8px 12px;
  border-radius: 8px;
  border-left: 3px solid #3b82f6;
}
</style>