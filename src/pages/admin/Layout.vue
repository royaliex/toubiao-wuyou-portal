<template>
  <div class="min-h-screen bg-slate-50">
    <!-- 顶部导航栏 -->
    <header class="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div class="flex items-center justify-between h-16 px-6">
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <Shield class="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 class="text-lg font-black text-slate-900">投标无忧</h1>
              <p class="text-xs text-slate-500">管理后台</p>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <!-- 通知 -->
          <router-link 
            to="/admin/notifications"
            class="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all"
          >
            <Bell :size="20" />
            <span 
              v-if="unreadCount > 0" 
              class="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center px-1"
            >
              {{ unreadCount > 99 ? '99+' : unreadCount }}
            </span>
          </router-link>

          <!-- 管理员信息 -->
          <div class="flex items-center gap-3 pl-4 border-l border-slate-200">
            <div class="text-right">
              <div class="text-sm font-bold text-slate-900">{{ currentAdmin?.name }}</div>
              <div class="text-xs text-slate-500">{{ currentAdmin?.roleLabel }}</div>
            </div>
            <button 
              @click="handleLogout"
              class="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              title="退出登录"
            >
              <LogOut :size="20" />
            </button>
          </div>
        </div>
      </div>
    </header>

    <div class="flex">
      <!-- 侧边栏 -->
      <aside class="w-64 bg-white border-r border-slate-200 min-h-[calc(100vh-64px)] sticky top-16">
        <nav class="p-4 space-y-1">
          <router-link
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            class="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all group"
            active-class="bg-blue-50 text-blue-600 font-bold"
          >
            <component :is="item.icon" :size="20" />
            <span>{{ item.label }}</span>
            <span 
              v-if="item.badge && item.badge > 0" 
              class="ml-auto px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full"
            >
              {{ item.badge }}
            </span>
          </router-link>
        </nav>
      </aside>

      <!-- 主内容区 -->
      <main class="flex-1 p-6">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { Shield, LayoutDashboard, MessageSquare, Users, ShoppingCart, FolderKanban, Package, Settings, Bell, LogOut } from 'lucide-vue-next';
import { useAdmin } from '../../composables/useAdmin';
import { useConsultForm } from '../../composables/useConsultForm';
import { useNotification } from '../../composables/useNotification';

const router = useRouter();
const { currentAdmin, logout } = useAdmin();
const { pendingForms } = useConsultForm();
const { unreadCount } = useNotification();

const menuItems = computed(() => [
  {
    path: '/admin/dashboard',
    label: '数据总览',
    icon: LayoutDashboard,
    badge: 0
  },
  {
    path: '/admin/consults',
    label: '咨询表单',
    icon: MessageSquare,
    badge: pendingForms.value.length
  },
  {
    path: '/admin/users',
    label: '用户管理',
    icon: Users,
    badge: 0
  },
  {
    path: '/admin/orders',
    label: '订单管理',
    icon: ShoppingCart,
    badge: 0
  },
  {
    path: '/admin/projects',
    label: '项目管理',
    icon: FolderKanban,
    badge: 0
  },
  {
    path: '/admin/packages',
    label: '套餐管理',
    icon: Package,
    badge: 0
  },
  {
    path: '/admin/settings',
    label: '系统设置',
    icon: Settings,
    badge: 0
  }
]);

const handleLogout = () => {
  if (confirm('确定要退出登录吗？')) {
    logout();
    router.push('/admin/login');
  }
};
</script>
