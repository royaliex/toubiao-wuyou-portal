<template>
  <div class="space-y-6">
    <!-- 页头 -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-black text-slate-900">订单管理</h2>
        <p class="text-sm text-slate-500 mt-1">查看和管理所有订单记录</p>
      </div>
      <div class="flex items-center gap-3">
        <button
          @click="exportOrders"
          class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
        >
          <Download :size="20" />
          导出订单
        </button>
        <button
          @click="showStatsModal = true"
          class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2"
        >
          <BarChart3 :size="20" />
          统计分析
        </button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
      <div class="bg-white rounded-xl p-4 border border-slate-200">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-slate-100 rounded-lg">
            <ShoppingBag :size="20" class="text-slate-600" />
          </div>
          <div>
            <div class="text-sm text-slate-500">总订单数</div>
            <div class="text-2xl font-black text-slate-900">{{ orders.length }}</div>
          </div>
        </div>
      </div>
      <div class="bg-green-50 rounded-xl p-4 border border-green-200">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-green-100 rounded-lg">
            <CheckCircle :size="20" class="text-green-600" />
          </div>
          <div>
            <div class="text-sm text-green-600">已支付</div>
            <div class="text-2xl font-black text-green-600">{{ paidCount }}</div>
          </div>
        </div>
      </div>
      <div class="bg-orange-50 rounded-xl p-4 border border-orange-200">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-orange-100 rounded-lg">
            <Clock :size="20" class="text-orange-600" />
          </div>
          <div>
            <div class="text-sm text-orange-600">待支付</div>
            <div class="text-2xl font-black text-orange-600">{{ pendingCount }}</div>
          </div>
        </div>
      </div>
      <div class="bg-purple-50 rounded-xl p-4 border border-purple-200">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-purple-100 rounded-lg">
            <DollarSign :size="20" class="text-purple-600" />
          </div>
          <div>
            <div class="text-sm text-purple-600">总收入</div>
            <div class="text-xl font-black text-purple-600">¥{{ totalRevenue.toLocaleString() }}</div>
          </div>
        </div>
      </div>
      <div class="bg-blue-50 rounded-xl p-4 border border-blue-200">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-blue-100 rounded-lg">
            <TrendingUp :size="20" class="text-blue-600" />
          </div>
          <div>
            <div class="text-sm text-blue-600">今日订单</div>
            <div class="text-2xl font-black text-blue-600">{{ todayOrders }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <div class="bg-white rounded-xl p-4 border border-slate-200">
      <div class="flex items-center gap-3">
        <div class="relative flex-1 max-w-md">
          <Search :size="20" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="搜索订单号、用户..."
            class="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>
        <select 
          v-model="filterStatus" 
          class="px-4 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
        >
          <option value="all">全部状态</option>
          <option value="待支付">待支付</option>
          <option value="已支付">已支付</option>
        </select>
        
        <select 
          v-model="filterPlanType" 
          class="px-4 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
        >
          <option value="all">全部类型</option>
          <option value="standard">标准版</option>
          <option value="activity">活动版</option>
        </select>

        <select 
          v-model="filterPaymentMethod" 
          class="px-4 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
        >
          <option value="all">全部支付方式</option>
          <option value="wechat">微信支付</option>
          <option value="alipay">支付宝</option>
          <option value="transfer">银行转账</option>
        </select>
      </div>
    </div>

    <!-- 订单列表 -->
    <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-slate-50 border-b border-slate-200">
            <tr>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">订单信息</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">用户</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">套餐类型</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">支付方式</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">金额</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">状态</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">创建时间</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">操作</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr 
              v-for="order in paginatedOrders" 
              :key="order.id"
              class="hover:bg-slate-50 transition-colors"
            >
              <td class="px-6 py-4">
                <div class="font-mono text-sm text-slate-900 font-bold">{{ order.id }}</div>
                <div class="text-sm text-slate-600 mt-1">{{ order.title }}</div>
              </td>
              <td class="px-6 py-4">
                <div class="font-bold text-slate-900">{{ order.userName }}</div>
                <div class="text-sm text-slate-500">{{ order.userEmail }}</div>
              </td>
              <td class="px-6 py-4">
                <span 
                  class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold"
                  :class="{
                    'bg-purple-100 text-purple-700': getPackageTypeKey(order.planType) === 'standard',
                    'bg-orange-100 text-orange-700': getPackageTypeKey(order.planType) === 'activity'
                  }"
                >
                  {{ getPackageTypeLabel(order.planType) }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <component 
                    :is="getPaymentIcon(order.paymentMethod)" 
                    :size="16" 
                    class="text-slate-600"
                  />
                  <span class="text-sm text-slate-700">
                    {{ getPaymentMethodLabel(order.paymentMethod) }}
                  </span>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="text-lg font-black text-slate-900">¥{{ order.amount }}</div>
              </td>
              <td class="px-6 py-4">
                <span 
                  class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold"
                  :class="{
                    'bg-green-100 text-green-700': order.status === '已支付',
                    'bg-orange-100 text-orange-700': order.status === '待支付'
                  }"
                >
                  <CheckCircle v-if="order.status === '已支付'" :size="12" />
                  <Clock v-else :size="12" />
                  {{ order.status }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm text-slate-900">{{ formatDateTime(order.createdAt) }}</div>
                <div v-if="order.paidAt" class="text-xs text-green-600 mt-1">
                  支付于 {{ formatDateTime(order.paidAt) }}
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <button
                    @click="viewOrderDetail(order)"
                    class="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    title="查看详情"
                  >
                    <Eye :size="18" />
                  </button>
                  <button
                    v-if="order.status === '已支付'"
                    @click="refundOrder(order)"
                    class="p-1.5 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    title="退款"
                  >
                    <RefreshCcw :size="18" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 分页 -->
      <div class="border-t border-slate-200 px-6 py-4 flex items-center justify-between">
        <div class="text-sm text-slate-600">
          显示 {{ (currentPage - 1) * pageSize + 1 }} 到 {{ Math.min(currentPage * pageSize, filteredOrders.length) }} 条，共 {{ filteredOrders.length }} 条
        </div>
        <div class="flex items-center gap-2">
          <button
            @click="currentPage--"
            :disabled="currentPage === 1"
            class="px-3 py-1 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            上一页
          </button>
          <div class="flex items-center gap-1">
            <button
              v-for="page in visiblePages"
              :key="page"
              @click="currentPage = page"
              class="w-8 h-8 rounded-lg font-medium"
              :class="page === currentPage ? 'bg-blue-600 text-white' : 'hover:bg-slate-100 text-slate-700'"
            >
              {{ page }}
            </button>
          </div>
          <button
            @click="currentPage++"
            :disabled="currentPage === totalPages"
            class="px-3 py-1 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            下一页
          </button>
        </div>
      </div>
    </div>

    <!-- 订单详情模态框 -->
    <div v-if="showDetailModal && selectedOrder" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <h2 class="text-xl font-bold text-slate-900">订单详情</h2>
          <button @click="showDetailModal = false" class="text-slate-400 hover:text-slate-600">
            <X :size="24" />
          </button>
        </div>

        <div class="p-6 space-y-6">
          <!-- 订单状态卡片 -->
          <div class="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
            <div class="flex items-center justify-between mb-4">
              <div>
                <div class="text-sm opacity-90 mb-1">订单号</div>
                <div class="text-2xl font-black font-mono">{{ selectedOrder.id }}</div>
              </div>
              <div class="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <div class="text-xs opacity-90 mb-1">订单状态</div>
                <div class="text-lg font-bold">{{ selectedOrder.status }}</div>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <div class="text-sm opacity-90">订单金额</div>
                <div class="text-3xl font-black">¥{{ selectedOrder.amount }}</div>
              </div>
              <div>
                <div class="text-sm opacity-90">支付方式</div>
                <div class="text-lg font-bold">{{ getPaymentMethodLabel(selectedOrder.paymentMethod) }}</div>
              </div>
            </div>
          </div>

          <!-- 订单信息 -->
          <div class="space-y-4">
            <h3 class="font-bold text-slate-900 flex items-center gap-2">
              <FileText :size="20" class="text-blue-600" />
              订单信息
            </h3>
            <div class="bg-slate-50 rounded-xl p-4 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-sm text-slate-600">套餐名称</span>
                <span class="font-bold text-slate-900">{{ selectedOrder.title }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-slate-600">套餐类型</span>
                <span class="font-bold text-slate-900">{{ getPlanTypeLabel(selectedOrder.planType) }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-slate-600">创建时间</span>
                <span class="text-sm text-slate-900">{{ formatDateTime(selectedOrder.createdAt) }}</span>
              </div>
              <div v-if="selectedOrder.paidAt" class="flex items-center justify-between">
                <span class="text-sm text-slate-600">支付时间</span>
                <span class="text-sm text-green-600 font-bold">{{ formatDateTime(selectedOrder.paidAt) }}</span>
              </div>
            </div>
          </div>

          <!-- 用户信息 -->
          <div class="space-y-4">
            <h3 class="font-bold text-slate-900 flex items-center gap-2">
              <User :size="20" class="text-purple-600" />
              用户信息
            </h3>
            <div class="bg-slate-50 rounded-xl p-4 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-sm text-slate-600">用户姓名</span>
                <span class="font-bold text-slate-900">{{ selectedOrder.userName }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-slate-600">用户邮箱</span>
                <span class="text-sm text-slate-900">{{ selectedOrder.userEmail }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-slate-600">用户ID</span>
                <span class="text-sm font-mono text-slate-900">{{ selectedOrder.userId }}</span>
              </div>
            </div>
          </div>

          <!-- 时间线 -->
          <div class="space-y-4">
            <h3 class="font-bold text-slate-900 flex items-center gap-2">
              <Clock :size="20" class="text-green-600" />
              订单时间线
            </h3>
            <div class="relative pl-6 space-y-4">
              <div class="absolute left-2 top-2 bottom-2 w-0.5 bg-slate-200"></div>
              <div class="relative">
                <div class="absolute left-[-1.4rem] top-1 w-3 h-3 rounded-full bg-blue-600"></div>
                <div class="text-sm font-bold text-slate-900">订单创建</div>
                <div class="text-xs text-slate-500">{{ formatDateTime(selectedOrder.createdAt) }}</div>
              </div>
              <div v-if="selectedOrder.paidAt" class="relative">
                <div class="absolute left-[-1.4rem] top-1 w-3 h-3 rounded-full bg-green-600"></div>
                <div class="text-sm font-bold text-green-600">支付成功</div>
                <div class="text-xs text-slate-500">{{ formatDateTime(selectedOrder.paidAt) }}</div>
              </div>
              <div v-else class="relative opacity-50">
                <div class="absolute left-[-1.4rem] top-1 w-3 h-3 rounded-full bg-slate-300"></div>
                <div class="text-sm font-bold text-slate-500">等待支付</div>
              </div>
            </div>
          </div>

          <!-- 操作按钮 -->
          <div class="flex gap-3">
            <button
              v-if="selectedOrder.status === '已支付'"
              @click="refundOrder(selectedOrder)"
              class="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2"
            >
              <RefreshCcw :size="18" />
              申请退款
            </button>
            <button
              @click="downloadInvoice(selectedOrder)"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
            >
              <Download :size="18" />
              下载发票
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 统计分析模态框 -->
    <div v-if="showStatsModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <h2 class="text-xl font-bold text-slate-900">订单统计分析</h2>
          <button @click="showStatsModal = false" class="text-slate-400 hover:text-slate-600">
            <X :size="24" />
          </button>
        </div>

        <div class="p-6 space-y-6">
          <!-- 核心指标 -->
          <div class="grid grid-cols-3 gap-4">
            <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <div class="text-sm opacity-90 mb-2">订单转化率</div>
              <div class="text-3xl font-black">{{ conversionRate }}%</div>
              <div class="text-xs opacity-75 mt-1">已支付/总订单</div>
            </div>
            <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
              <div class="text-sm opacity-90 mb-2">平均订单金额</div>
              <div class="text-3xl font-black">¥{{ avgOrderAmount }}</div>
              <div class="text-xs opacity-75 mt-1">总收入/已支付订单</div>
            </div>
            <div class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
              <div class="text-sm opacity-90 mb-2">今日收入</div>
              <div class="text-3xl font-black">¥{{ todayRevenue.toLocaleString() }}</div>
              <div class="text-xs opacity-75 mt-1">今日已支付订单总额</div>
            </div>
          </div>

          <!-- 套餐类型分布 -->
          <div class="bg-slate-50 rounded-xl p-6">
            <h3 class="font-bold text-slate-900 mb-4">套餐类型分布</h3>
            <div class="space-y-3">
              <div v-for="type in planTypeStats" :key="type.type" class="flex items-center gap-4">
                <div class="w-32 text-sm text-slate-700 font-medium">{{ type.label }}</div>
                <div class="flex-1 h-8 bg-white rounded-lg overflow-hidden">
                  <div 
                    class="h-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-end pr-3 text-white text-sm font-bold"
                    :style="{ width: `${(type.count / orders.length * 100)}%` }"
                  >
                    {{ type.count }}
                  </div>
                </div>
                <div class="w-16 text-sm text-slate-600 text-right">{{ Math.round(type.count / orders.length * 100) }}%</div>
              </div>
            </div>
          </div>

          <!-- 支付方式分布 -->
          <div class="bg-slate-50 rounded-xl p-6">
            <h3 class="font-bold text-slate-900 mb-4">支付方式分布</h3>
            <div class="space-y-3">
              <div v-for="method in paymentMethodStats" :key="method.method" class="flex items-center gap-4">
                <div class="w-32 text-sm text-slate-700 font-medium flex items-center gap-2">
                  <component :is="getPaymentIcon(method.method)" :size="16" />
                  {{ method.label }}
                </div>
                <div class="flex-1 h-8 bg-white rounded-lg overflow-hidden">
                  <div 
                    class="h-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-end pr-3 text-white text-sm font-bold"
                    :style="{ width: `${(method.count / paidCount * 100)}%` }"
                  >
                    {{ method.count }}
                  </div>
                </div>
                <div class="w-24 text-sm text-slate-600 text-right">¥{{ method.amount.toLocaleString() }}</div>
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
  Eye, CheckCircle, Clock, Download, RefreshCcw, X, 
  Search, FileText, User, ShoppingBag, DollarSign, 
  TrendingUp, BarChart3, CreditCard, Smartphone, Building2
} from 'lucide-vue-next';
import { useOrder } from '../../composables/useOrder';

const { orderList: orders } = useOrder();

// 搜索和筛选
const searchQuery = ref('');
const filterStatus = ref<'all' | '待支付' | '已支付'>('all');
const filterPlanType = ref<'all' | 'standard' | 'activity'>('all');
const filterPaymentMethod = ref<'all' | 'wechat' | 'alipay' | 'transfer'>('all');

// 分页
const currentPage = ref(1);
const pageSize = ref(10);

// 模态框
const showDetailModal = ref(false);
const showStatsModal = ref(false);
const selectedOrder = ref<any>(null);

// Toast
const showToast = ref(false);
const toastMessage = ref('');

// 计算属性
const filteredOrders = computed(() => {
  let filtered = orders.value;
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(o => 
      o.id.toLowerCase().includes(query) ||
      o.userName.toLowerCase().includes(query) ||
      o.userEmail.toLowerCase().includes(query)
    );
  }
  
  if (filterStatus.value !== 'all') {
    filtered = filtered.filter(o => o.status === filterStatus.value);
  }
  
  if (filterPlanType.value !== 'all') {
    filtered = filtered.filter(o => getPackageTypeKey(o.planType) === filterPlanType.value);
  }
  
  if (filterPaymentMethod.value !== 'all') {
    filtered = filtered.filter(o => o.paymentMethod === filterPaymentMethod.value);
  }
  
  return filtered;
});

const totalPages = computed(() => 
  Math.ceil(filteredOrders.value.length / pageSize.value)
);

const paginatedOrders = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredOrders.value.slice(start, end);
});

const visiblePages = computed(() => {
  const pages = [];
  const start = Math.max(1, currentPage.value - 2);
  const end = Math.min(totalPages.value, currentPage.value + 2);
  
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  
  return pages;
});

const paidCount = computed(() => 
  orders.value.filter(o => o.status === '已支付').length
);

const pendingCount = computed(() => 
  orders.value.filter(o => o.status === '待支付').length
);

const totalRevenue = computed(() => 
  orders.value
    .filter(o => o.status === '已支付')
    .reduce((sum, o) => sum + parseFloat(o.amount || '0'), 0)
);

const todayOrders = computed(() => {
  const today = new Date().toDateString();
  return orders.value.filter(o => new Date(o.createdAt).toDateString() === today).length;
});

const todayRevenue = computed(() => {
  const today = new Date().toDateString();
  return orders.value
    .filter(o => o.status === '已支付' && new Date(o.createdAt).toDateString() === today)
    .reduce((sum, o) => sum + parseFloat(o.amount || '0'), 0);
});

const conversionRate = computed(() => {
  if (orders.value.length === 0) return 0;
  return Math.round((paidCount.value / orders.value.length) * 100);
});

const avgOrderAmount = computed(() => {
  if (paidCount.value === 0) return 0;
  return Math.round(totalRevenue.value / paidCount.value);
});

const planTypeStats = computed(() => {
  const stats: any[] = [];
  const types: Array<'standard' | 'activity'> = ['standard', 'activity'];
  
  types.forEach(type => {
    const count = orders.value.filter(o => getPackageTypeKey(o.planType) === type).length;
    if (count > 0) {
      stats.push({
        type,
        label: getPackageTypeLabel(type),
        count
      });
    }
  });
  
  return stats.sort((a, b) => b.count - a.count);
});

const paymentMethodStats = computed(() => {
  const stats: any[] = [];
  const methods = ['wechat', 'alipay', 'transfer'];
  
  methods.forEach(method => {
    const methodOrders = orders.value.filter(o => o.status === '已支付' && o.paymentMethod === method);
    const count = methodOrders.length;
    if (count > 0) {
      const amount = methodOrders.reduce((sum, o) => sum + parseFloat(o.amount || '0'), 0);
      stats.push({
        method,
        label: getPaymentMethodLabel(method),
        count,
        amount
      });
    }
  });
  
  return stats.sort((a, b) => b.amount - a.amount);
});

// 方法
// 将具体套餐（单次体验/企业会员/马年特惠等）归类到标准版/活动版两个大类，和套餐管理保持一致
const getPackageTypeKey = (planType: string): 'standard' | 'activity' => {
  // 这里根据业务约定：活动套餐（例如马年特惠）归为 activity，其余为 standard
  return planType === 'discount' ? 'activity' : 'standard';
};

const getPackageTypeLabel = (typeOrPlanType: string): string => {
  const key = (typeOrPlanType === 'standard' || typeOrPlanType === 'activity')
    ? typeOrPlanType
    : getPackageTypeKey(typeOrPlanType);
  const labels: Record<'standard' | 'activity', string> = {
    standard: '标准版',
    activity: '活动版'
  };
  return labels[key];
};

const getPaymentMethodLabel = (method: string): string => {
  const labels: Record<string, string> = {
    wechat: '微信支付',
    alipay: '支付宝',
    transfer: '银行转账'
  };
  return labels[method] || method;
};

const getPaymentIcon = (method: string) => {
  const icons: Record<string, any> = {
    wechat: Smartphone,
    alipay: CreditCard,
    transfer: Building2
  };
  return icons[method] || CreditCard;
};

const formatDateTime = (dateStr?: string): string => {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const viewOrderDetail = (order: any) => {
  selectedOrder.value = order;
  showDetailModal.value = true;
};

const refundOrder = (order: any) => {
  if (confirm(`确定要为订单 ${order.id} 申请退款吗？\n\n退款金额: ¥${order.amount}`)) {
    // 这里应该调用后端API处理退款
    order.status = '已退款';
    toast('退款申请已提交，处理中...');
    showDetailModal.value = false;
  }
};

const downloadInvoice = (order: any) => {
  toast('发票下载功能开发中...');
};

const exportOrders = () => {
  const csv = generateCSV(filteredOrders.value);
  downloadCSV(csv, '订单数据导出.csv');
  toast('订单数据已导出');
};

const generateCSV = (ordersList: any[]) => {
  const headers = ['订单号', '用户姓名', '用户邮箱', '套餐类型', '支付方式', '金额', '状态', '创建时间', '支付时间'];
  const rows = ordersList.map(o => [
    o.id,
    o.userName,
    o.userEmail,
    getPackageTypeLabel(o.planType),
    getPaymentMethodLabel(o.paymentMethod),
    o.amount,
    o.status,
    formatDateTime(o.createdAt),
    o.paidAt ? formatDateTime(o.paidAt) : '-'
  ]);
  
  return [headers, ...rows].map(row => row.join(',')).join('\n');
};

const downloadCSV = (csv: string, filename: string) => {
  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
};

const toast = (message: string) => {
  toastMessage.value = message;
  showToast.value = true;
  setTimeout(() => {
    showToast.value = false;
  }, 3000);
};
</script>
