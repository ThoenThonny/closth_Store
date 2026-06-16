<template>
  <div class="users-management space-y-8">
    
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Users Management</h1>
        <p class="text-sm text-slate-500 mt-1">Configure user profile registries, adjust authorization nodes, and review access lifecycles.</p>
      </div>
      <button 
        @click="openCreateModal" 
        class="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm py-2.5 px-4 rounded-xl shadow-md shadow-indigo-200 active:scale-[0.98] transition-all"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
        <span>Add User Account</span>
      </button>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
      
      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Total Registries</span>
          <h3 class="text-2xl font-bold text-slate-900 tracking-tight">{{ stats.total }}</h3>
        </div>
        <div class="bg-slate-50 border border-slate-100 text-slate-500 p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Administrative Nodes</span>
          <h3 class="text-2xl font-bold text-indigo-600 tracking-tight">{{ stats.admins }}</h3>
        </div>
        <div class="bg-indigo-50 border border-indigo-100 text-indigo-600 p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100/40 flex items-center justify-between">
        <div class="space-y-1">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Standard Accounts</span>
          <h3 class="text-2xl font-bold text-slate-700 tracking-tight">{{ stats.users }}</h3>
        </div>
        <div class="bg-slate-100 border border-slate-200 text-slate-700 p-2.5 rounded-xl">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
        </div>
      </div>

    </div>

    <div class="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-4 shadow-sm shadow-slate-100/30">
      <div class="flex-1 relative">
        <input 
          v-model="filters.search"
          type="text" 
          placeholder="Search by username parameters or emails..."
          class="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-4 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm font-medium"
        >
        <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
      </div>

      <div class="relative sm:w-64">
        <select 
          v-model="filters.role"
          class="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded-xl py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium transition-all appearance-none cursor-pointer"
        >
          <option value="">All Roles Policies</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
        <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400">
          <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
        </div>
      </div>

      <button 
        @click="resetFilters"
        class="px-5 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold rounded-xl text-sm transition-colors shrink-0"
      >
        Reset Filters
      </button>
    </div>

    <div v-if="loading" class="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
      <div class="w-8 h-8 animate-spin text-indigo-600 mx-auto" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
      </div>
      <p class="text-slate-400 text-xs font-semibold mt-4 tracking-wider uppercase">Fetching system registry parameters...</p>
    </div>

    <div v-else-if="filteredUsers.length === 0" class="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
      <svg class="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <h3 class="text-sm font-bold text-slate-800 uppercase tracking-wider">No matching node indexes</h3>
      <p class="text-xs text-slate-400 font-medium mt-1">Modify your active query arguments filters parameter chains.</p>
    </div>

    <div v-else class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50/70 border-b border-slate-200 text-slate-400 font-semibold text-xs tracking-wider uppercase">
              <th class="px-6 py-4">User Account Context</th>
              <th class="px-6 py-4">Electronic Mail</th>
              <th class="px-6 py-4">Phone Telephony</th>
              <th class="px-6 py-4">Role Matrix</th>
              <th class="px-6 py-4">Joined Lifecycle</th>
              <th class="px-6 py-4 text-right">Administrative Execution</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-sm text-slate-600">
            <tr v-for="user in filteredUsers" :key="user.id" class="hover:bg-slate-50/40 transition-colors">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="h-9 w-9 bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-full flex items-center justify-center shadow-md shadow-indigo-100 text-xs font-bold font-mono shrink-0">
                    {{ getInitials(user.name) }}
                  </div>
                  <div class="space-y-0.5">
                    <div class="font-semibold text-slate-900 leading-tight">{{ user.name || 'Anonymous User' }}</div>
                    <div class="text-[10px] text-slate-400 font-mono tracking-wider">UID: #{{ user.id }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 font-medium text-slate-600 font-mono text-xs">{{ user.email }}</td>
              <td class="px-6 py-4 font-medium text-slate-500 font-mono text-xs">{{ user.phone || 'N/A' }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span 
                  :class="user.role === 'admin' ? 'bg-indigo-50 border-indigo-100 text-indigo-700' : 'bg-slate-100 border-slate-200 text-slate-600'"
                  class="px-2.5 py-0.5 border text-xs font-semibold rounded-full tracking-wide inline-flex items-center"
                >
                  {{ user.role === 'admin' ? 'Admin' : 'User' }}
                </span>
              </td>
              <td class="px-6 py-4 text-xs font-medium text-slate-400">{{ formatDate(user.created_at) }}</td>
              <td class="px-6 py-4 text-right whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <button @click="openViewModal(user)" class="p-2 text-slate-400 hover:text-indigo-600 bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-100 rounded-xl transition-all" title="Inspect Record Profile">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  </button>
                  <button @click="openEditModal(user)" class="p-2 text-slate-400 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-100 hover:border-slate-200 rounded-xl transition-all" title="Edit Parameters">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                  </button>
                  <button @click="confirmDelete(user.id)" :disabled="user.id === currentUserId" class="p-2 text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 border border-slate-100 hover:border-rose-100 rounded-xl transition-all disabled:opacity-40" title="Wipe Registry Account Node">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-16v1a3 3 0 003 3h4m-6-3a3 3 0 01-3-3V1m-4 14v-4" /></svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Transition name="alert-modal">
      <div v-if="showModal && !viewMode" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl shadow-xl border border-slate-100 w-full max-w-md p-6 max-h-[90vh] overflow-y-auto space-y-6 modal-box custom-modal-scrollbar">
          <div class="flex justify-between items-center border-b border-slate-100 pb-3">
            <h2 class="text-base font-bold text-slate-900">{{ editMode ? 'Modify Account Profile Node' : 'Register New Core Account' }}</h2>
            <button @click="closeModal" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          
          <form @submit.prevent="saveUser" class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Full Name Account Title *</label>
              <input v-model="form.name" type="text" required placeholder="John Doe" class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium">
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Electronic Mail Address *</label>
              <input v-model="form.email" type="email" required placeholder="john@example.com" class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-mono font-medium">
            </div>

            <div v-if="!editMode">
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Authentication Password Security Token *</label>
              <input v-model="form.password" type="password" :required="!editMode" placeholder="••••••••" class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-mono">
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Phone Telephony Number</label>
              <input v-model="form.phone" type="tel" placeholder="+1234567890" class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-mono">
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Physical Spatial Address</label>
              <textarea v-model="form.address" rows="3" placeholder="123 Main St, City, Country" class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium resize-none"></textarea>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Authorization Privilege Role Access Policy</label>
              <div class="relative">
                <select v-model="form.role" class="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium transition-all appearance-none cursor-pointer">
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>
            </div>

            <div class="flex gap-3 pt-3 border-t border-slate-100">
              <button type="submit" :disabled="saving" class="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-2.5 px-4 rounded-xl shadow-md transition-colors disabled:opacity-40">
                {{ saving ? 'Synchronizing...' : (editMode ? 'Save Changes' : 'Register Account') }}
              </button>
              <button type="button" @click="closeModal" class="px-5 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-sm font-semibold transition-colors">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>

    <Transition name="alert-modal">
      <div v-if="showModal && viewMode" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl shadow-xl border border-slate-100 w-full max-w-md p-6 space-y-6 modal-box">
          <div class="flex justify-between items-center border-b border-slate-100 pb-3">
            <h2 class="text-base font-bold text-slate-900">Account File Audit</h2>
            <button @click="closeModal" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div class="space-y-4">
            <div class="flex items-center justify-center pb-2">
              <div class="h-16 w-16 bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-indigo-100 font-mono text-xl font-extrabold">
                {{ getInitials(viewUser.name) }}
              </div>
            </div>

            <div class="grid grid-cols-3 gap-2 text-xs border-b border-slate-100 pb-2.5 items-center">
              <span class="text-slate-400 font-semibold uppercase tracking-wider">Account Title</span>
              <span class="col-span-2 text-slate-900 font-bold text-sm">{{ viewUser.name || 'N/A' }}</span>
            </div>

            <div class="grid grid-cols-3 gap-2 text-xs border-b border-slate-100 pb-2.5 items-center">
              <span class="text-slate-400 font-semibold uppercase tracking-wider">Email Route</span>
              <span class="col-span-2 text-slate-800 font-medium font-mono truncate">{{ viewUser.email }}</span>
            </div>

            <div class="grid grid-cols-3 gap-2 text-xs border-b border-slate-100 pb-2.5 items-center">
              <span class="text-slate-400 font-semibold uppercase tracking-wider">Telephony Link</span>
              <span class="col-span-2 text-slate-800 font-semibold font-mono">{{ viewUser.phone || 'No direct node connection link.' }}</span>
            </div>

            <div class="grid grid-cols-3 gap-2 text-xs border-b border-slate-100 pb-2.5 items-start">
              <span class="text-slate-400 font-semibold uppercase tracking-wider pt-0.5">Base Address</span>
              <span class="col-span-2 text-slate-700 font-medium leading-relaxed">{{ viewUser.address || 'No location vectors assigned coordinates indices.' }}</span>
            </div>

            <div class="grid grid-cols-3 gap-2 text-xs border-b border-slate-100 pb-2.5 items-center">
              <span class="text-slate-400 font-semibold uppercase tracking-wider">Policy Level</span>
              <span class="col-span-2">
                <span :class="viewUser.role === 'admin' ? 'bg-indigo-50 border-indigo-100 text-indigo-700' : 'bg-slate-100 border-slate-200 text-slate-600'" class="px-2 py-0.5 border font-bold text-[10px] uppercase tracking-wider rounded-full">{{ viewUser.role }}</span>
              </span>
            </div>

            <div class="grid grid-cols-3 gap-2 text-xs items-center">
              <span class="text-slate-400 font-semibold uppercase tracking-wider">Registration Clock</span>
              <span class="col-span-2 text-slate-600 font-medium">{{ formatDate(viewUser.created_at) }}</span>
            </div>
          </div>

          <button @click="closeModal" class="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm py-2.5 px-4 rounded-xl shadow-md transition-all">
            Close Audit Port
          </button>
        </div>
      </div>
    </Transition>

    <Transition name="alert-modal">
      <div v-if="toast.show" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
        <div class="bg-white rounded-2xl shadow-xl border border-slate-100 max-w-sm w-full p-6 text-center space-y-4 modal-box">
          <div :class="toast.type === 'success' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'" class="w-12 h-12 border rounded-full flex items-center justify-center mx-auto shadow-inner">
            <svg v-if="toast.type === 'success'" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <div class="space-y-1">
            <h3 class="font-bold text-slate-900 text-base">{{ toast.type === 'success' ? 'Operation Success' : 'Transaction Fault' }}</h3>
            <p class="text-xs text-slate-500 leading-relaxed font-medium">{{ toast.message }}</p>
          </div>
          <button type="button" @click="toast.show = false" :class="toast.type === 'success' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200' : 'bg-rose-600 hover:bg-rose-700 shadow-rose-200'" class="w-full text-white font-semibold text-sm py-2 px-4 rounded-xl shadow-md transition-all">
            Dismiss
          </button>
        </div>
      </div>
    </Transition>

    <Transition name="alert-modal">
      <div v-if="deleteModal.show" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl shadow-xl border border-slate-100 max-w-sm w-full p-6 text-center space-y-4 modal-box">
          <div class="bg-rose-50 border border-rose-100 text-rose-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-16v1a3 3 0 003 3h4m-6-3a3 3 0 01-3-3V1m-4 14v-4" /></svg>
          </div>
          <div class="space-y-1">
            <h3 class="font-bold text-slate-900 text-base">Terminate User Node Account</h3>
            <p class="text-xs text-slate-500 leading-relaxed font-medium">Are you sure you want to remove this profile registry? All active telemetry privileges logs will be permanently scrubbed.</p>
          </div>
          <div class="flex gap-3 pt-2">
            <button @click="executeUserDeletion" class="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm py-2 px-4 rounded-xl shadow-md shadow-rose-200 transition-colors">
              Confirm Wipe
            </button>
            <button @click="deleteModal.show = false" class="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-sm py-2 px-4 rounded-xl transition-colors">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import api from '../../api';

const users = ref([]);
const loading = ref(false);
const saving = ref(false);
const showModal = ref(false);
const editMode = ref(false);
const viewMode = ref(false);
const currentUserId = ref(null);
const viewUser = ref({});

const filters = ref({
  search: '',
  role: ''
});

const form = ref({
  name: '',
  email: '',
  password: '',
  phone: '',
  address: '',
  role: 'user'
});

const toast = ref({
  show: false,
  message: '',
  type: 'success'
});

// Custom interactive confirmation tracking pointers definitions
const deleteModal = ref({ show: false, targetId: null });

// Stats
const stats = computed(() => ({
  total: users.value.length,
  admins: users.value.filter(u => u.role === 'admin').length,
  users: users.value.filter(u => u.role === 'user').length
}));

// Filtered users
const filteredUsers = computed(() => {
  let result = users.value;

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase();
    result = result.filter(u => 
      u.name?.toLowerCase().includes(search) ||
      u.email?.toLowerCase().includes(search)
    );
  }

  if (filters.value.role) {
    result = result.filter(u => u.role === filters.value.role);
  }

  return result;
});

// Custom Modal Dynamic Alerts Wrapper Hub Triggers
const showToast = (message, type = 'success') => {
  toast.value = { show: true, message, type };
};

// Fetch users
const fetchUsers = async () => {
  loading.value = true;
  try {
    const response = await api.users.getAll();
    users.value = response.data.data || [];
  } catch (error) {
    console.error('Error fetching users:', error);
    showToast('Failed to acquire profile parameters records entries.', 'error');
  } fillable: {
    loading.value = false;
  }
};

// Get current user
const getCurrentUser = async () => {
  try {
    const response = await api.auth.getMe();
    currentUserId.value = response.data.data.id;
  } catch (error) {
    console.error('Error getting current user:', error);
  }
};

// Modal functions
const openCreateModal = () => {
  editMode.value = false;
  viewMode.value = false;
  form.value = {
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    role: 'user'
  };
  showModal.value = true;
};

const openEditModal = (user) => {
  editMode.value = true;
  viewMode.value = false;
  form.value = {
    id: user.id,
    name: user.name || '',
    email: user.email,
    phone: user.phone || '',
    address: user.address || '',
    role: user.role
  };
  showModal.value = true;
};

const openViewModal = (user) => {
  viewMode.value = true;
  viewUser.value = user;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  viewMode.value = false;
  form.value = {
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    role: 'user'
  };
};

// CRUD operations
const saveUser = async () => {
  saving.value = true;
  try {
    if (editMode.value) {
      await api.users.update(form.value.id, form.value);
      showToast('Account credentials parameters modified successfully.', 'success');
    } else {
      await api.users.create(form.value);
      showToast('New user registry created and synchronized successfully.', 'success');
    }
    
    await fetchUsers();
    closeModal();
  } catch (error) {
    console.error('Error saving user:', error);
    const errorMsg = error.response?.data?.message || 'Failed to submit account parameter states changes.';
    showToast(errorMsg, 'error');
  } finally {
    saving.value = false;
  }
};

const confirmDelete = (id) => {
  if (id === currentUserId.value) {
    showToast('Self account termination block constraint triggered.', 'error');
    return;
  }
  deleteModal.value = { show: true, targetId: id };
};

const executeUserDeletion = async () => {
  const targetId = deleteModal.value.targetId;
  deleteModal.value.show = false;
  try {
    await api.users.delete(targetId);
    showToast('User record completely wiped out from node databases indices.', 'success');
    await fetchUsers();
  } catch (error) {
    console.error('Error deleting user:', error);
    showToast('Failed to wipe target registry accounts logs.', 'error');
  }
};

const resetFilters = () => {
  filters.value = { search: '', role: '' };
};

const getInitials = (name) => {
  if (!name) return '?';
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

onMounted(() => {
  getCurrentUser();
  fetchUsers();
});
</script>

<style scoped>
select {
  background-image: none;
}

/* Custom scrollbars configuration tracking mappings adjustments for inner container areas */
.custom-modal-scrollbar::-webkit-scrollbar {
  width: 5px;
}
.custom-modal-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-modal-scrollbar::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 99px;
}

/* ── CUSTOM ALERT MODAL TRANSITIONS ── */
.alert-modal-enter-active,
.alert-modal-leave-active {
  transition: opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.alert-modal-enter-from,
.alert-modal-leave-to {
  opacity: 0;
}

.alert-modal-enter-active .modal-box {
  animation: modal-scale-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.alert-modal-leave-active .modal-box {
  animation: modal-scale-out 0.2s cubic-bezier(0.4, 0, 1, 1);
}

@keyframes modal-scale-in {
  0% { transform: scale(0.92) translateY(6px); opacity: 0; }
  100% { transform: scale(1) translateY(0); opacity: 1; }
}

@keyframes modal-scale-out {
  0% { transform: scale(1) translateY(0); opacity: 1; }
  100% { transform: scale(0.96) translateY(3px); opacity: 0; }
}
</style>