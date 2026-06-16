import axios from "axios";
const API_URL = "https://backend-express-python-production.up.railway.app/api/";
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// add tokens to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    Promise.reject(error);
  }
);
// Handle 401 errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default {
  // auth
  auth: {
    register: (data) => apiClient.post("/auth/register", data),
    login: (data) => apiClient.post("/auth/login", data),
    getProfile: () => apiClient.get("/auth/profile"),
    getMe: () => apiClient.get("/auth/me"),
  },

  // products
  products: {
    getAll: (params) => apiClient.get("/products", { params }),
    getById: (id) => apiClient.get(`/products/${id}`),
    create: (formData) =>
      apiClient.post("/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
    update: (id, data) => apiClient.put(`/products/${id}`, data),
    delete: (id) => apiClient.delete(`/products/${id}`),
  },

  categories: {
    getAll: () => apiClient.get('/categories'),
    getById: (id) => apiClient.get(`/categories/${id}`),
    create: (data) => apiClient.post('/categories', data),
    update: (id, data) => apiClient.put(`/categories/${id}`, data),
    delete: (id) => apiClient.delete(`/categories/${id}`),
  },

  variants: {
    getByProduct: (productId) => apiClient.get(`/products/${productId}/variants`),
    getById: (id) => apiClient.get(`/variants/${id}`),
    create: (data) => {
      const { product_id, size, color, stock } = data;
      return apiClient.post(`/products/${product_id}/variants`, { size, color, stock });
    },
    update: (id, data) => apiClient.put(`/variants/${id}`, data),
    updateStock: (id, stockData) => apiClient.patch(`/variants/${id}/stock`, stockData),
    delete: (id) => apiClient.delete(`/variants/${id}`),
    search: (productId, params) => apiClient.get(`/products/${productId}/variants/search`, { params }),
    getSizes: (productId) => apiClient.get(`/products/${productId}/variants/sizes`),
    getColors: (productId) => apiClient.get(`/products/${productId}/variants/colors`),
    checkAvailability: (id, quantity) => apiClient.get(`/variants/${id}/availability`, { params: { quantity } }),
    getLowStock: (threshold = 10) => apiClient.get('/variants/low-stock', { params: { threshold } }),
    getOutOfStock: () => apiClient.get('/variants/out-of-stock'),
  },

  cart: {
    get: () => apiClient.get('/cart'),
    add: (data) => apiClient.post('/cart', data),
    update: (id, data) => apiClient.put(`/cart/${id}`, data),
    remove: (id) => apiClient.delete(`/cart/${id}`),
    clear: () => apiClient.delete('/cart'),
  },

  orders: {
    create: (data) => apiClient.post('/orders', data),
    getAll: () => apiClient.get('/orders'),
    getById: (id) => apiClient.get(`/orders/${id}`),
    updateStatus: (id, status) => apiClient.put(`/orders/${id}/status`, { status }),
    cancel: (id) => apiClient.put(`/orders/${id}/cancel`),
    delete: (id) => apiClient.delete(`/orders/${id}`), // ← NEW
  },

  reviews: {
    getByProduct: (productId) => apiClient.get(`/products/${productId}/reviews`),
    create: (productId, data) => apiClient.post(`/products/${productId}/reviews`, data),
    update: (id, data) => apiClient.put(`/reviews/${id}`, data),
    delete: (id) => apiClient.delete(`/reviews/${id}`),
  },

  wishlist: {
    get: () => apiClient.get('/wishlist'),
    add: (productId) => apiClient.post('/wishlist', productId),
    remove: (productId) => apiClient.delete(`/wishlist/${productId}`),
  },

  users: {
    getAll: () => apiClient.get('/users'),
    getById: (id) => apiClient.get(`/users/${id}`),
    create: (data) => apiClient.post('/auth/register', data),
    update: (id, data) => apiClient.put(`/users/${id}`, data),
    delete: (id) => apiClient.delete(`/users/${id}`),
  },

  payment: {
    checkoutWithBakong: (data) => apiClient.post('/payment/bakong/checkout', data),
    createBakong: (orderId) => apiClient.post('/payment/bakong/create', { order_id: orderId }),
    checkBakongStatus: (transactionId) => apiClient.get(`/payment/bakong/status/${transactionId}`),
    testBakongPayment: (transactionId) => apiClient.post('/payment/bakong/test-success', { transaction_id: transactionId }),
    manualVerify: (data) => apiClient.post('/payment/bakong/manual-verify', data),
  },

  drones: {
    getAll: () => apiClient.get('/drones'),
    getAvailable: () => apiClient.get('/drones/available'),
    create: (data) => apiClient.post('/drones', data),
    update: (id, data) => apiClient.put(`/drones/${id}`, data),
    delete: (id) => apiClient.delete(`/drones/${id}`),
    getDeliveries: (droneId) => apiClient.get(`/drones/${droneId}/deliveries`),
  },

  droneDeliveries: {
    assign: (data) => apiClient.post('/drone-deliveries/assign', data),
    updateStatus: (deliveryId, status) => apiClient.put(`/drone-deliveries/${deliveryId}/status`, { status }),
  },

  tracking: {
    getDroneTracking: (orderId) => apiClient.get(`/orders/${orderId}/drone-tracking`),
  },
};