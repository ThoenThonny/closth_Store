<template>
  <div class="admin-orders space-y-8">
    
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">គ្រប់គ្រងការបញ្ជាទិញ / Order Ledger</h1>
        <p class="text-sm text-slate-500 mt-1">Monitor fulfillment processing, real-time dispatch delivery tracking streams, and logistics nodes.</p>
      </div>
      <div class="text-xs font-semibold bg-slate-100 border border-slate-200 px-3 py-1.5 text-slate-600 rounded-xl tracking-wide">
        សរុប / Total Logs: {{ orders.length }}
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
      
      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">សរុប / Total</span>
          <h3 class="text-2xl font-bold text-slate-900 tracking-tight">{{ orders.length }}</h3>
        </div>
        <div class="bg-slate-50 border border-slate-100 text-slate-500 p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">កំពុងរង់ចាំ / Pending</span>
          <h3 class="text-2xl font-bold text-amber-600 tracking-tight">{{ statusCount.pending }}</h3>
        </div>
        <div class="bg-amber-50 border border-amber-100 text-amber-600 p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">បានបង់ / Paid</span>
          <h3 class="text-2xl font-bold text-indigo-600 tracking-tight">{{ statusCount.paid }}</h3>
        </div>
        <div class="bg-indigo-50 border border-indigo-100 text-indigo-600 p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">កំពុងដឹក / Shipped</span>
          <h3 class="text-2xl font-bold text-slate-700 tracking-tight">{{ statusCount.shipped }}</h3>
        </div>
        <div class="bg-slate-100 border border-slate-200 text-slate-700 p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">បានបញ្ចប់ / Completed</span>
          <h3 class="text-2xl font-bold text-slate-900 tracking-tight">{{ statusCount.completed }}</h3>
        </div>
        <div class="bg-slate-900 text-white p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
        </div>
      </div>

    </div>

    <div class="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-4 shadow-sm shadow-slate-100/30">
      <div class="relative sm:w-64">
        <select 
          v-model="filterStatus"
          class="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded-xl py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium transition-all appearance-none cursor-pointer"
        >
          <option value="">ស្ថានភាពទាំងអស់ / All Status</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="shipped">Shipped</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400">
          <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
        </div>
      </div>
      
      <div class="flex-1 relative">
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="ស្វែងរក Order ID, Customer..."
          class="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-4 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
        >
        <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50/70 border-b border-slate-200 text-slate-400 font-semibold text-xs tracking-wider uppercase">
              <th class="px-6 py-4">Order ID</th>
              <th class="px-6 py-4">អតិថិជន / Customer</th>
              <th class="px-6 py-4">ទំនិញ / Items</th>
              <th class="px-6 py-4">តម្លៃ / Total</th>
              <th class="px-6 py-4">ស្ថានភាព / Status</th>
              <th class="px-6 py-4">វិធីបង់ / Payment</th>
              <th class="px-6 py-4">កាលបរិច្ឆេទ / Date</th>
              <th class="px-6 py-4 text-right">សកម្មភាព / Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-sm text-slate-600">
            <tr v-for="order in filteredOrders" :key="order.id" class="hover:bg-slate-50/40 transition-colors">
              <td class="px-6 py-4 font-mono font-bold text-indigo-600">#{{ order.id }}</td>
              <td class="px-6 py-4">
                <div class="space-y-0.5">
                  <p class="font-semibold text-slate-900 leading-tight">{{ order.User?.name || 'Guest User' }}</p>
                  <p class="text-xs text-slate-400 font-medium">{{ order.User?.email }}</p>
                  <p class="text-[10px] text-slate-400 font-mono">{{ order.User?.phone }}</p>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-slate-500 font-medium">
                {{ order.items?.length || 0 }} items
              </td>
              <td class="px-6 py-4 whitespace-nowrap font-bold text-slate-900">
                ${{ order.total_price }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="relative inline-block">
                  <select 
                    v-model="order.status"
                    @change="updateOrderStatus(order.id, order.status)"
                    :class="getStatusSelectClass(order.status)"
                    class="text-xs rounded-full py-1.5 pl-3 pr-7 border-0 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 appearance-none cursor-pointer transition-all"
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="shipped">Shipped</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 text-slate-500/70">
                    <svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-xs text-slate-400 font-semibold">
                {{ getPaymentMethod(order.payment_method) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-xs text-slate-400 font-medium">
                {{ formatDate(order.created_at) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right">
                <div class="inline-flex items-center gap-1.5">
                  <button @click="viewOrderDetails(order)" class="p-2 text-slate-400 hover:text-indigo-600 bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-100 rounded-xl transition-all" title="View Details">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  </button>
                  <button v-if="order.latitude && order.longitude" @click="openTrackMap(order)" class="p-2 text-slate-400 hover:text-emerald-600 bg-slate-50 hover:bg-emerald-50 border border-slate-100 hover:border-emerald-100 rounded-xl transition-all" title="Track Drone on Map">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </button>
                  <button @click="assignDrone(order.id)" class="p-2 text-slate-400 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-100 hover:border-slate-200 rounded-xl transition-all" title="Assign Drone">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                  </button>
                  <button @click="printOrder(order)" class="p-2 text-slate-400 hover:text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-100 hover:border-slate-200 rounded-xl transition-all" title="Print Invoice">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                  </button>
                  <button @click="confirmDeleteOrder(order)" :disabled="deletingId === order.id" class="p-2 text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 border border-slate-100 hover:border-rose-100 rounded-xl transition-all disabled:opacity-40" title="Delete Order">
                    <svg v-if="deletingId === order.id" class="w-4 h-4 animate-spin text-slate-400" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" /><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                    <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-16v1a3 3 0 003 3h4m-6-3a3 3 0 01-3-3V1m-4 14v-4" /></svg>
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredOrders.length === 0">
              <td colspan="8" class="px-6 py-12 text-center text-slate-400 italic bg-slate-50/10">No order logs correspond to search conditions.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div 
      v-if="selectedOrder" 
      class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto"
      @click.self="closeModal"
    >
      <div class="bg-white rounded-2xl shadow-xl border border-slate-100 max-w-6xl w-full p-6 my-8 max-h-[90vh] overflow-y-auto space-y-6">
        <div class="flex justify-between items-center border-b border-slate-100 pb-4">
          <div>
            <h2 class="text-xl font-bold text-slate-900">Order Record Registry #{{ selectedOrder.id }}</h2>
            <p class="text-xs text-slate-400 mt-0.5">Fulfillment monitoring details interface node context.</p>
          </div>
          <button @click="closeModal" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 transition-colors">
            <svg class="w-6 Sec h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l18 18" /></svg>
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
          <div class="space-y-1.5">
            <h3 class="font-bold text-xs uppercase tracking-wider text-slate-400">អតិថិជន / Recipient Info</h3>
            <p class="text-sm font-semibold text-slate-800">Name: <span class="text-slate-600 font-medium">{{ selectedOrder.User?.name || 'Guest Account' }}</span></p>
            <p class="text-sm font-semibold text-slate-800">Email: <span class="text-slate-600 font-mono">{{ selectedOrder.User?.email || 'N/A' }}</span></p>
            <p class="text-sm font-semibold text-slate-800">Phone: <span class="text-slate-600 font-mono">{{ selectedOrder.User?.phone || 'N/A' }}</span></p>
          </div>
          <div class="space-y-1.5">
            <h3 class="font-bold text-xs uppercase tracking-wider text-slate-400">ការបញ្ជាទិញ / Invoice Data</h3>
            <p class="text-sm font-semibold text-slate-800">Timestamp: <span class="text-slate-600 font-medium">{{ formatDate(selectedOrder.created_at) }}</span></p>
            <p class="text-sm font-semibold text-slate-800">Status Node: <span class="text-slate-600 font-medium">{{ selectedOrder.status }}</span></p>
            <p class="text-sm font-semibold text-slate-800">Settlement Method: <span class="text-slate-600 font-medium">{{ getPaymentMethod(selectedOrder.payment_method) }}</span></p>
          </div>
        </div>

        <div v-if="selectedOrder.latitude && selectedOrder.longitude" class="space-y-3">
          <h3 class="font-bold text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <svg class="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4" /></svg>
            Live Tracking Telemetry Map (Satellite Layer Mode)
          </h3>
          <div class="relative overflow-hidden rounded-2xl border border-slate-200 shadow-inner">
            <div id="admin-tracking-map" style="height: 420px; width: 100%; background: #f8fafc;"></div>
            <div v-if="trackingError" class="absolute inset-0 bg-rose-50/90 text-rose-700 flex items-center justify-center font-medium text-sm p-4 text-center">{{ trackingError }}</div>
          </div>
          
          <div v-if="trackingInfo" class="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-900 text-slate-300 p-4 rounded-xl font-medium text-xs">
            <div class="space-y-0.5"><span class="text-slate-500 font-bold uppercase tracking-wider block">Logistics Node</span><span class="text-slate-100 font-semibold">{{ trackingInfo.drone?.name || trackingInfo.drone?.id || 'Unassigned' }}</span></div>
            <div class="space-y-0.5"><span class="text-slate-500 font-bold uppercase tracking-wider block">Battery Capacity</span><span class="text-slate-100 font-mono font-bold">{{ trackingInfo.drone?.battery_level ?? '-' }}%</span></div>
            <div class="space-y-0.5"><span class="text-slate-500 font-bold uppercase tracking-wider block">Fulfillment Telemetry</span><span class="text-slate-100 font-semibold">{{ trackingInfo.delivery_status || 'Offline' }}</span></div>
            <div class="space-y-0.5"><span class="text-slate-500 font-bold uppercase tracking-wider block">Last Core Ping</span><span class="text-slate-100 font-mono font-semibold">{{ trackingInfo.drone?.last_update ? formatTime(trackingInfo.drone.last_update) : '-' }}</span></div>
          </div>
        </div>
        <div v-else class="p-4 bg-amber-50/60 border border-amber-200/50 rounded-xl text-center text-amber-800 text-sm italic">
          No geocoded tracking coordinate assets saved inside this order node database structure.
        </div>

        <div class="space-y-2">
          <h3 class="font-bold text-xs uppercase tracking-wider text-slate-400">អាសយដ្ឋាន / Shipping Destination</h3>
          <p class="text-sm font-medium text-slate-700 whitespace-pre-line bg-slate-50 p-3 rounded-xl border border-slate-100">{{ selectedOrder.shipping_address }}</p>
        </div>

        <div class="space-y-3">
          <h3 class="font-bold text-xs uppercase tracking-wider text-slate-400">ទំនិញ / Manifest Items Basket</h3>
          <div class="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden max-h-64 overflow-y-auto">
            <div v-for="item in selectedOrder.items" :key="item.id" class="flex gap-4 p-4 bg-white hover:bg-slate-50/30 transition-colors items-center">
              <img :src="item.variant?.Product?.image_url" class="w-14 h-14 object-cover rounded-xl bg-slate-50 border border-slate-100">
              <div class="flex-1 min-w-0">
                <p class="font-semibold text-slate-900 text-sm truncate">{{ item.variant?.Product?.name }}</p>
                <p class="text-xs text-slate-400 font-medium mt-0.5">Size: {{ item.variant?.size }} • Color: {{ item.variant?.color }}</p>
              </div>
              <div class="text-right font-mono">
                <p class="text-sm font-bold text-slate-900">${{ (item.price * item.quantity).toFixed(2) }}</p>
                <p class="text-[11px] text-slate-400 font-medium">${{ item.price }} × {{ item.quantity }}</p>
              </div>
            </div>
          </div>
          <div class="flex justify-end pt-2">
            <div class="text-right space-y-0.5">
              <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Invoice Aggregate</span>
              <p class="text-2xl font-black text-indigo-600">${{ selectedOrder.total_price }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Transition name="alert-modal">
      <div v-if="alertModal.show" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
        <div class="bg-white rounded-2xl shadow-xl border border-slate-100 max-w-sm w-full p-6 text-center space-y-4 modal-box">
          <div :class="alertModal.type === 'success' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'" class="w-12 h-12 border rounded-full flex items-center justify-center mx-auto shadow-inner">
            <svg v-if="alertModal.type === 'success'" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <div class="space-y-1">
            <h3 class="font-bold text-slate-900 text-base">{{ alertModal.title }}</h3>
            <p class="text-xs text-slate-500 leading-relaxed font-medium">{{ alertModal.message }}</p>
          </div>
          <button @click="alertModal.show = false" :class="alertModal.type === 'success' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200' : 'bg-rose-600 hover:bg-rose-700 shadow-rose-200'" class="w-full text-white font-semibold text-sm py-2 px-4 rounded-xl shadow-md transition-all">
            Dismiss
          </button>
        </div>
      </div>
    </Transition>

    <div
      v-if="orderToDelete"
      class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    >
      <div class="bg-white rounded-2xl shadow-xl border border-slate-100 max-w-md w-full p-6 space-y-5">
        <div class="flex items-start gap-4">
          <div class="bg-rose-50 border border-rose-100 text-rose-600 p-2.5 rounded-xl shadow-inner shrink-0">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-16v1a3 3 0 003 3h4m-6-3a3 3 0 01-3-3V1m-4 14v-4" /></svg>
          </div>
          <div class="space-y-1">
            <h2 class="text-lg font-bold text-slate-900">លុបការបញ្ជាទិញ / Terminate Order</h2>
            <p class="text-xs text-slate-500 font-medium leading-relaxed">តើអ្នកប្រាកដជាចង់លុបចោលសកម្មភាពរបស់ <strong>Order #{{ orderToDelete.id }}</strong> នេះជាអចិន្ត្រៃយ៍មែនទេ?</p>
          </div>
        </div>
        
        <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 text-xs font-semibold text-slate-600 space-y-1.5 font-sans">
          <div class="flex justify-between"><span>Account Profile:</span> <span class="text-slate-900 font-bold">{{ orderToDelete.User?.name || 'Guest User' }}</span></div>
          <div class="flex justify-between"><span>Registry Invoice Total:</span> <span class="text-slate-900 font-bold">${{ orderToDelete.total_price }}</span></div>
        </div>

        <div class="bg-rose-50 border border-rose-100 rounded-xl p-3 text-xs text-rose-800 font-medium leading-relaxed">
          ⚠️ សកម្មភាពនេះមិនអាចដកវិញបានទេ! ទិន្នន័យបញ្ជាទិញនេះនឹងត្រូវលុបចេញពីប្រព័ន្ធ telemetry ទាំងស្រុង។
        </div>
        
        <div class="flex gap-3 justify-end pt-1">
          <button
            @click="orderToDelete = null"
            class="px-4 py-2 text-xs font-bold border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors"
          >
            បោះបង់ / Cancel
          </button>
          <button
            @click="deleteOrder"
            :disabled="deletingId !== null"
            class="px-4 py-2 text-xs font-bold bg-rose-600 text-white rounded-xl hover:bg-rose-700 shadow-md shadow-rose-200 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            <span v-if="deletingId !== null">កំពុងលុប...</span>
            <span v-else>លុប / Confirm Delete</span>
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import api from '../../api';
import { loadGoogleMapsAPI } from '../../utils/loadGoogleMaps';

const router = useRouter();

const orders = ref([]);
const filterStatus = ref('');
const searchQuery = ref('');
const selectedOrder = ref(null);
const trackingInfo = ref(null);
const trackingError = ref('');
const orderToDelete = ref(null);   
const deletingId = ref(null);      

// Real-time loop handle and layout map references
const pollingTimer = ref(null);
let map = null;
let destMarker = null;
let droneMarker = null;
let routeLine = null;
let directionsService = null;

// Custom UI Dialog Modal States
const alertModal = ref({ show: false, title: '', message: '', type: 'success' });

const triggerAlertModal = (title, message, type = 'success') => {
  alertModal.value = { show: true, title, message, type };
};

const statusCount = computed(() => ({
  pending: orders.value.filter(o => o.status === 'pending').length,
  paid: orders.value.filter(o => o.status === 'paid').length,
  shipped: orders.value.filter(o => o.status === 'shipped').length,
  completed: orders.value.filter(o => o.status === 'completed').length,
}));

const filteredOrders = computed(() => {
  let filtered = orders.value;
  if (filterStatus.value) filtered = filtered.filter(o => o.status === filterStatus.value);
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase();
    filtered = filtered.filter(o =>
      o.id.toString().includes(q) ||
      o.User?.name?.toLowerCase().includes(q) ||
      o.User?.email?.toLowerCase().includes(q)
    );
  }
  return filtered;
});

onMounted(async () => {
  await fetchOrders();
});

const fetchOrders = async () => {
  try {
    const res = await api.orders.getAll();
    orders.value = res.data.data;
  } catch (err) {
    console.error('Failed to fetch orders:', err);
  }
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('km-KH', {
    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });
};
const formatTime = (iso) => iso ? new Date(iso).toLocaleTimeString() : '-';

const getStatusSelectClass = (status) => ({
  pending: 'bg-amber-50 text-amber-700 border border-amber-200/60',
  paid: 'bg-indigo-50 text-indigo-700 border border-indigo-100',
  shipped: 'bg-slate-800 text-slate-100',
  completed: 'bg-slate-900 text-white',
  cancelled: 'bg-rose-50 text-rose-700 border border-rose-100'
}[status] || 'bg-slate-100 text-slate-600');

const getPaymentMethod = (method) => {
  const methods = { credit_card: 'Card', cash_on_delivery: 'COD', bank_transfer: 'Bank' };
  return methods[method] || method;
};

const updateOrderStatus = async (orderId, newStatus) => {
  try {
    await api.orders.updateStatus(orderId, newStatus);
    triggerAlertModal('Status Updated', 'The logistical status routing parameters rewritten successfully!', 'success');
  } catch (error) {
    triggerAlertModal('Execution Aborted', 'Operation database validation connection dropped.', 'error');
    await fetchOrders();
  }
};

const confirmDeleteOrder = (order) => {
  orderToDelete.value = order;
};

const deleteOrder = async () => {
  if (!orderToDelete.value) return;
  deletingId.value = orderToDelete.value.id;
  try {
    await api.orders.delete(orderToDelete.value.id);
    orders.value = orders.value.filter(o => o.id !== orderToDelete.value.id);
    orderToDelete.value = null;
    triggerAlertModal('Record Removed', 'The target order entry profile has been completely wiped from database records.', 'success');
  } catch (error) {
    triggerAlertModal('Wipe Failed', error.response?.data?.message || 'Access pipeline validation error.', 'error');
  } finally {
    deletingId.value = null;
  }
};

const viewOrderDetails = (order) => {
  selectedOrder.value = order;
  if (order.latitude && order.longitude) {
    startTrackingPolling(order.id);
  }
};

const openTrackMap = (order) => {
  selectedOrder.value = order;
  if (order.latitude && order.longitude) {
    startTrackingPolling(order.id);
  } else {
    triggerAlertModal('Telemetry Missing', 'This register ledger contains no valid spatial telemetry coordinates points.', 'error');
  }
};

const startTrackingPolling = (orderId) => {
  if (pollingTimer.value) clearInterval(pollingTimer.value);
  loadTrackingMap(orderId);
  pollingTimer.value = setInterval(async () => {
    try {
      const res = await api.tracking.getDroneTracking(orderId);
      trackingInfo.value = res.data.data;
      updateMapWithDrone();
    } catch (err) {
      console.error('Error fetching live location stream:', err);
    }
  }, 4000);
};

const closeModal = () => {
  if (pollingTimer.value) {
    clearInterval(pollingTimer.value);
    pollingTimer.value = null;
  }
  selectedOrder.value = null;
  map = null;
  destMarker = null;
  droneMarker = null;
  routeLine = null;
  directionsService = null;
  trackingInfo.value = null;
  trackingError.value = '';
};

const loadTrackingMap = async (orderId) => {
  trackingError.value = '';
  await nextTick();
  try {
    const res = await api.tracking.getDroneTracking(orderId);
    trackingInfo.value = res.data.data;
  } catch (err) {
    console.error('Tracking fetch error', err);
    trackingError.value = err.response?.data?.message || 'Could not fetch drone data';
  }
  const key = import.meta.env.VITE_GOOGLE_MAPS_KEY;
  if (!key) {
    trackingError.value = 'Google Maps API key missing';
    return;
  }
  await loadGoogleMapsAPI(key);
  const el = document.getElementById('admin-tracking-map');
  if (!el) return;
  const lat = parseFloat(selectedOrder.value.latitude);
  const lng = parseFloat(selectedOrder.value.longitude);
  
  if (map) {
    map.setCenter({ lat, lng });
    if (destMarker) destMarker.setPosition({ lat, lng });
    if (trackingInfo.value?.drone?.current_location) updateMapWithDrone();
    return;
  }

  map = new google.maps.Map(el, { 
    center: { lat, lng }, 
    zoom: 16, 
    mapTypeId: 'hybrid', 
    mapTypeControl: false,
    fullscreenControl: false,
    streetViewControl: false
  });

  directionsService = new google.maps.DirectionsService();

  destMarker = new google.maps.Marker({
    position: { lat, lng },
    map,
    title: 'Customer delivery location',
    icon: {
      url: 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png',
      scaledSize: new google.maps.Size(40, 40)
    }
  });

  droneMarker = new google.maps.Marker({
    map: null,
    title: 'Delivery Drone Tracker',
    icon: {
      path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW, 
      scale: 6,
      fillColor: '#10B981', 
      fillOpacity: 1,
      strokeColor: '#047857',
      strokeWeight: 2,
      anchor: new google.maps.Point(0, 0),
      rotation: 0 
    }
  });

  routeLine = new google.maps.Polyline({
    path: [],
    geodesic: true,
    strokeColor: '#10B981', 
    strokeOpacity: 0.85,
    strokeWeight: 7,        
    map
  });

  if (trackingInfo.value?.drone?.current_location) updateMapWithDrone();
};

const updateMapWithDrone = () => {
  if (!trackingInfo.value?.drone?.current_location) return;
  const { lat, lng, heading } = trackingInfo.value.drone.current_location;
  if (!lat || !lng) return;
  const dronePos = new google.maps.LatLng(lat, lng);
  
  if (droneMarker) {
    droneMarker.setPosition(dronePos);
    if (heading !== undefined) {
      const iconDef = droneMarker.getIcon();
      iconDef.rotation = Number(heading);
      droneMarker.setIcon(iconDef);
    }
    droneMarker.setMap(map);
  }

  if (destMarker && destMarker.getPosition() && routeLine && directionsService) {
    directionsService.route({
      origin: dronePos,
      destination: destMarker.getPosition(),
      travelMode: google.maps.TravelMode.DRIVING
    }, (result, status) => {
      if (status === google.maps.DirectionsStatus.OK) {
        routeLine.setPath(result.routes[0].overview_path);
      } else {
        routeLine.setPath([dronePos, destMarker.getPosition()]);
      }
    });
  }

  const bounds = new google.maps.LatLngBounds();
  bounds.extend(destMarker.getPosition());
  bounds.extend(dronePos);
  map.fitBounds(bounds);
};

const assignDrone = (orderId) => {
  router.push(`/admin/assign-drone/${orderId}`);
};

const printOrder = (order) => {
  triggerAlertModal('Thermal Printing Output', 'Spooling active layout engine pipelines... Coming soon!', 'success');
};

onBeforeUnmount(() => {
  if (pollingTimer.value) clearInterval(pollingTimer.value);
  if (map) map = null;
});
</script>

<style scoped>
select {
  background-image: none;
}

/* ── CUSTOM ALERT MODAL TRANSITION ANIMATIONS ── */

/* Backdrop Fade effect handles */
.alert-modal-enter-active,
.alert-modal-leave-active {
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.alert-modal-enter-from,
.alert-modal-leave-to {
  opacity: 0;
}

/* Modal Inner Box Pop Scale effect handles */
.alert-modal-enter-active .modal-box {
  animation: modal-pop-in 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.alert-modal-leave-active .modal-box {
  animation: modal-pop-out 0.25s cubic-bezier(0.4, 0, 1, 1);
}

@keyframes modal-pop-in {
  0% {
    transform: scale(0.9) translateY(8px);
    opacity: 0;
  }
  100% {
    transform: scale(1) translateY(0);
    opacity: 1;
  }
}

@keyframes modal-pop-out {
  0% {
    transform: scale(1) translateY(0);
    opacity: 1;
  }
  100% {
    transform: scale(0.95) translateY(4px);
    opacity: 0;
  }
}
</style>