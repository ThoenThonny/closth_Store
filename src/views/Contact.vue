<template>
  <div class="contact-page">
    <!-- Two-column layout like register page -->
    <div class="page-wrapper">
      <!-- LEFT: Hero Panel -->
      <div class="hero-panel">
        <div class="hero-overlay"></div>
        <div class="hero-img-bg"></div>

        <div class="hero-content">
          <button class="start-btn">💌 Get in Touch</button>

          <h1 class="hero-title">
            We'd Love to<br />
            <span class="hero-accent">Hear from You</span>
          </h1>

          <p class="hero-desc">
            Have a question, feedback, or just want to say hello? Our team is
            ready to help you every step of the way.
          </p>

          <!-- Info Cards on left side -->
          <div class="info-list">
            <div class="info-item">
              <div class="info-icon">📍</div>
              <div>
                <div class="info-label">Address</div>
                <div class="info-value">
                  #123, Street 456, Sangkat Toul Tumpung 1<br />Khan Chamkar
                  Mon, Phnom Penh
                </div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">📞</div>
              <div>
                <div class="info-label">Phone</div>
                <div class="info-value">+855 12 345 678 · +855 23 456 789</div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">✉️</div>
              <div>
                <div class="info-label">Email</div>
                <div class="info-value">info@couplestore.com</div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">🕐</div>
              <div>
                <div class="info-label">Hours</div>
                <div class="info-value">
                  Mon–Fri: 8AM–6PM · Sat: 9AM–5PM · Sun: Closed
                </div>
              </div>
            </div>
          </div>

          <!-- Social -->
          <div class="social-row">
            <a href="#" class="social-btn fb">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"
                />
              </svg>
            </a>
            <a href="#" class="social-btn tg">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M21.198 2.433a2.242 2.242 0 00-1.022.215l-17.5 7.4c-.955.406-.93 1.853.043 2.223l4.394 1.56 1.747 5.528c.232.736 1.15.968 1.7.437l2.453-2.341 4.587 3.411c.69.512 1.676.148 1.865-.664l3.398-16.1c.215-1.017-.726-1.895-1.665-1.669zm-2.133 4.215l-9.83 9.286-3.7-1.314 13.53-7.972z"
                />
              </svg>
            </a>
            <a href="#" class="social-btn tk">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.26 8.26 0 004.84 1.55V6.79a4.85 4.85 0 01-1.07-.1z"
                />
              </svg>
            </a>
            <a href="#" class="social-btn yt">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- RIGHT: Contact Form -->
      <div class="form-panel">
        <div class="form-card">
          <p class="form-tagline">Send us a message</p>
          <h2 class="form-title">ទំនាក់ទំនងមកយើង</h2>

          <transition name="fade">
            <div v-if="errorMsg" class="error-toast">
              <span class="error-icon">⚠️</span>
              <div>{{ errorMsg }}</div>
            </div>
          </transition>

          <form @submit.prevent="handleSubmit" class="form-body">
            <div class="field-group two-col">
              <div class="field">
                <label>ឈ្មោះ / Name <span class="req">*</span></label>
                <div class="input-wrap">
                  <svg
                    class="field-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                  >
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <input v-model="form.name" type="text" required placeholder="Your full name" />
                </div>
              </div>
              <div class="field">
                <label>លេខទូរស័ព្ទ / Phone</label>
                <div class="input-wrap">
                  <svg
                    class="field-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                  >
                    <path
                      d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.97 2.18 2 2 0 012.95 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0121.93 14l-.01 2.92z"
                    />
                  </svg>
                  <input v-model="form.phone" type="tel" placeholder="012 345 678" />
                </div>
              </div>
            </div>

            <div class="field">
              <label>អ៊ីមែល / Email <span class="req">*</span></label>
              <div class="input-wrap">
                <svg
                  class="field-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                >
                  <path
                    d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                  />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <input v-model="form.email" type="email" required placeholder="your@email.com" />
              </div>
            </div>

            <div class="field">
              <label>ប្រធានបទ / Subject <span class="req">*</span></label>
              <div class="input-wrap">
                <svg
                  class="field-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                >
                  <path
                    d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                  />
                </svg>
                <input v-model="form.subject" type="text" required placeholder="How can we help?" />
              </div>
            </div>

            <div class="field">
              <label>សារ / Message <span class="req">*</span></label>
              <div class="input-wrap textarea-wrap">
                <textarea
                v-model="form.message"
                  rows="4"
                  required
                  placeholder="Your message..."
                ></textarea>
              </div>
            </div>

            <button type="submit" class="submit-btn">
              <span v-if="!loading">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  class="btn-icon"
                >
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
                Send Message
              </span>
              <span v-else class="loading-dots"
                >Sending<span class="dot">.</span><span class="dot">.</span
                ><span class="dot">.</span></span
              >
            </button>
          </form>

          <!-- Success Toast -->
          <transition name="fade">
            <div v-if="success" class="success-toast">
              <span class="success-icon">💌</span>
              <div>
                <div class="success-title">Message sent!</div>
                <div class="success-sub">
                  យើងនឹងឆ្លើយតបឆាប់ៗ — We'll get back to you soon.
                </div>
              </div>
            </div>
          </transition>

          <div class="divider"><span>or reach us directly</span></div>

          <div class="quick-contacts">
            <a href="tel:+85512345678" class="quick-btn">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.97 2.18 2 2 0 012.95 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0121.93 14l-.01 2.92z"
                />
              </svg>
              Call Us
            </a>
            <a href="mailto:info@couplestore.com" class="quick-btn">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
const TELEGRAM_BOT_TOKEN = "8540066750:AAGtpnt80IlE1Vv0g8OY4IAW-lJejbDxYi0";
const TELEGRAM_CHAT_ID = "6445389299";
const loading = ref(false);
const success = ref(false);
const errorMsg = ref(" ");
const subMit = ref(0);
const form = ref({
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
});

const sendTotelegram = async (data) => {
  const messages = `
  🔔 *New Contact Form Submission*

👤 *Name:* ${data.name}
📧 *Email:* ${data.email}
📞 *Phone:* ${data.phone}
📋 *Subject:* ${data.subject}

💬 *Message:*
  ${data.message}

---
_Sent from Vue Portfolio Contact Form_
_Time: ${new Date().toLocaleDateString()} _
`;

  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`

  try{
    const res = await fetch(url,{
      method:"POST",
      headers:{'Content-Type': 'application/json'},
      body:JSON.stringify({
        chat_id : TELEGRAM_CHAT_ID,
        text : messages,
        parse_mode: 'Markdown',
      }),
    })
    const result = await res.json();
    return result.ok;
  }catch(err){
    console.log(`Telegram Error: `, err);
    return false;
  }

};

// function submit

const handleSubmit = async  () =>{
  const now = Date.now();
  if(now - subMit.value < 60000){
    errorMsg.value = `សូមរងចាំមួយនាទីមុនពេលបញ្ចូលសារម្តងទៀត`
    setTimeout(()=>(errorMsg.value=''),5000);
    return;
  }
  loading.value=true;
  errorMsg.value='';
  const ok = await sendTotelegram(form.value);
  if(ok){
    success.value=true;
    form.value = {
      name:"",
      email:"",
      phone:"",
      subject:"",
      message:""
    }
    subMit.value=now;
    setTimeout(()=>(errorMsg.value= false),5000);
  }else{
    errorMsg.value = `Faild to send Message`;
    setTimeout(()=>(errorMsg.value=''),5000);
  }
  loading.value=false;
}
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap");

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.contact-page {
  font-family: "DM Sans", sans-serif;
  min-height: 100vh;
}

.page-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
}

.hero-panel {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  padding: 3rem 3rem 3rem 3.5rem;
  background: linear-gradient(
    135deg,
    #ffd6e0 0%,
    #ffb3c6 30%,
    #ffc8dd 60%,
    #cdb4db 100%
  );
}

.hero-img-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse at 80% 20%,
      rgba(255, 182, 193, 0.6) 0%,
      transparent 60%
    ),
    radial-gradient(
      ellipse at 20% 80%,
      rgba(205, 180, 219, 0.5) 0%,
      transparent 55%
    ),
    radial-gradient(
      ellipse at 50% 50%,
      rgba(255, 255, 255, 0.15) 0%,
      transparent 70%
    );
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    160deg,
    rgba(255, 150, 160, 0.25) 0%,
    rgba(180, 130, 200, 0.2) 100%
  );
}

.hero-content {
  position: relative;
  z-index: 2;
  width: 100%;
}

.start-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 50px;
  padding: 8px 20px;
  font-size: 0.8rem;
  font-weight: 500;
  color: #8b5070;
  cursor: pointer;
  margin-bottom: 1.5rem;
  letter-spacing: 0.3px;
}

.hero-title {
  font-family: "Playfair Display", serif;
  font-size: 2.6rem;
  line-height: 1.2;
  color: #fff;
  text-shadow: 0 2px 20px rgba(120, 60, 80, 0.2);
  margin-bottom: 1rem;
}

.hero-accent {
  color: #8b3a5c;
  font-style: italic;
}

.hero-desc {
  font-size: 0.92rem;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.7;
  max-width: 380px;
  margin-bottom: 2rem;
}

.info-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: rgba(255, 255, 255, 0.35);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 14px;
  padding: 12px 16px;
}

.info-icon {
  font-size: 1.1rem;
  margin-top: 1px;
  flex-shrink: 0;
}

.info-label {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #8b3a5c;
  margin-bottom: 2px;
}

.info-value {
  font-size: 0.82rem;
  color: rgba(60, 20, 40, 0.75);
  line-height: 1.5;
}

.social-row {
  display: flex;
  gap: 10px;
}

.social-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.6);
  text-decoration: none;
  transition:
    transform 0.2s,
    background 0.2s;
}

.social-btn svg {
  width: 18px;
  height: 18px;
}

.social-btn:hover {
  transform: scale(1.12);
}

.social-btn.fb {
  background: rgba(255, 255, 255, 0.5);
  color: #1877f2;
}
.social-btn.tg {
  background: rgba(255, 255, 255, 0.5);
  color: #0088cc;
}
.social-btn.tk {
  background: rgba(255, 255, 255, 0.5);
  color: #010101;
}
.social-btn.yt {
  background: rgba(255, 255, 255, 0.5);
  color: #ff0000;
}

.form-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.5rem 2rem;
  background: #fdf0f3;
}

.form-card {
  width: 100%;
  max-width: 480px;
  background: #fff;
  border-radius: 24px;
  padding: 2.5rem 2.5rem 2rem;
  box-shadow:
    0 8px 40px rgba(180, 80, 110, 0.1),
    0 2px 12px rgba(0, 0, 0, 0.04);
}

.form-tagline {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  color: #c8748e;
  margin-bottom: 4px;
}

.form-title {
  font-family: "Playfair Display", serif;
  font-size: 1.65rem;
  color: #2d1520;
  margin-bottom: 1.8rem;
  font-weight: 700;
}

/* Error toast */
.error-toast {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: #fff1f0;
  border: 1px solid #ffccc7;
  border-radius: 14px;
  padding: 14px 16px;
  margin-bottom: 1rem;
  color: #b5294e;
  font-size: 0.9rem;
}

.error-icon {
  font-size: 1.2rem;
  flex-shrink: 0;
}

.form-body {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.field label {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: #5a3040;
  margin-bottom: 6px;
  letter-spacing: 0.2px;
}

.req {
  color: #e57393;
}

.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.field-icon {
  position: absolute;
  left: 12px;
  width: 16px;
  height: 16px;
  color: #c8748e;
  pointer-events: none;
  flex-shrink: 0;
}

.input-wrap input,
.input-wrap textarea {
  width: 100%;
  padding: 10px 14px 10px 36px;
  border: 1.5px solid #f0dde3;
  border-radius: 12px;
  font-family: "DM Sans", sans-serif;
  font-size: 0.87rem;
  color: #2d1520;
  background: #fff9fb;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
  outline: none;
}

.textarea-wrap input,
.textarea-wrap textarea {
  padding-left: 14px;
  resize: none;
  padding-top: 10px;
}

.input-wrap input::placeholder,
.input-wrap textarea::placeholder {
  color: #c0a0a8;
  font-size: 0.84rem;
}

.input-wrap input:focus,
.input-wrap textarea:focus {
  border-color: #e57393;
  box-shadow: 0 0 0 3px rgba(229, 115, 147, 0.1);
  background: #fff;
}

.submit-btn {
  width: 100%;
  padding: 13px;
  background: linear-gradient(135deg, #e57393 0%, #c8507a 100%);
  color: #fff;
  border: none;
  border-radius: 14px;
  font-family: "DM Sans", sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  letter-spacing: 0.3px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition:
    opacity 0.2s,
    transform 0.15s,
    box-shadow 0.2s;
  box-shadow: 0 4px 20px rgba(200, 80, 122, 0.35);
  margin-top: 4px;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 24px rgba(200, 80, 122, 0.45);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-icon {
  width: 17px;
  height: 17px;
}

.loading-dots {
  display: flex;
  align-items: center;
  gap: 0;
}
.dot {
  animation: blink 1.2s infinite;
}
.dot:nth-child(2) {
  animation-delay: 0.2s;
}
.dot:nth-child(3) {
  animation-delay: 0.4s;
}
@keyframes blink {
  0%,
  80%,
  100% {
    opacity: 0;
  }
  40% {
    opacity: 1;
  }
}

.success-toast {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: linear-gradient(135deg, #fff0f3, #fce4ec);
  border: 1px solid #f8bbd0;
  border-radius: 14px;
  padding: 14px 16px;
  margin-top: 1rem;
}

.success-icon {
  font-size: 1.4rem;
  flex-shrink: 0;
  margin-top: 2px;
}

.success-title {
  font-weight: 700;
  color: #b5294e;
  font-size: 0.9rem;
  margin-bottom: 2px;
}

.success-sub {
  font-size: 0.78rem;
  color: #8b5060;
  line-height: 1.5;
}

.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.4s,
    transform 0.4s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 1.2rem 0 1rem;
  color: #c0a0a8;
  font-size: 0.78rem;
}
.divider::before,
.divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: #f0dde3;
}

.quick-contacts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.quick-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px;
  border: 1.5px solid #f0dde3;
  border-radius: 12px;
  background: #fff9fb;
  color: #8b3a5c;
  font-family: "DM Sans", sans-serif;
  font-size: 0.83rem;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s;
}

.quick-btn svg {
  width: 15px;
  height: 15px;
}

.quick-btn:hover {
  background: #fce4ec;
  border-color: #e57393;
  transform: translateY(-1px);
}

@media (max-width: 900px) {
  .page-wrapper {
    grid-template-columns: 1fr;
  }

  .hero-panel {
    padding: 2.5rem 2rem;
    min-height: auto;
  }

  .hero-title {
    font-size: 2rem;
  }

  .form-panel {
    padding: 2rem 1.5rem;
  }
  .form-card {
    padding: 2rem 1.5rem 1.5rem;
  }

  .two-col {
    grid-template-columns: 1fr;
  }
}
</style>
