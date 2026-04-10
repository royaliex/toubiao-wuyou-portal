<template>
  <div class="space-y-6">
    <!-- 标题和操作 -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-black text-slate-900">数据总览</h2>
        <p class="text-sm text-slate-500 mt-1">
          实时业务数据监控 · 最后更新: {{ lastUpdateTime }}
        </p>
      </div>
      <div class="flex items-center gap-3">
        <button 
          @click="showCompareModal = true"
          class="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-all flex items-center gap-2"
        >
          <BarChart3 :size="16" />
          数据对比
        </button>
        <button 
          @click="refreshStats"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all flex items-center gap-2"
          :class="{ 'animate-spin': isRefreshing }"
        >
          <RefreshCw :size="16" />
          刷新数据
        </button>
      </div>
    </div>

    <!-- 核心指标卡片（增强版） -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <!-- 今日咨询 -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-all cursor-pointer group">
        <div class="flex items-center justify-between mb-4">
          <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
            <MessageSquare class="w-6 h-6 text-white" />
          </div>
          <div class="flex flex-col items-end">
            <span class="text-xs font-bold text-slate-400">今日新增</span>
            <span class="text-xs text-green-600 font-bold mt-1">+{{ Math.round((stats.todayConsults / Math.max(stats.yesterdayConsults, 1) - 1) * 100) }}%</span>
          </div>
        </div>
        <div class="text-3xl font-black text-slate-900 mb-1">{{ stats.todayConsults }}</div>
        <div class="text-sm text-slate-500">咨询表单</div>
        <div class="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span class="text-xs text-orange-600 font-bold">{{ stats.pendingConsults }} 待处理</span>
          <span v-if="stats.overdueConsults > 0" class="text-xs text-red-600 font-bold">{{ stats.overdueConsults }} 超时</span>
        </div>
      </div>

      <!-- 今日订单 -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-all cursor-pointer group">
        <div class="flex items-center justify-between mb-4">
          <div class="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30">
            <ShoppingCart class="w-6 h-6 text-white" />
          </div>
          <div class="flex flex-col items-end">
            <span class="text-xs font-bold text-slate-400">今日新增</span>
            <span class="text-xs text-green-600 font-bold mt-1">+{{ Math.round((stats.todayOrders / Math.max(stats.yesterdayOrders || 1, 1) - 1) * 100) }}%</span>
          </div>
        </div>
        <div class="text-3xl font-black text-slate-900 mb-1">{{ stats.todayOrders }}</div>
        <div class="text-sm text-slate-500">订单数量</div>
        <div class="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span class="text-xs text-green-600 font-bold">{{ stats.paidOrders }} 已支付</span>
          <span class="text-xs text-orange-600 font-bold">{{ stats.pendingOrders }} 待支付</span>
        </div>
      </div>

      <!-- 今日收入 -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-all cursor-pointer group">
        <div class="flex items-center justify-between mb-4">
          <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
            <DollarSign class="w-6 h-6 text-white" />
          </div>
          <div class="flex flex-col items-end">
            <span class="text-xs font-bold text-slate-400">今日收入</span>
            <span class="text-xs text-green-600 font-bold mt-1">+{{ Math.round((stats.todayRevenue / Math.max(stats.yesterdayRevenue || 1, 1) - 1) * 100) }}%</span>
          </div>
        </div>
        <div class="text-3xl font-black text-slate-900 mb-1">¥{{ formatNumber(stats.todayRevenue) }}</div>
        <div class="text-sm text-slate-500">营收金额</div>
        <div class="mt-4 pt-4 border-t border-slate-100">
          <span class="text-xs text-slate-600 font-bold">总计: ¥{{ formatNumber(stats.totalRevenue) }}</span>
        </div>
      </div>

      <!-- 今日用户 -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-all cursor-pointer group">
        <div class="flex items-center justify-between mb-4">
          <div class="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <Users class="w-6 h-6 text-white" />
          </div>
          <div class="flex flex-col items-end">
            <span class="text-xs font-bold text-slate-400">今日新增</span>
            <span class="text-xs text-green-600 font-bold mt-1">+{{ stats.todayUsers }}</span>
          </div>
        </div>
        <div class="text-3xl font-black text-slate-900 mb-1">{{ stats.todayUsers }}</div>
        <div class="text-sm text-slate-500">注册用户</div>
        <div class="mt-4 pt-4 border-t border-slate-100">
          <span class="text-xs text-slate-600 font-bold">总用户: {{ stats.totalUsers }}</span>
        </div>
      </div>
    </div>

    <!-- 趋势图表（增强版） -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- 咨询趋势 -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-black text-slate-900 flex items-center gap-2">
            <TrendingUp :size="20" class="text-blue-600" />
            咨询趋势 (最近7天)
          </h3>
          <select 
            v-model="chartPeriod"
            class="text-xs px-2 py-1 border border-slate-300 rounded-lg"
          >
            <option value="7">最近7天</option>
            <option value="14">最近14天</option>
            <option value="30">最近30天</option>
          </select>
        </div>
        <div v-if="stats.consultTrend.length === 0" class="text-center text-slate-400 py-8">
          暂无数据
        </div>
        <div v-else class="h-64 flex items-end justify-between gap-2 bg-gradient-to-b from-blue-50 to-transparent rounded-lg p-4">
          <div 
            v-for="(item, index) in stats.consultTrend" 
            :key="index"
            class="flex-1 flex flex-col items-center gap-2"
          >
            <div class="text-xs font-bold text-blue-600 mb-1">{{ item.count }}</div>
            <div 
              class="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg hover:from-blue-700 hover:to-blue-500 transition-all relative group cursor-pointer shadow-lg" 
              :style="{ 
                height: `${Math.max((item.count / maxConsultCount) * 180, 20)}px`,
                minHeight: '20px'
              }"
            >
              <div class="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 shadow-xl">
                {{ item.count }} 次咨询
              </div>
            </div>
            <div class="text-xs text-slate-500 font-bold mt-2">{{ formatDate(item.date) }}</div>
          </div>
        </div>
      </div>

      <!-- 收入趋势 -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-black text-slate-900 flex items-center gap-2">
            <DollarSign :size="20" class="text-green-600" />
            收入趋势 (最近7天)
          </h3>
          <div class="text-xs text-slate-500">
            平均: ¥{{ formatNumber(avgDailyRevenue) }}
          </div>
        </div>
        <div v-if="stats.revenueTrend.length === 0" class="text-center text-slate-400 py-8">
          暂无数据
        </div>
        <div v-else class="h-64 flex items-end justify-between gap-2 bg-gradient-to-b from-green-50 to-transparent rounded-lg p-4">
          <div 
            v-for="(item, index) in stats.revenueTrend" 
            :key="index"
            class="flex-1 flex flex-col items-center gap-2"
          >
            <div class="text-xs font-bold text-green-600 mb-1">¥{{ formatNumber(item.amount) }}</div>
            <div 
              class="w-full bg-gradient-to-t from-green-600 to-green-400 rounded-t-lg hover:from-green-700 hover:to-green-500 transition-all relative group cursor-pointer shadow-lg" 
              :style="{ 
                height: `${Math.max((item.amount / maxRevenue) * 180, 20)}px`,
                minHeight: '20px'
              }"
            >
              <div class="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 shadow-xl">
                ¥{{ formatNumber(item.amount) }}
              </div>
            </div>
            <div class="text-xs text-slate-500 font-bold mt-2">{{ formatDate(item.date) }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 最近活动 -->
    <div class="bg-white rounded-2xl p-6 border border-slate-200">
      <h3 class="text-lg font-black text-slate-900 mb-4 flex items-center gap-2">
        <Activity :size="20" class="text-purple-600" />
        最近活动
      </h3>
      <div class="space-y-3">
        <div v-for="activity in recentActivities" :key="activity.id" class="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-all">
          <div 
            class="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
            :class="activity.color"
          >
            <component :is="activity.icon" :size="18" class="text-white" />
          </div>
          <div class="flex-1">
            <div class="font-bold text-slate-900 mb-1">{{ activity.title }}</div>
            <div class="text-sm text-slate-600">{{ activity.description }}</div>
            <div class="text-xs text-slate-400 mt-1">{{ activity.time }}</div>
          </div>
          <router-link 
            :to="activity.link"
            class="text-blue-600 hover:text-blue-700 text-sm font-bold flex items-center gap-1"
          >
            查看
            <ArrowRight :size="14" />
          </router-link>
        </div>
      </div>
    </div>

    <!-- 快速操作（增强版） -->
    <div>
      <h3 class="text-lg font-black text-slate-900 mb-4">快速操作</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <router-link 
          to="/admin/consults"
          class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white hover:shadow-xl transition-all group"
        >
          <div class="flex items-center justify-between mb-3">
            <MessageSquare :size="24" />
            <ArrowRight :size="20" class="group-hover:translate-x-1 transition-transform" />
          </div>
          <h4 class="font-black mb-1">处理咨询</h4>
          <p class="text-blue-100 text-xs">{{ stats.pendingConsults }} 条待处理</p>
        </router-link>

        <router-link 
          to="/admin/orders"
          class="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white hover:shadow-xl transition-all group"
        >
          <div class="flex items-center justify-between mb-3">
            <ShoppingCart :size="24" />
            <ArrowRight :size="20" class="group-hover:translate-x-1 transition-transform" />
          </div>
          <h4 class="font-black mb-1">订单管理</h4>
          <p class="text-green-100 text-xs">{{ stats.totalOrders }} 条订单</p>
        </router-link>

        <router-link 
          to="/admin/users"
          class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white hover:shadow-xl transition-all group"
        >
          <div class="flex items-center justify-between mb-3">
            <Users :size="24" />
            <ArrowRight :size="20" class="group-hover:translate-x-1 transition-transform" />
          </div>
          <h4 class="font-black mb-1">用户管理</h4>
          <p class="text-purple-100 text-xs">{{ stats.totalUsers }} 位用户</p>
        </router-link>

        <router-link 
          to="/admin/projects"
          class="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-4 text-white hover:shadow-xl transition-all group"
        >
          <div class="flex items-center justify-between mb-3">
            <FolderKanban :size="24" />
            <ArrowRight :size="20" class="group-hover:translate-x-1 transition-transform" />
          </div>
          <h4 class="font-black mb-1">项目管理</h4>
          <p class="text-orange-100 text-xs">查看项目</p>
        </router-link>

        <router-link 
          to="/admin/packages"
          class="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-4 text-white hover:shadow-xl transition-all group"
        >
          <div class="flex items-center justify-between mb-3">
            <Package :size="24" />
            <ArrowRight :size="20" class="group-hover:translate-x-1 transition-transform" />
          </div>
          <h4 class="font-black mb-1">套餐管理</h4>
          <p class="text-pink-100 text-xs">管理套餐</p>
        </router-link>
      </div>
    </div>

    <!-- 数据对比模态框 -->
    <div v-if="showCompareModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <h2 class="text-xl font-bold text-slate-900">数据对比分析</h2>
          <button @click="showCompareModal = false" class="text-slate-400 hover:text-slate-600">
            <X :size="24" />
          </button>
        </div>

        <div class="p-6 space-y-6">
          <!-- 同比对比 -->
          <div>
            <h3 class="font-bold text-slate-900 mb-4">今日 vs 昨日</h3>
            <div class="grid grid-cols-2 gap-4">
              <div class="bg-slate-50 rounded-xl p-4">
                <div class="text-sm text-slate-600 mb-2">咨询数量</div>
                <div class="flex items-end gap-2">
                  <div class="text-2xl font-black text-slate-900">{{ stats.todayConsults }}</div>
                  <div class="text-xs text-slate-500 mb-1">vs {{ stats.yesterdayConsults }}</div>
                  <div 
                    class="text-xs font-bold mb-1"
                    :class="stats.todayConsults > stats.yesterdayConsults ? 'text-green-600' : 'text-red-600'"
                  >
                    {{ stats.todayConsults > stats.yesterdayConsults ? '↑' : '↓' }}
                    {{ Math.abs(Math.round((stats.todayConsults / Math.max(stats.yesterdayConsults, 1) - 1) * 100)) }}%
                  </div>
                </div>
              </div>

              <div class="bg-slate-50 rounded-xl p-4">
                <div class="text-sm text-slate-600 mb-2">订单数量</div>
                <div class="flex items-end gap-2">
                  <div class="text-2xl font-black text-slate-900">{{ stats.todayOrders }}</div>
                  <div class="text-xs text-slate-500 mb-1">vs {{ stats.yesterdayOrders || 0 }}</div>
                  <div 
                    class="text-xs font-bold mb-1"
                    :class="stats.todayOrders > (stats.yesterdayOrders || 0) ? 'text-green-600' : 'text-red-600'"
                  >
                    {{ stats.todayOrders > (stats.yesterdayOrders || 0) ? '↑' : '↓' }}
                    {{ Math.abs(Math.round((stats.todayOrders / Math.max(stats.yesterdayOrders || 1, 1) - 1) * 100)) }}%
                  </div>
                </div>
              </div>

              <div class="bg-slate-50 rounded-xl p-4">
                <div class="text-sm text-slate-600 mb-2">今日收入</div>
                <div class="flex items-end gap-2">
                  <div class="text-2xl font-black text-slate-900">¥{{ formatNumber(stats.todayRevenue) }}</div>
                  <div class="text-xs text-slate-500 mb-1">vs ¥{{ formatNumber(stats.yesterdayRevenue || 0) }}</div>
                  <div 
                    class="text-xs font-bold mb-1"
                    :class="stats.todayRevenue > (stats.yesterdayRevenue || 0) ? 'text-green-600' : 'text-red-600'"
                  >
                    {{ stats.todayRevenue > (stats.yesterdayRevenue || 0) ? '↑' : '↓' }}
                    {{ Math.abs(Math.round((stats.todayRevenue / Math.max(stats.yesterdayRevenue || 1, 1) - 1) * 100)) }}%
                  </div>
                </div>
              </div>

              <div class="bg-slate-50 rounded-xl p-4">
                <div class="text-sm text-slate-600 mb-2">新增用户</div>
                <div class="flex items-end gap-2">
                  <div class="text-2xl font-black text-slate-900">{{ stats.todayUsers }}</div>
                  <div class="text-xs text-slate-500 mb-1">今日新增</div>
                </div>
              </div>
            </div>
          </div>

          <!-- 7日趋势对比 -->
          <div>
            <h3 class="font-bold text-slate-900 mb-4">7日数据趋势</h3>
            <div class="bg-slate-50 rounded-xl p-4">
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-sm text-slate-600">平均日咨询量</span>
                  <span class="font-bold text-slate-900">{{ Math.round(stats.consultTrend.reduce((sum, t) => sum + t.count, 0) / stats.consultTrend.length) }} 次</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-slate-600">平均日收入</span>
                  <span class="font-bold text-slate-900">¥{{ formatNumber(avgDailyRevenue) }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-slate-600">总收入</span>
                  <span class="font-bold text-slate-900">¥{{ formatNumber(stats.totalRevenue) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast 通知 -->
    <div
      v-if="showToast"
      class="fixed bottom-4 right-4 bg-slate-900 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2"
    >
      <CheckCircle :size="20" class="text-green-400" />
      {{ toastMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { 
  MessageSquare, ShoppingCart, TrendingUp, Users, RefreshCw, 
  DollarSign, ArrowRight, BarChart3, X, Activity, 
  CheckCircle, FolderKanban, Package, UserPlus, FileText
} from 'lucide-vue-next';
import { useAdminStats } from '../../composables/useAdminStats';
import { useConsultForm } from '../../composables/useConsultForm';

const { stats } = useAdminStats();
const { updateOverdueStatus } = useConsultForm();

// 状态
const isRefreshing = ref(false);
const showCompareModal = ref(false);
const showToast = ref(false);
const toastMessage = ref('');
const chartPeriod = ref('7');
const lastUpdateTime = ref(new Date().toLocaleTimeString('zh-CN'));

// 计算属性
const maxConsultCount = computed(() => {
  return Math.max(...stats.value.consultTrend.map(t => t.count), 1);
});

const maxRevenue = computed(() => {
  return Math.max(...stats.value.revenueTrend.map(t => t.amount), 1);
});

const avgDailyRevenue = computed(() => {
  if (stats.value.revenueTrend.length === 0) return 0;
  const total = stats.value.revenueTrend.reduce((sum, t) => sum + t.amount, 0);
  return Math.round(total / stats.value.revenueTrend.length);
});

// 最近活动
const recentActivities = computed(() => [
  {
    id: 1,
    icon: MessageSquare,
    color: 'bg-blue-500',
    title: '新咨询表单',
    description: `${stats.value.pendingConsults} 条新的咨询表单待处理`,
    time: '刚刚',
    link: '/admin/consults'
  },
  {
    id: 2,
    icon: ShoppingCart,
    color: 'bg-green-500',
    title: '新订单',
    description: `${stats.value.pendingOrders} 个订单待支付`,
    time: '5 分钟前',
    link: '/admin/orders'
  },
  {
    id: 3,
    icon: UserPlus,
    color: 'bg-purple-500',
    title: '新用户注册',
    description: `今日新增 ${stats.value.todayUsers} 位用户`,
    time: '10 分钟前',
    link: '/admin/users'
  },
  {
    id: 4,
    icon: FileText,
    color: 'bg-orange-500',
    title: '项目分析',
    description: '有新的项目需要审核',
    time: '20 分钟前',
    link: '/admin/projects'
  }
]);

// 方法
const formatNumber = (num: number): string => {
  return num.toLocaleString('zh-CN', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
};

const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return `${date.getMonth() + 1}/${date.getDate()}`;
};

const refreshStats = async () => {
  isRefreshing.value = true;
  updateOverdueStatus();
  lastUpdateTime.value = new Date().toLocaleTimeString('zh-CN');
  
  setTimeout(() => {
    isRefreshing.value = false;
    toast('数据已刷新');
  }, 1000);
};

const toast = (message: string) => {
  toastMessage.value = message;
  showToast.value = true;
  setTimeout(() => {
    showToast.value = false;
  }, 3000);
};
</script>

<style scoped>
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
</style>
