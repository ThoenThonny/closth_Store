<template>
  <div class="checkout-page">
    <div class="checkout-header">
      <h1>Checkout</h1>
      <p>Complete the information below to confirm your order</p>
    </div>

    <div class="checkout-grid">
      <!-- Left Column: Cart & Shipping -->
      <div class="left-col">
        <!-- Cart Summary Card -->
        <div class="card">
          <div class="card-title">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <h2>Your Cart</h2>
          </div>
          <div v-if="cartItems.length === 0" class="empty-state">
            <p>Your cart is empty.</p>
            <router-link to="/products" class="link">Continue Shopping →</router-link>
          </div>
          <div v-else>
            <div v-for="item in cartItems" :key="item.id" class="cart-item">
              <img :src="item.variant?.Product?.image_url || 'https://placehold.co/80x80?text=Product'" class="cart-item-img" />
              <div class="cart-item-info">
                <div class="font-semibold">{{ item.variant?.Product?.name }}</div>
                <div class="text-sm text-gray-500">
                  Size: {{ item.variant?.size || '-' }} | Color: {{ item.variant?.color || '-' }}
                </div>
                <div>Qty: {{ item.quantity }}</div>
              </div>
              <div class="cart-item-price">${{ ((item.variant?.Product?.price || 0) * item.quantity).toFixed(2) }}</div>
            </div>
            <div class="cart-total">
              <span>Subtotal</span>
              <span>${{ cartTotal.toFixed(2) }}</span>
            </div>
          </div>
        </div>

        <!-- Map Picker Card -->
        <div class="card">
          <div class="card-title">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <h2>Delivery Location</h2>
          </div>
          <MapPicker @location-selected="onLocationSelected" />
          <p v-if="addressError" class="error-message">{{ addressError }}</p>
        </div>
      </div>

      <!-- Right Column: Payment & Summary -->
      <div class="right-col">
        <!-- Payment Method Card -->
        <div class="card">
          <div class="card-title">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
              <line x1="1" y1="10" x2="23" y2="10" />
            </svg>
            <h2>Payment Method</h2>
          </div>
          <div class="payment-options">
            <div class="payment-option" :class="{ active: selectedPayment === 'bakong' }" @click="selectedPayment = 'bakong'">
              <div class="payment-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <div class="payment-detail">
                <strong>Pay with Bakong</strong>
                <span>Instant payment via Bakong app</span>
              </div>
            </div>
            <div class="payment-option" :class="{ active: selectedPayment === 'cod' }" @click="selectedPayment = 'cod'">
              <div class="payment-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
              </div>
              <div class="payment-detail">
                <strong>Cash on Delivery</strong>
                <span>Pay when you receive the order</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Summary Card -->
        <div class="card">
          <div class="card-title">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            <h2>Order Summary</h2>
          </div>
          <div class="summary-row"><span>Subtotal</span><span>${{ cartTotal.toFixed(2) }}</span></div>
          <div class="summary-row"><span>Shipping</span><span>$0.00</span></div>
          <div class="summary-row"><span>Tax (10%)</span><span>${{ (cartTotal * 0.1).toFixed(2) }}</span></div>
          <div class="summary-row total"><span>Total</span><span>${{ grandTotal.toFixed(2) }}</span></div>
          <div class="order-notes">
            <label>Order Notes</label>
            <textarea v-model="orderNotes" placeholder="Special instructions..."></textarea>
          </div>
          <button @click="placeOrder" :disabled="processing || !selectedLocation || cartItems.length === 0" class="place-order-btn">
            {{ processing ? 'Processing...' : 'Place Order' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Bakong Payment Modal (improved version) -->
    <BakongPayment
      v-if="showPaymentModal"
      :key="paymentModalKey"
      :order-id="orderId"
      :transaction-id="transactionId"
      :qr-string="qrString"
      :amount="paymentAmount"
      @close="closePayment"
      @success="handlePaymentSuccess"
    />

    <!-- Loading Overlay -->
    <div v-if="processing && !showPaymentModal" class="loading-overlay">
      <div class="spinner"></div>
      <p>Processing your order...</p>
    </div>

    <!-- Error Overlay -->
    <div v-if="errorMessage" class="error-overlay">
      <div class="error-content">
        <h3>Checkout Failed</h3>
        <p>{{ errorMessage }}</p>
        <button @click="errorMessage = ''" class="close-btn">Close</button>
      </div>
    </div>

    <!-- Success Overlay -->
    <div v-if="showSuccessOverlay" class="success-overlay">
      <div class="success-content">
        <div class="success-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3>Order Placed Successfully!</h3>
        <p v-if="currentOrderId">Order ID: #{{ currentOrderId }}</p>
        <p>{{ successMessage }}</p>
        <div v-if="redirectCountdown > 0" class="countdown">Redirecting in {{ redirectCountdown }}s...</div>
        <div class="success-buttons">
          <button @click="viewOrder" class="view-order-btn">View Order</button>
          <button @click="continueShopping" class="continue-shopping-btn">Continue Shopping</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import api from "../api";
import BakongPayment from "./BakongPayment.vue";
import MapPicker from "../components/MapPicker.vue";

const router = useRouter();

const cartItems = ref([]);
const selectedLocation = ref(null);
const latitude = ref(null);
const longitude = ref(null);
const shippingAddress = ref("");
const orderNotes = ref("");
const selectedPayment = ref("cod");
const processing = ref(false);
const showPaymentModal = ref(false);
const paymentModalKey = ref(0);
const orderId = ref(null);
const transactionId = ref(null);
const qrString = ref(null);
const paymentAmount = ref(0);
const errorMessage = ref("");
const successMessage = ref("");
const showSuccessOverlay = ref(false);
const currentOrderId = ref(null);
const addressError = ref("");
const redirectCountdown = ref(0);
let redirectTimer = null;
let paymentPollingInterval = null;

const cartTotal = computed(() => cartItems.value.reduce((sum, item) => sum + (parseFloat(item.variant?.Product?.price || 0) * item.quantity), 0));
const grandTotal = computed(() => cartTotal.value + cartTotal.value * 0.1);

const onLocationSelected = (location) => {
  selectedLocation.value = location;
  latitude.value = location.lat;
  longitude.value = location.lng;
  shippingAddress.value = location.address;
  addressError.value = "";
};

const validateAddress = () => {
  if (!selectedLocation.value) {
    addressError.value = "Please select a location on the map";
    return false;
  }
  return true;
};

const stopAllTimers = () => {
  if (redirectTimer) clearTimeout(redirectTimer);
  if (paymentPollingInterval) clearInterval(paymentPollingInterval);
};

const startPaymentPolling = (txId) => {
  if (paymentPollingInterval) clearInterval(paymentPollingInterval);
  paymentPollingInterval = setInterval(async () => {
    try {
      const res = await api.payment.checkBakongStatus(txId);
      if (res.data.success) {
        const status = res.data.data.status || res.data.data.payment_status;
        if (status === 'success') {
          clearInterval(paymentPollingInterval);
          handlePaymentSuccess();
        } else if (status === 'failed' || status === 'expired') {
          clearInterval(paymentPollingInterval);
          errorMessage.value = `Payment ${status}. Please try again.`;
          showPaymentModal.value = false;
        }
      }
    } catch (err) { console.error("Polling error", err); }
  }, 3000);
};

const payWithBakong = async () => {
  if (!validateAddress()) return;
  if (cartItems.value.length === 0) return errorMessage.value = "Cart empty";
  processing.value = true;
  errorMessage.value = "";
  stopAllTimers();
  try {
    const checkoutData = {
      shipping_address: shippingAddress.value,
      notes: orderNotes.value.trim(),
      latitude: latitude.value,
      longitude: longitude.value,
      items: cartItems.value.map(i => ({ variant_id: i.variant_id, quantity: i.quantity }))
    };
    const response = await api.payment.checkoutWithBakong(checkoutData);
    if (response.data.success) {
      const data = response.data.data;
      orderId.value = data.order_id;
      transactionId.value = data.transaction_id;
      qrString.value = data.qr_string || data.khqr_string;
      paymentAmount.value = parseFloat(data.amount) || grandTotal.value;
      currentOrderId.value = data.order_id;
      startPaymentPolling(transactionId.value);
      paymentModalKey.value++;
      showPaymentModal.value = true;
    } else throw new Error(response.data.message || "Checkout failed");
  } catch (error) {
    errorMessage.value = error.response?.data?.message || error.message;
  } finally {
    processing.value = false;
  }
};

const placeOrder = async () => {
  if (!validateAddress()) return;
  if (cartItems.value.length === 0) return errorMessage.value = "Cart empty";
  if (selectedPayment.value === "cod") {
    processing.value = true;
    try {
      const orderData = {
        shipping_address: shippingAddress.value,
        notes: orderNotes.value.trim(),
        payment_method: "cash_on_delivery",
        latitude: latitude.value,
        longitude: longitude.value,
        items: cartItems.value.map(i => ({ variant_id: i.variant_id, quantity: i.quantity }))
      };
      const response = await api.orders.create(orderData);
      if (response.data.success) {
        currentOrderId.value = response.data.data.id;
        await api.cart.clear();
        cartItems.value = [];
        shippingAddress.value = "";
        selectedLocation.value = null;
        successMessage.value = "Order placed successfully!";
        showSuccessOverlay.value = true;
        redirectCountdown.value = 5;
        redirectTimer = setInterval(() => {
          redirectCountdown.value--;
          if (redirectCountdown.value <= 0) { clearInterval(redirectTimer); viewOrder(); }
        }, 1000);
      } else throw new Error(response.data.message);
    } catch (error) {
      errorMessage.value = error.response?.data?.message || error.message;
    } finally {
      processing.value = false;
    }
  } else {
    await payWithBakong();
  }
};

const handlePaymentSuccess = async () => {
  showPaymentModal.value = false;
  await api.cart.clear();
  cartItems.value = [];
  successMessage.value = "Payment successful! Redirecting...";
  showSuccessOverlay.value = true;
  setTimeout(() => router.push(`/orders/${orderId.value}`), 1500);
};

const closePayment = () => { showPaymentModal.value = false; processing.value = false; stopAllTimers(); };
const viewOrder = () => { stopAllTimers(); showSuccessOverlay.value = false; router.push(currentOrderId.value ? `/orders/${currentOrderId.value}` : '/orders'); };
const continueShopping = () => { stopAllTimers(); showSuccessOverlay.value = false; router.push('/products'); };
const fetchCart = async () => { try { const res = await api.cart.get(); cartItems.value = res.data.data?.items || []; } catch (err) { console.error(err); } };
onMounted(() => fetchCart());
onUnmounted(() => stopAllTimers());
</script>

<style scoped>
.checkout-page {
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 20px;
  background: #f9fafb;
  min-height: 100vh;
}

.checkout-header {
  margin-bottom: 32px;
}
.checkout-header h1 {
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 8px;
}
.checkout-header p {
  color: #6b7280;
}

.checkout-grid {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 32px;
}
@media (max-width: 768px) {
  .checkout-grid { grid-template-columns: 1fr; }
}

.card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  padding: 24px;
  margin-bottom: 24px;
}
.card-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  border-left: 4px solid #3b82f6;
  padding-left: 12px;
}
.card-title h2 {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
  color: #1f2937;
}

.cart-item {
  display: flex;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid #e5e7eb;
}
.cart-item-img {
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 12px;
  background: #f3f4f6;
}
.cart-item-info {
  flex: 1;
}
.cart-item-price {
  font-weight: 600;
  color: #1f2937;
}
.cart-total {
  display: flex;
  justify-content: space-between;
  font-weight: 700;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 2px dashed #e5e7eb;
  font-size: 18px;
}

.empty-state {
  text-align: center;
  padding: 40px 0;
}
.link {
  color: #3b82f6;
  text-decoration: underline;
}

.payment-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.payment-option {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border: 2px solid #e5e7eb;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s;
}
.payment-option.active {
  border-color: #3b82f6;
  background: #eff6ff;
}
.payment-icon {
  width: 48px;
  text-align: center;
  color: #4b5563;
}
.payment-detail {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.payment-detail strong {
  font-size: 16px;
}
.payment-detail span {
  font-size: 13px;
  color: #6b7280;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #f3f4f6;
}
.summary-row.total {
  border-top: 2px solid #e5e7eb;
  border-bottom: none;
  font-size: 20px;
  font-weight: 700;
  margin-top: 8px;
  padding-top: 16px;
}
.order-notes {
  margin-top: 20px;
}
.order-notes label {
  display: block;
  font-weight: 500;
  margin-bottom: 8px;
  font-size: 14px;
}
.order-notes textarea {
  width: 100%;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 12px;
  resize: vertical;
  font-family: inherit;
}
.place-order-btn {
  width: 100%;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  padding: 16px;
  border: none;
  border-radius: 40px;
  font-weight: 700;
  font-size: 18px;
  margin-top: 24px;
  cursor: pointer;
  transition: transform 0.1s, box-shadow 0.2s;
}
.place-order-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}
.place-order-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.error-message {
  color: #dc2626;
  font-size: 14px;
  margin-top: 8px;
  padding: 8px;
  background: #fef2f2;
  border-radius: 8px;
}

/* Overlays */
.loading-overlay, .error-overlay, .success-overlay {
  position: fixed; top:0; left:0; right:0; bottom:0; background: rgba(0,0,0,0.7);
  display: flex; align-items: center; justify-content: center; z-index: 1000;
}
.success-content, .error-content {
  background: white; border-radius: 24px; padding: 32px; max-width: 400px; text-align: center;
}
.success-icon {
  width: 72px; height: 72px; background: #10b981; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 16px;
  color: white;
}
.spinner {
  width: 48px; height: 48px; border: 4px solid white; border-top-color: #3b82f6;
  border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 16px;
}
@keyframes spin { to { transform: rotate(360deg); } }
.success-buttons { display: flex; gap: 12px; margin-top: 24px; }
.view-order-btn, .continue-shopping-btn, .close-btn {
  flex: 1; padding: 12px; border-radius: 40px; font-weight: 600; cursor: pointer;
}
.view-order-btn { background: #3b82f6; color: white; border: none; }
.continue-shopping-btn { background: #f3f4f6; border: 1px solid #d1d5db; }
.countdown { margin-top: 12px; font-size: 14px; color: #6b7280; }
</style>