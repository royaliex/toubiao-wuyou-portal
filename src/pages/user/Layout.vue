<template>
  <div class="min-h-screen bg-slate-50 flex">
    <!-- Sidebar -->
    <aside class="w-64 bg-[#0A1633] text-white flex flex-col fixed h-full z-20 shadow-2xl">
      <div class="p-6 flex items-center space-x-2 border-b border-white/10">
        <div class="w-8 h-8 bg-brandBlue rounded-lg flex items-center justify-center">
          <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span class="text-xl font-black tracking-wider">投标无忧</span>
      </div>

      <nav class="flex-1 p-4 space-y-2 mt-4">
        <div class="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">管理中心</div>
        
        <router-link to="/user/dashboard" custom v-slot="{ href, navigate, isActive }">
          <a :href="href" @click="navigate" :class="['flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200', isActive ? 'bg-brandBlue text-white shadow-lg shadow-brandBlue/30' : 'text-slate-400 hover:text-white hover:bg-white/5']">
            <LayoutDashboard class="w-5 h-5" />
            <span>概览</span>
          </a>
        </router-link>
        
        <router-link to="/user/assets" custom v-slot="{ href, navigate, isActive }">
          <a :href="href" @click="navigate" :class="['flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200', isActive ? 'bg-brandBlue text-white shadow-lg shadow-brandBlue/30' : 'text-slate-400 hover:text-white hover:bg-white/5']">
            <Wallet class="w-5 h-5" />
            <span>资产与支付</span>
          </a>
        </router-link>

        <router-link to="/user/orders" custom v-slot="{ href, navigate, isActive }">
          <a :href="href" @click="navigate" :class="['flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200', isActive ? 'bg-brandBlue text-white shadow-lg shadow-brandBlue/30' : 'text-slate-400 hover:text-white hover:bg-white/5']">
            <Receipt class="w-5 h-5" />
            <span>我的订单</span>
          </a>
        </router-link>

        <router-link to="/user/team" custom v-slot="{ href, navigate, isActive }">
          <a :href="href" @click="navigate" :class="['flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200', isActive ? 'bg-brandBlue text-white shadow-lg shadow-brandBlue/30' : 'text-slate-400 hover:text-white hover:bg-white/5']">
            <Users class="w-5 h-5" />
            <span>团队管理</span>
            <span v-if="user?.level === 'enterprise'" class="ml-auto text-[10px] bg-winningGold text-slate-900 px-1.5 py-0.5 rounded font-bold">企业</span>
            <span v-else-if="user?.level === 'personal'" class="ml-auto text-[10px] bg-blue-500 text-white px-1.5 py-0.5 rounded font-bold">个人</span>
          </a>
        </router-link>
      </nav>

      <div class="p-4 border-t border-white/10 space-y-2">
        <router-link to="/" class="flex items-center space-x-3 px-4 py-3 text-slate-400 hover:text-white transition-colors w-full rounded-lg hover:bg-white/5">
           <Home class="w-5 h-5" />
           <span class="text-sm">返回门户首页</span>
        </router-link>
        <button @click="handleLogout" :disabled="loadingLogout" class="flex items-center space-x-3 px-4 py-3 text-red-400 hover:text-red-300 transition-colors w-full rounded-lg hover:bg-red-500/10 disabled:opacity-50 disabled:cursor-not-allowed">
          <LogOut class="w-5 h-5" />
          <span class="text-sm">{{ loadingLogout ? '退出中...' : '退出登录' }}</span>
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 ml-64 flex flex-col min-h-screen">
      <!-- Topbar -->
      <header class="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
        <h2 class="text-lg font-bold text-slate-800">{{ pageTitle }}</h2>
        <div class="flex items-center space-x-6">
          <button class="relative text-slate-400 hover:text-brandBlue transition-colors">
            <Bell class="w-5 h-5" />
            <span class="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div class="flex items-center space-x-3 border-l border-slate-100 pl-6">
            <div class="text-right hidden md:block" v-if="user">
              <div class="text-sm font-bold text-slate-900">{{ user?.name }}</div>
              <div class="text-xs text-slate-500 flex items-center justify-end mt-0.5">
                 <span class="w-2 h-2 rounded-full mr-1" :class="user?.level === 'enterprise' ? 'bg-winningGold' : (user?.level === 'personal' ? 'bg-blue-500' : 'bg-slate-400')"></span>
                 {{ user?.levelLabel }}
              </div>
            </div>
            <div class="w-9 h-9 bg-brandBlue/10 rounded-full flex items-center justify-center text-brandBlue font-bold border-2 border-white shadow-sm">
              {{ user?.name?.charAt(0) }}
            </div>
          </div>
        </div>
      </header>

      <main class="flex-1 p-8 overflow-y-auto bg-slate-50">
        <router-view></router-view>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { LayoutDashboard, Wallet, Users, LogOut, Bell, Home, Receipt } from 'lucide-vue-next';
import { useUser } from '../../composables/useUser';

const route = useRoute();
const router = useRouter();
const { user, logout } = useUser();
const loadingLogout = ref(false);

const pageTitle = computed(() => {
  switch (route.path) {
    case '/user/dashboard': return '控制台';
    case '/user/assets': return '资产与支付';
    case '/user/orders': return '我的订单';
    case '/user/team': return '团队管理';
    default: return '';
  }
});

const handleLogout = async () => {
  if (loadingLogout.value) return;
  loadingLogout.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  logout();
  router.push('/');
  loadingLogout.value = false;
};
</script>
