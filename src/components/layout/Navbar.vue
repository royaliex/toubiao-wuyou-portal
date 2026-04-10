<template>
  <nav 
    :class="[
      'fixed left-0 right-0 z-50 transition-all duration-300',
      bannerVisible ? 'top-[90px]' : 'top-0',
      isScrolled
        ? 'bg-white/95 backdrop-blur-lg shadow-md border-b border-slate-100 py-3' 
        : 'bg-white/80 backdrop-blur-sm py-4'
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
      <!-- Logo + 战略徽章 -->
      <div class="flex items-center gap-3">
        <router-link to="/" class="flex items-center space-x-3 group">
          <img src="/images/logo/logo.png" alt="投标无忧" class="w-14 h-14 rounded-xl shadow-lg shadow-brandBlue/20 group-hover:shadow-brandBlue/30 transition-shadow object-contain" />
          <span class="text-2xl font-black tracking-wider text-slate-900">
            投标无忧
          </span>
        </router-link>
        <!-- 战略合作伙伴徽章 -->
        <div class="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-600 shadow-sm shadow-red-500/30">
          <svg class="w-3.5 h-3.5 text-white flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
          </svg>
          <span class="text-[10px] font-black text-white whitespace-nowrap leading-tight">北京大学软件工程<br/>国家工程研究中心</span>
        </div>
      </div>

      <!-- Desktop Navigation -->
      <div class="hidden lg:flex items-center space-x-1">
        <router-link 
          v-for="item in navItems" 
          :key="item.path"
          :to="item.path" 
          class="relative px-4 py-2 text-[15px] font-bold tracking-tight text-slate-600 hover:text-brandBlue transition-colors group"
          :class="{ '!text-brandBlue': isActive(item.path) }"
        >
          {{ item.label }}
          <span 
            class="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-brandBlue to-brandPurple rounded-full transition-all duration-300"
            :class="isActive(item.path) ? 'w-6' : 'w-0 group-hover:w-4'"
          ></span>
        </router-link>
      </div>

      <!-- Actions -->
      <div class="flex items-center space-x-3">
        <template v-if="!user">
          <button 
            @click="openLogin"
            class="hidden sm:block text-[15px] font-bold text-slate-600 hover:text-brandBlue transition-colors px-4 py-2"
          >
            登录
          </button>
          <Button variant="gold" size="sm" @click="handleFreeTrial">
            免费试用
          </Button>
        </template>
        
        <template v-else>
          <div class="hidden sm:flex items-center space-x-3">
             <router-link to="/platform" custom v-slot="{ navigate }">
                <Button variant="primary" size="sm" @click="navigate">
                  进入工作台
                </Button>
             </router-link>

             <div 
               class="px-2.5 py-1 rounded-lg text-xs font-bold text-white flex items-center transition-colors"
               :class="user?.level === 'enterprise' ? 'bg-gradient-to-r from-amber-500 to-orange-500' : (user?.level === 'personal' ? 'bg-gradient-to-r from-brandBlue to-brandPurple' : 'bg-slate-400')"
             >
               <span v-if="user?.level === 'enterprise'" class="mr-1">👑</span>
               {{ user?.levelLabel }}
             </div>

             <div class="relative group">
                <button class="flex items-center space-x-2 focus:outline-none">
                  <div class="w-9 h-9 rounded-full bg-gradient-to-br from-brandBlue to-brandPurple flex items-center justify-center text-white font-bold text-sm shadow-md">
                    {{ user?.name?.charAt(0) }}
                  </div>
                </button>
                <div class="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right border border-slate-100">
                  <div class="px-4 py-2.5 border-b border-slate-100">
                    <div class="text-sm font-bold text-slate-900">{{ user?.name }}</div>
                    <div class="text-xs text-slate-500">{{ user?.email }}</div>
                  </div>
                  <router-link to="/user/dashboard" class="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-brandBlue">
                    个人中心
                  </router-link>
                  <router-link to="/user/assets" class="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-brandBlue">
                    我的资产
                  </router-link>
                  <button @click="handleLogout" class="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50">
                    退出登录
                  </button>
                </div>
             </div>
          </div>
        </template>

        <!-- Mobile Hamburger -->
        <button 
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-700 transition-colors"
        >
          <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div 
      v-if="mobileMenuOpen"
      class="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl animate-slide-in-bottom"
    >
      <div class="max-w-7xl mx-auto px-4 py-4 space-y-1">
        <router-link 
          v-for="item in navItems" 
          :key="item.path"
          :to="item.path" 
          class="block px-4 py-3 text-base font-bold rounded-lg transition-colors"
          :class="isActive(item.path) ? 'text-brandBlue bg-brandBlue-50' : 'text-slate-700 hover:bg-slate-50'"
          @click="mobileMenuOpen = false"
        >
          {{ item.label }}
        </router-link>

        <div class="border-t border-slate-100 pt-3 mt-3">
          <template v-if="!user">
            <button 
              @click="openLogin(); mobileMenuOpen = false"
              class="block w-full text-left px-4 py-3 text-base font-bold text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              登录 / 注册
            </button>
            <button
              @click="handleFreeTrial(); mobileMenuOpen = false"
              class="block w-full mt-2 px-4 py-3 text-base font-bold text-white bg-gradient-to-r from-brandBlue to-brandPurple rounded-lg text-center"
            >
              免费试用
            </button>
          </template>
          <template v-else>
            <div class="flex items-center gap-3 px-4 py-3 mb-2 rounded-lg bg-slate-50">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-brandBlue to-brandPurple flex items-center justify-center text-white font-bold text-sm">
                {{ user?.name?.charAt(0) }}
              </div>
              <div class="flex-1 min-w-0">
                <div class="text-sm font-bold text-slate-900 truncate">{{ user?.name }}</div>
                <div class="text-xs text-slate-500 truncate">{{ user?.levelLabel }}</div>
              </div>
            </div>
            <router-link 
              to="/platform" 
              class="block w-full px-4 py-3 text-base font-bold text-white bg-gradient-to-r from-brandBlue to-brandPurple rounded-lg text-center"
              @click="mobileMenuOpen = false"
            >
              进入工作台
            </router-link>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import Button from '../ui/Button.vue';
import { useUser } from '../../composables/useUser';
import { getBannerClosedRef } from '../../composables/useTopBanner';

const { user, logout, openLogin } = useUser();
const router = useRouter();
const route = useRoute();
const isScrolled = ref(false);
const mobileMenuOpen = ref(false);
const bannerClosedRef = getBannerClosedRef();

const isInWorkspace = computed(() => route.path.startsWith('/platform'));
const bannerVisible = computed(() => !bannerClosedRef.value && !isInWorkspace.value);

const navItems = [
  { label: '首页', path: '/' },
  { label: '核心能力', path: '/solution' },
  { label: '案例库', path: '/cases' },
  { label: '价格方案', path: '/pricing' },
  { label: '招商合作', path: '/partner' },
  { label: '关于我们', path: '/about' },
];

const isActive = (path: string) => {
  if (path === '/') return route.path === '/';
  return route.path.startsWith(path);
};

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;
};

const handleLogout = () => {
  logout();
  router.push('/');
};

const handleFreeTrial = () => {
  if (!user.value) {
    openLogin();
    return;
  }
  router.push('/platform');
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  handleScroll();
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>
