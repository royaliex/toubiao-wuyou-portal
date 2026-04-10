<template>
  <div class="min-h-screen bg-slate-50 flex">
    <!-- Sidebar -->
    <aside class="w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-20">
      <div class="p-6 border-b border-slate-100 flex items-center space-x-2">
        <div class="w-8 h-8 bg-brandBlue rounded-lg flex items-center justify-center">
          <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span class="text-xl font-black text-slate-900 tracking-wider">投标无忧</span>
      </div>

      <nav class="flex-1 p-4 space-y-2 overflow-y-auto">
        <router-link to="/workbench/upload" custom v-slot="{ href, navigate, isActive }">
          <a :href="href" @click="navigate" :class="['flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors', isActive ? 'bg-brandBlue/10 text-brandBlue' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900']">
            <UploadCloud class="w-5 h-5" />
            <span>上传与解析</span>
          </a>
        </router-link>
        
        <router-link to="/workbench/report" custom v-slot="{ href, navigate, isActive }">
          <a :href="href" @click="navigate" :class="['flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors', isActive ? 'bg-brandBlue/10 text-brandBlue' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900']">
            <FileBarChart class="w-5 h-5" />
            <span>体检报告</span>
          </a>
        </router-link>

        <router-link to="/workbench/strategy" custom v-slot="{ href, navigate, isActive }">
          <a :href="href" @click="navigate" :class="['flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors', isActive ? 'bg-winningGold/10 text-winningGold' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900']">
            <Target class="w-5 h-5" />
            <span>报价策略推演</span>
            <span class="ml-auto text-[10px] bg-winningGold text-white px-1.5 py-0.5 rounded-full font-bold">PRO</span>
          </a>
        </router-link>

        <div class="pt-8 pb-2">
          <div class="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Account</div>
          <router-link to="/user/dashboard" custom v-slot="{ href, navigate, isActive }">
            <a :href="href" @click="navigate" :class="['flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors', isActive ? 'bg-brandBlue/10 text-brandBlue' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900']">
              <User class="w-5 h-5" />
              <span>用户中心</span>
            </a>
          </router-link>
        </div>
      </nav>

      <div class="p-4 border-t border-slate-100">
        <div class="bg-slate-50 rounded-lg p-4">
          <div class="flex justify-between items-center mb-2">
            <span class="text-xs font-bold text-slate-500">本月额度</span>
            <span class="text-xs font-bold text-brandBlue">42/50</span>
          </div>
          <div class="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
            <div class="bg-brandBlue h-1.5 rounded-full" style="width: 84%"></div>
          </div>
          <button class="w-full mt-3 text-xs text-brandBlue font-bold hover:underline text-center">
            升级套餐 &rarr;
          </button>
        </div>
        <div class="mt-4 flex items-center space-x-3 px-2">
          <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-brandBlue to-purple-500 flex items-center justify-center text-white text-xs font-bold">
            JD
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-slate-900 truncate">John Doe</p>
            <p class="text-xs text-slate-500 truncate">Enterprise Plan</p>
          </div>
          <button @click="handleLogout" class="text-slate-400 hover:text-slate-600">
            <LogOut class="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 ml-64 p-8 overflow-y-auto">
      <router-view></router-view>
    </main>
  </div>
</template>

<script setup lang="ts">
import { UploadCloud, FileBarChart, Target, User, LogOut } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import { useUser } from '../../composables/useUser';

const router = useRouter();
const { logout } = useUser();

const handleLogout = () => {
  logout();
  router.push('/login');
};
</script>

