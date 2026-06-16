<template>
  <div class="flex h-screen bg-slate-50 font-sans antialiased text-slate-800">
    
    <aside class="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shadow-xl z-20">
      
      <div class="h-16 flex items-center px-6 border-b border-slate-800 bg-slate-950/40 gap-3">
        <div class="p-1.5 bg-indigo-600 rounded-lg text-white shadow-lg shadow-indigo-500/20">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-9.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <div>
          <h2 class="text-sm font-bold tracking-wider uppercase text-white">Wellcome Admin</h2>
          <span class="text-[10px] text-slate-500 font-medium tracking-wide block -mt-0.5">Enterprise Core v2.0</span>
        </div>
      </div>

      <nav class="flex-1 px-4 py-6 space-y-1 overflow-y-auto custom-sidebar-scrollbar">
        
        <router-link to="/admin" exact class="admin-nav-item group">
          <svg class="nav-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11 3.055A9.003 9.003 0 1020.945 13H11V3.055z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
          </svg>
          <span class="truncate">Dashboard Overview</span>
        </router-link>

        <router-link to="/admin/products" class="admin-nav-item group">
          <svg class="nav-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <span class="truncate">Products Portfolio</span>
        </router-link>

        <router-link to="/admin/categories" class="admin-nav-item group">
          <svg class="nav-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
          </svg>
          <span class="truncate">Categories Taxonomy</span>
        </router-link>

        <router-link to="/admin/variants" class="admin-nav-item group">
          <svg class="nav-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
          <span class="truncate">Variants & SKUs</span>
        </router-link>

        <router-link to="/admin/orders" class="admin-nav-item group">
          <svg class="nav-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <span class="truncate">Order Processing</span>
        </router-link>

        <router-link to="/admin/users" class="admin-nav-item group">
          <svg class="nav-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <span class="truncate">User Accounts</span>
        </router-link>

        <div class="h-px bg-slate-800 my-4 mx-2"></div>

        <router-link to="/admin/drones" class="admin-nav-item group text-emerald-400 hover:text-white">
          <svg class="nav-icon text-emerald-500 group-hover:text-white transition-colors" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
          <span class="truncate font-semibold">Logistics Drone Fleet</span>
        </router-link>

      </nav>

      <div class="p-4 border-t border-slate-800 bg-slate-950/20">
        <router-link to="/" class="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-rose-950/40 hover:border-rose-900/40 border border-transparent transition-all group">
          <svg class="w-5 h-5 text-slate-500 group-hover:text-rose-400 transition-colors" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11 15l-3-3m0 0l3-3m-3 3h8M3 12a9 9 0 1118 0 9 9 0 0118 0z" />
          </svg>
          <span>Exit to Storefront</span>
        </router-link>
      </div>

    </aside>

    <div class="flex-1 flex flex-col h-screen overflow-hidden">
      
     

      <main class="flex-1 overflow-y-auto p-8 bg-slate-50">
        <RouterView />
      </main>

    </div>

  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
</script>

<style scoped>
/* Base Navigation Items Component Styling Blocks Classes Layout */
.admin-nav-item {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: 0.75rem;
  color: #94a3b8; /* Tailwind slate-400 */
  border: 1px solid transparent;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-icon {
  width: 1.25rem;
  height: 1.25rem;
  color: #64748b; /* Tailwind slate-500 */
  transition: color 0.2s ease;
}

/* Hover State Interactions Rules */
.admin-nav-item:hover {
  color: #f8fafc; /* Tailwind slate-50 */
  background-color: #1e293b; /* Tailwind slate-800 */
  border-color: #334155; /* Tailwind slate-700 */
}

.admin-nav-item:hover .nav-icon {
  color: #cbd5e1; /* Tailwind slate-300 */
}

/* Active Framework State Router Links Rules Match Layout */
.admin-nav-item.router-link-active {
  color: #ffffff;
  background-color: #4f46e5; /* Tailwind indigo-600 */
  border-color: #6366f1; /* Tailwind indigo-500 */
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.15);
}

.admin-nav-item.router-link-active .nav-icon {
  color: #ffffff;
}

/* Custom Scrollbar configuration adjustments */
.custom-sidebar-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-sidebar-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-sidebar-scrollbar::-webkit-scrollbar-thumb {
  background: #334155;
  border-radius: 99px;
}
</style>