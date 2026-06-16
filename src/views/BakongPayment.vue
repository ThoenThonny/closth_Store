<template>
  <div class="payment-modal-overlay" @click.self="handleOverlayClick">
    <div class="payment-modal">
      <div class="modal-header">
        <div class="header-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="2" y="5" width="20" height="14" rx="2"></rect>
            <line x1="2" y1="10" x2="22" y2="10"></line>
          </svg>
        </div>
        <h2>Scan to Pay with Bakong</h2>
        <p>Open Bakong app and scan the QR code</p>
        <button @click="closeModal" class="close-btn">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      <div class="qr-section">
        <!-- Error state -->
        <div v-if="error" class="state-card error">
          <div class="state-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          </div>
          <h3>Payment Failed</h3>
          <p>{{ error }}</p>
          <button @click="closeModal" class="action-btn">Close</button>
        </div>

        <!-- Loading state -->
        <div v-else-if="loading" class="state-card">
          <div class="spinner"></div>
          <p>Generating QR code...</p>
        </div>

        <!-- Success state -->
        <div v-else-if="paymentStatus === 'success'" class="state-card success">
          <div class="state-icon success-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <h3>Payment Successful!</h3>
          <p>Your order has been confirmed</p>
          <div class="countdown-badge">Redirecting in {{ countdown }}s</div>
        </div>

        <!-- Expired state -->
        <div v-else-if="paymentStatus === 'expired'" class="state-card error">
          <div class="state-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <h3>Payment Expired</h3>
          <p>QR code is no longer valid. Please start again.</p>
          <button @click="closeModal" class="action-btn">Close</button>
        </div>

        <!-- QR display -->
        <div v-else class="qr-display">
          <div class="qr-wrapper">
            <img v-if="qrCodeDataUrl" :src="qrCodeDataUrl" class="qr-image" alt="Bakong QR" />
          </div>

          <div class="payment-info">
            <div class="info-row"><span>Amount</span><span class="amount">${{ amount?.toFixed(2) }}</span></div>
            <div class="info-row"><span>Order ID</span><span>#{{ orderId }}</span></div>
            <div v-if="timeRemaining > 0" class="info-row"><span>Time remaining</span><span class="timer">{{ formatTime(timeRemaining) }}</span></div>
          </div>

          <div class="status-badge" :class="{ 'status-success': paymentStatus === 'success' }">
            <span class="pulse-dot"></span>
            <span>{{ paymentStatus === 'success' ? 'Payment completed' : 'Waiting for payment...' }}</span>
          </div>

          <div class="instructions">
            <div class="step"><span>1</span> Open Bakong App</div>
            <div class="step"><span>2</span> Tap <strong>Scan</strong></div>
            <div class="step"><span>3</span> Scan this QR code</div>
            <div class="step"><span>4</span> Confirm payment</div>
          </div>

          <button @click="manualCheckStatus" class="refresh-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
            </svg>
            Refresh Status
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import QRCode from 'qrcode';
import api from '../api';

const props = defineProps({
  orderId: { type: Number, required: true },
  transactionId: { type: String, required: true },
  qrString: { type: String, required: true },
  amount: { type: Number, required: true }
});
const emit = defineEmits(['close', 'success']);

const qrCodeDataUrl = ref('');
const loading = ref(true);
const error = ref('');
const paymentStatus = ref('pending');
const timeRemaining = ref(600);
const countdown = ref(3);
let statusCheckInterval = null;
let countdownInterval = null;
let successCountdownInterval = null;

const handleOverlayClick = (e) => {
  if (paymentStatus.value !== 'success' && e.target.classList.contains('payment-modal-overlay')) closeModal();
};
const closeModal = () => { stopAllIntervals(); emit('close'); };

const generateQRCode = async () => {
  try {
    loading.value = true;
    if (!props.qrString) throw new Error('QR data missing');
    const dataUrl = await QRCode.toDataURL(props.qrString.trim(), { width: 280, margin: 2 });
    qrCodeDataUrl.value = dataUrl;
    loading.value = false;
    startStatusCheck();
  } catch (err) {
    error.value = err.message;
    loading.value = false;
  }
};

const checkPaymentStatus = async () => {
  if (!props.transactionId) return;
  try {
    const res = await api.payment.checkBakongStatus(props.transactionId);
    if (res.data.success) {
      const status = res.data.data.status || res.data.data.payment_status;
      if (status === 'success') { paymentStatus.value = 'success'; startSuccessCountdown(); }
      else if (status === 'failed' || status === 'cancelled') error.value = `Payment ${status}`;
      else if (status === 'expired') paymentStatus.value = 'expired';
    }
  } catch (err) { /* ignore network errors */ }
};
const manualCheckStatus = () => checkPaymentStatus();

const startStatusCheck = () => {
  checkPaymentStatus();
  statusCheckInterval = setInterval(() => {
    if (timeRemaining.value > 0 && paymentStatus.value === 'pending') checkPaymentStatus();
    else stopAllIntervals();
  }, 5000);
};
const startCountdown = () => {
  countdownInterval = setInterval(() => {
    if (timeRemaining.value > 0) timeRemaining.value--;
    else { paymentStatus.value = 'expired'; stopAllIntervals(); }
  }, 1000);
};
const startSuccessCountdown = () => {
  stopAllIntervals();
  successCountdownInterval = setInterval(() => {
    if (countdown.value > 0) countdown.value--;
    else { emit('success', { orderId: props.orderId, transactionId: props.transactionId }); closeModal(); }
  }, 1000);
};
const stopAllIntervals = () => {
  if (statusCheckInterval) clearInterval(statusCheckInterval);
  if (countdownInterval) clearInterval(countdownInterval);
  if (successCountdownInterval) clearInterval(successCountdownInterval);
};
const formatTime = (secs) => `${Math.floor(secs/60).toString().padStart(2,'0')}:${(secs%60).toString().padStart(2,'0')}`;

onMounted(async () => { await generateQRCode(); startCountdown(); });
onUnmounted(() => stopAllIntervals());
watch(() => props.qrString, () => { if (props.qrString && !qrCodeDataUrl.value) generateQRCode(); });
</script>

<style scoped>
.payment-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.75); display: flex; align-items: center; justify-content: center; z-index: 10000; }
.payment-modal { background: white; border-radius: 24px; max-width: 480px; width: 90%; max-height: 90vh; overflow-y: auto; box-shadow: 0 20px 40px rgba(0,0,0,0.2); }
.modal-header { padding: 24px 24px 16px; text-align: center; border-bottom: 1px solid #e5e7eb; position: relative; }
.header-icon { width: 56px; height: 56px; background: #1e40af; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; color: white; }
.modal-header h2 { font-size: 22px; font-weight: 700; margin: 0 0 6px; color: #111827; }
.modal-header p { color: #6b7280; font-size: 14px; margin: 0; }
.close-btn { position: absolute; top: 20px; right: 20px; background: #f3f4f6; border: none; width: 32px; height: 32px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.2s; }
.close-btn:hover { background: #e5e7eb; transform: rotate(90deg); }
.qr-section { padding: 24px; }
.state-card { text-align: center; padding: 32px 20px; }
.state-icon { width: 64px; height: 64px; margin: 0 auto 16px; background: #fee2e2; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #dc2626; }
.success .state-icon { background: #d1fae5; color: #10b981; }
.state-card h3 { font-size: 20px; margin: 0 0 8px; }
.state-card p { color: #6b7280; margin-bottom: 24px; }
.action-btn { background: #3b82f6; color: white; border: none; padding: 10px 24px; border-radius: 30px; font-weight: 600; cursor: pointer; }
.spinner { width: 48px; height: 48px; border: 4px solid #e2e8f0; border-top-color: #3b82f6; border-radius: 50%; animation: spin 0.8s linear infinite; margin: 0 auto 16px; }
@keyframes spin { to { transform: rotate(360deg); } }
.qr-display { text-align: center; }
.qr-wrapper { background: white; padding: 16px; border-radius: 16px; display: inline-block; box-shadow: 0 4px 12px rgba(0,0,0,0.1); margin-bottom: 24px; }
.qr-image { width: 220px; height: 220px; display: block; }
.payment-info { background: #f9fafb; border-radius: 16px; padding: 16px; margin-bottom: 20px; text-align: left; }
.info-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #e5e7eb; }
.info-row:last-child { border-bottom: none; }
.info-row .amount { font-weight: 700; color: #1f2937; }
.info-row .timer { color: #f59e0b; font-weight: 500; }
.status-badge { display: inline-flex; align-items: center; gap: 8px; background: #fef3c7; padding: 8px 16px; border-radius: 30px; font-size: 14px; font-weight: 500; margin-bottom: 24px; }
.status-badge.status-success { background: #d1fae5; color: #065f46; }
.pulse-dot { width: 10px; height: 10px; background: #3b82f6; border-radius: 50%; animation: pulse 1.5s infinite; }
@keyframes pulse { 0% { opacity: 1; transform: scale(1); } 100% { opacity: 0.3; transform: scale(1.3); } }
.instructions { background: #f0f9ff; border-radius: 16px; padding: 16px; text-align: left; margin-bottom: 16px; }
.step { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; font-size: 14px; }
.step span { width: 24px; height: 24px; background: #3b82f6; color: white; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; }
.refresh-btn { background: none; border: 1px solid #d1d5db; border-radius: 30px; padding: 8px 16px; display: inline-flex; align-items: center; gap: 8px; cursor: pointer; font-size: 13px; transition: 0.2s; }
.refresh-btn:hover { background: #f3f4f6; }
.countdown-badge { margin-top: 16px; background: #e0f2fe; display: inline-block; padding: 6px 12px; border-radius: 30px; font-size: 13px; }
</style>