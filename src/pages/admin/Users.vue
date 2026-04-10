<template>
  <div class="space-y-6">
    <!-- 页头 -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-black text-slate-900">用户管理</h2>
        <p class="text-sm text-slate-500 mt-1">查看和管理所有注册用户</p>
      </div>
      <div class="flex items-center gap-3">
        <button
          v-if="selectedUsers.length > 0"
          @click="showBatchActions = !showBatchActions"
          class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2"
        >
          <CheckSquare :size="20" />
          批量操作 ({{ selectedUsers.length }})
        </button>
        <button
          @click="exportUsers"
          class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
        >
          <Download :size="20" />
          导出数据
        </button>
      </div>
    </div>

    <!-- 统计卡片（会员等级仅：个人会员、企业会员） -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div class="bg-white rounded-xl p-4 border border-slate-200">
        <div class="text-sm text-slate-500 mb-1">总用户数</div>
        <div class="text-2xl font-black text-slate-900">{{ mockUsers.length }}</div>
      </div>
      <div class="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
        <div class="text-sm text-yellow-600 mb-1">企业会员</div>
        <div class="text-2xl font-black text-yellow-600">{{ enterpriseCount }}</div>
      </div>
      <div class="bg-purple-50 rounded-xl p-4 border border-purple-200">
        <div class="text-sm text-purple-600 mb-1">个人会员</div>
        <div class="text-2xl font-black text-purple-600">{{ personalCount }}</div>
      </div>
      <div class="bg-blue-50 rounded-xl p-4 border border-blue-200">
        <div class="text-sm text-blue-600 mb-1">总消费额</div>
        <div class="text-2xl font-black text-blue-600">¥{{ totalSpent.toLocaleString() }}</div>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <div class="bg-white rounded-xl p-4 border border-slate-200">
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center gap-3 flex-1">
          <div class="relative flex-1 max-w-md">
            <Search :size="20" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="搜索用户姓名、邮箱、企业..."
              class="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
            />
          </div>
          <select 
            v-model="filterLevel" 
            class="px-4 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          >
            <option value="all">全部等级</option>
            <option value="personal">个人会员</option>
            <option value="enterprise">企业会员</option>
          </select>
          <select 
            v-model="filterVerified" 
            class="px-4 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
          >
            <option value="all">全部状态</option>
            <option value="verified">已认证</option>
            <option value="unverified">未认证</option>
          </select>
        </div>
        <button
          @click="showAdvancedFilter = !showAdvancedFilter"
          class="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 flex items-center gap-2"
        >
          <SlidersHorizontal :size="20" />
          高级筛选
        </button>
      </div>

      <!-- 高级筛选面板 -->
      <div v-if="showAdvancedFilter" class="border-t border-slate-200 pt-4 space-y-4">
        <div class="grid grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">注册时间范围</label>
            <div class="flex items-center gap-2">
              <input
                v-model="advancedFilter.dateFrom"
                type="date"
                class="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <span class="text-slate-500">至</span>
              <input
                v-model="advancedFilter.dateTo"
                type="date"
                class="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">消费金额范围</label>
            <div class="flex items-center gap-2">
              <input
                v-model.number="advancedFilter.spentMin"
                type="number"
                placeholder="最小"
                class="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <span class="text-slate-500">-</span>
              <input
                v-model.number="advancedFilter.spentMax"
                type="number"
                placeholder="最大"
                class="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">项目数量范围</label>
            <div class="flex items-center gap-2">
              <input
                v-model.number="advancedFilter.projectMin"
                type="number"
                placeholder="最小"
                class="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <span class="text-slate-500">-</span>
              <input
                v-model.number="advancedFilter.projectMax"
                type="number"
                placeholder="最大"
                class="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
            </div>
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button
            @click="resetAdvancedFilter"
            class="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50"
          >
            重置
          </button>
          <button
            @click="applyAdvancedFilter"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            应用筛选
          </button>
        </div>
      </div>
    </div>

    <!-- 批量操作面板 -->
    <div v-if="showBatchActions && selectedUsers.length > 0" class="bg-purple-50 rounded-xl p-4 border border-purple-200">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2 text-purple-900">
          <CheckSquare :size="20" />
          <span class="font-bold">已选择 {{ selectedUsers.length }} 个用户</span>
        </div>
        <div class="flex items-center gap-2">
          <button
            @click="batchDelete"
            class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
          >
            <Trash2 :size="18" />
            批量删除
          </button>
          <button
            @click="batchExport"
            class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
          >
            <Download :size="18" />
            导出选中
          </button>
          <button
            @click="clearSelection"
            class="px-4 py-2 border border-purple-300 rounded-lg hover:bg-white"
          >
            取消选择
          </button>
        </div>
      </div>
    </div>

    <!-- 用户列表 -->
    <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-slate-50 border-b border-slate-200">
            <tr>
              <th class="px-6 py-4">
                <input
                  type="checkbox"
                  :checked="allSelected"
                  @change="toggleSelectAll"
                  class="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
                />
              </th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">用户信息</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">会员等级</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">企业信息</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">额度使用</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">消费金额</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">注册时间</th>
              <th class="text-left px-6 py-4 text-sm font-black text-slate-700">操作</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr 
              v-for="user in paginatedUsers" 
              :key="user.id"
              class="hover:bg-slate-50 transition-colors"
              :class="{ 'bg-blue-50': isSelected(user.id) }"
            >
              <td class="px-6 py-4">
                <input
                  type="checkbox"
                  :checked="isSelected(user.id)"
                  @change="toggleSelect(user.id)"
                  class="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
                />
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                    {{ user.name.charAt(0) }}
                  </div>
                  <div>
                    <div class="font-bold text-slate-900">{{ user.name }}</div>
                    <div class="text-sm text-slate-500">{{ user.email }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <span 
                  class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold"
                  :class="{
                    'bg-yellow-100 text-yellow-700': user.level === 'enterprise',
                    'bg-purple-100 text-purple-700': user.level === 'personal',
                    'bg-slate-100 text-slate-700': user.level === 'free'
                  }"
                >
                  <Crown v-if="user.level === 'enterprise'" :size="12" />
                  {{ user.levelLabel }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div v-if="user.company" class="space-y-1">
                  <div class="text-sm text-slate-900">{{ user.company }}</div>
                  <div v-if="user.companyVerified" class="flex items-center gap-1 text-xs text-green-600">
                    <CheckCircle2 :size="12" />
                    已认证
                  </div>
                  <div v-else class="flex items-center gap-1 text-xs text-slate-400">
                    未认证
                  </div>
                </div>
                <div v-else class="text-sm text-slate-400">未填写</div>
              </td>
              <td class="px-6 py-4">
                <div class="space-y-1">
                  <div class="text-sm font-bold text-slate-900">{{ user.usedQuota }} / {{ user.quota }}</div>
                  <div class="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      class="h-full bg-blue-500 rounded-full transition-all"
                      :style="{ width: `${(user.usedQuota / Math.max(user.quota, 1)) * 100}%` }"
                    ></div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm font-bold text-green-600">¥{{ user.totalSpent.toLocaleString() }}</div>
                <div class="text-xs text-slate-500">{{ user.orderCount }} 笔订单</div>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm text-slate-900">{{ formatDate(user.registeredAt) }}</div>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <button
                    @click="viewUserDetail(user)"
                    class="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    title="查看详情"
                  >
                    <Eye :size="18" />
                  </button>
                  <button
                    @click="editUser(user)"
                    class="p-1.5 text-slate-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all"
                    title="编辑"
                  >
                    <Edit :size="18" />
                  </button>
                  <button
                    @click="deleteUser(user.id)"
                    class="p-1.5 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    title="删除"
                  >
                    <Trash2 :size="18" />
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
          显示 {{ (currentPage - 1) * pageSize + 1 }} 到 {{ Math.min(currentPage * pageSize, filteredUsers.length) }} 条，共 {{ filteredUsers.length }} 条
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

    <!-- 用户详情模态框 -->
    <div v-if="showDetailModal && selectedUserDetail" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <h2 class="text-xl font-bold text-slate-900">用户详情</h2>
          <button @click="showDetailModal = false" class="text-slate-400 hover:text-slate-600">
            <X :size="24" />
          </button>
        </div>

        <div class="p-6 space-y-6">
          <!-- 基本信息 -->
          <div class="flex items-start gap-6">
            <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-3xl font-bold">
              {{ selectedUserDetail.name.charAt(0) }}
            </div>
            <div class="flex-1">
              <div class="flex items-center gap-3 mb-2">
                <h3 class="text-2xl font-bold text-slate-900">{{ selectedUserDetail.name }}</h3>
                <span 
                  class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold"
                  :class="{
                    'bg-yellow-100 text-yellow-700': selectedUserDetail.level === 'enterprise',
                    'bg-purple-100 text-purple-700': selectedUserDetail.level === 'personal',
                    'bg-slate-100 text-slate-700': selectedUserDetail.level === 'free'
                  }"
                >
                  <Crown v-if="selectedUserDetail.level === 'enterprise'" :size="12" />
                  {{ selectedUserDetail.levelLabel }}
                </span>
              </div>
              <div class="space-y-1 text-sm text-slate-600">
                <div class="flex items-center gap-2">
                  <Mail :size="16" />
                  {{ selectedUserDetail.email }}
                </div>
                <div v-if="selectedUserDetail.company" class="flex items-center gap-2">
                  <Building2 :size="16" />
                  {{ selectedUserDetail.company }}
                  <CheckCircle2 v-if="selectedUserDetail.companyVerified" :size="14" class="text-green-600" />
                </div>
                <div class="flex items-center gap-2">
                  <Calendar :size="16" />
                  注册于 {{ formatDate(selectedUserDetail.registeredAt) }}
                </div>
              </div>
            </div>
          </div>

          <!-- 统计卡片 -->
          <div class="grid grid-cols-4 gap-4">
            <div class="bg-blue-50 rounded-xl p-4 border border-blue-200">
              <div class="text-xs text-blue-600 mb-1">项目数量</div>
              <div class="text-2xl font-black text-blue-600">{{ selectedUserDetail.projectCount }}</div>
            </div>
            <div class="bg-green-50 rounded-xl p-4 border border-green-200">
              <div class="text-xs text-green-600 mb-1">订单数量</div>
              <div class="text-2xl font-black text-green-600">{{ selectedUserDetail.orderCount }}</div>
            </div>
            <div class="bg-purple-50 rounded-xl p-4 border border-purple-200">
              <div class="text-xs text-purple-600 mb-1">总消费</div>
              <div class="text-xl font-black text-purple-600">¥{{ selectedUserDetail.totalSpent.toLocaleString() }}</div>
            </div>
            <div class="bg-orange-50 rounded-xl p-4 border border-orange-200">
              <div class="text-xs text-orange-600 mb-1">账户余额</div>
              <div class="text-xl font-black text-orange-600">¥{{ selectedUserDetail.balance.toLocaleString() }}</div>
            </div>
          </div>

          <!-- 额度使用 -->
          <div class="bg-slate-50 rounded-xl p-4">
            <div class="flex items-center justify-between mb-3">
              <h4 class="font-bold text-slate-900">额度使用情况</h4>
              <span class="text-sm font-bold text-slate-900">
                {{ selectedUserDetail.usedQuota }} / {{ selectedUserDetail.quota }} 次
              </span>
            </div>
            <div class="h-4 bg-white rounded-full overflow-hidden">
              <div 
                class="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all"
                :style="{ width: `${(selectedUserDetail.usedQuota / Math.max(selectedUserDetail.quota, 1)) * 100}%` }"
              ></div>
            </div>
            <div class="mt-2 text-sm text-slate-600">
              剩余 {{ selectedUserDetail.quota - selectedUserDetail.usedQuota }} 次可用
            </div>
          </div>

          <!-- 操作按钮 -->
          <div class="flex gap-3">
            <button
              @click="grantQuota(selectedUserDetail)"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
            >
              <Plus :size="18" />
              赠送额度
            </button>
            <button
              @click="upgradeLevel(selectedUserDetail)"
              class="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2"
            >
              <Crown :size="18" />
              升级会员
            </button>
            <button
              @click="sendNotification(selectedUserDetail)"
              class="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
            >
              <Bell :size="18" />
              发送通知
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast 通知 -->
    <div
      v-if="showToast"
      class="fixed bottom-4 right-4 bg-slate-900 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2 animate-slide-up"
    >
      <CheckCircle2 :size="20" class="text-green-400" />
      {{ toastMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { 
  Eye, CheckCircle2, Edit, Trash2, Download, CheckSquare, 
  Search, SlidersHorizontal, X, Crown, Mail, Building2, 
  Calendar, Plus, Bell
} from 'lucide-vue-next';

// 模拟用户数据
const mockUsers = ref([
  {
    id: '1',
    name: '王经理',
    email: 'wang@company.com',
    level: 'enterprise' as const,
    levelLabel: '企业会员',
    company: '北京中宏安科技发展有限公司',
    companyVerified: true,
    quota: 50,
    usedQuota: 15,
    registeredAt: '2025-12-15T10:30:00',
    balance: 5000,
    totalSpent: 25000,
    projectCount: 15,
    orderCount: 3
  },
  {
    id: '2',
    name: '张总监',
    email: 'zhang@example.com',
    level: 'personal' as const,
    levelLabel: '个人会员',
    company: '某建筑设计院',
    companyVerified: false,
    quota: 20,
    usedQuota: 8,
    registeredAt: '2026-01-10T14:20:00',
    balance: 1200,
    totalSpent: 4500,
    projectCount: 8,
    orderCount: 2
  },
  {
    id: '3',
    name: '李工',
    email: 'li@example.com',
    level: 'free' as const,
    levelLabel: '非会员',
    company: '',
    companyVerified: false,
    quota: 5,
    usedQuota: 2,
    registeredAt: '2026-02-01T09:15:00',
    balance: 0,
    totalSpent: 0,
    projectCount: 2,
    orderCount: 0
  },
  {
    id: '4',
    name: '赵主管',
    email: 'zhao@corp.com',
    level: 'enterprise' as const,
    levelLabel: '企业会员',
    company: '上海建工集团',
    companyVerified: true,
    quota: 100,
    usedQuota: 45,
    registeredAt: '2025-11-20T08:45:00',
    balance: 12000,
    totalSpent: 50000,
    projectCount: 45,
    orderCount: 5
  },
  {
    id: '5',
    name: '刘经理',
    email: 'liu@company.com',
    level: 'personal' as const,
    levelLabel: '个人会员',
    company: '广州工程公司',
    companyVerified: true,
    quota: 30,
    usedQuota: 12,
    registeredAt: '2026-01-05T11:30:00',
    balance: 800,
    totalSpent: 5400,
    projectCount: 12,
    orderCount: 2
  },
  {
    id: '6',
    name: '陈工程师',
    email: 'chen@test.com',
    level: 'free' as const,
    levelLabel: '非会员',
    company: '个体',
    companyVerified: false,
    quota: 5,
    usedQuota: 0,
    registeredAt: '2026-02-05T15:20:00',
    balance: 0,
    totalSpent: 0,
    projectCount: 0,
    orderCount: 0
  }
]);

// 搜索和筛选
const searchQuery = ref('');
const filterLevel = ref<'all' | 'personal' | 'enterprise'>('all');
const filterVerified = ref<'all' | 'verified' | 'unverified'>('all');
const showAdvancedFilter = ref(false);

// 高级筛选
const advancedFilter = ref({
  dateFrom: '',
  dateTo: '',
  spentMin: null as number | null,
  spentMax: null as number | null,
  projectMin: null as number | null,
  projectMax: null as number | null
});

const advancedFilterApplied = ref(false);

// 批量操作
const selectedUsers = ref<string[]>([]);
const showBatchActions = ref(false);

// 分页
const currentPage = ref(1);
const pageSize = ref(10);

// 详情模态框
const showDetailModal = ref(false);
const selectedUserDetail = ref<any>(null);

// Toast
const showToast = ref(false);
const toastMessage = ref('');

// 计算属性
const enterpriseCount = computed(() => 
  mockUsers.value.filter(u => u.level === 'enterprise').length
);

const personalCount = computed(() => 
  mockUsers.value.filter(u => u.level === 'personal').length
);

const totalSpent = computed(() =>
  mockUsers.value.reduce((sum, u) => sum + u.totalSpent, 0)
);

const filteredUsers = computed(() => {
  let users = mockUsers.value;
  
  // 搜索
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    users = users.filter(u => 
      u.name.toLowerCase().includes(query) || 
      u.email.toLowerCase().includes(query) ||
      u.company?.toLowerCase().includes(query)
    );
  }
  
  // 等级筛选
  if (filterLevel.value !== 'all') {
    users = users.filter(u => u.level === filterLevel.value);
  }
  
  // 认证状态筛选
  if (filterVerified.value === 'verified') {
    users = users.filter(u => u.companyVerified);
  } else if (filterVerified.value === 'unverified') {
    users = users.filter(u => !u.companyVerified);
  }
  
  // 高级筛选
  if (advancedFilterApplied.value) {
    if (advancedFilter.value.dateFrom) {
      users = users.filter(u => new Date(u.registeredAt) >= new Date(advancedFilter.value.dateFrom!));
    }
    if (advancedFilter.value.dateTo) {
      users = users.filter(u => new Date(u.registeredAt) <= new Date(advancedFilter.value.dateTo!));
    }
    if (advancedFilter.value.spentMin !== null) {
      users = users.filter(u => u.totalSpent >= advancedFilter.value.spentMin!);
    }
    if (advancedFilter.value.spentMax !== null) {
      users = users.filter(u => u.totalSpent <= advancedFilter.value.spentMax!);
    }
    if (advancedFilter.value.projectMin !== null) {
      users = users.filter(u => u.projectCount >= advancedFilter.value.projectMin!);
    }
    if (advancedFilter.value.projectMax !== null) {
      users = users.filter(u => u.projectCount <= advancedFilter.value.projectMax!);
    }
  }
  
  return users;
});

const totalPages = computed(() => 
  Math.ceil(filteredUsers.value.length / pageSize.value)
);

const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredUsers.value.slice(start, end);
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

const allSelected = computed(() => 
  paginatedUsers.value.length > 0 && 
  paginatedUsers.value.every(u => selectedUsers.value.includes(u.id))
);

// 方法
const formatDate = (dateStr: string): string => {
  return new Date(dateStr).toLocaleDateString('zh-CN');
};

const isSelected = (userId: string) => {
  return selectedUsers.value.includes(userId);
};

const toggleSelect = (userId: string) => {
  const index = selectedUsers.value.indexOf(userId);
  if (index > -1) {
    selectedUsers.value.splice(index, 1);
  } else {
    selectedUsers.value.push(userId);
  }
};

const toggleSelectAll = () => {
  if (allSelected.value) {
    selectedUsers.value = selectedUsers.value.filter(
      id => !paginatedUsers.value.some(u => u.id === id)
    );
  } else {
    const currentPageIds = paginatedUsers.value.map(u => u.id);
    selectedUsers.value = [...new Set([...selectedUsers.value, ...currentPageIds])];
  }
};

const clearSelection = () => {
  selectedUsers.value = [];
  showBatchActions.value = false;
};

const viewUserDetail = (user: any) => {
  selectedUserDetail.value = user;
  showDetailModal.value = true;
};

const editUser = (user: any) => {
  toast(`编辑用户: ${user.name}`);
};

const deleteUser = (userId: string) => {
  if (confirm('确定要删除该用户吗？')) {
    const index = mockUsers.value.findIndex(u => u.id === userId);
    if (index > -1) {
      mockUsers.value.splice(index, 1);
      toast('用户已删除');
    }
  }
};

const batchDelete = () => {
  if (confirm(`确定要删除选中的 ${selectedUsers.value.length} 个用户吗？`)) {
    mockUsers.value = mockUsers.value.filter(u => !selectedUsers.value.includes(u.id));
    toast(`已删除 ${selectedUsers.value.length} 个用户`);
    clearSelection();
  }
};

const exportUsers = () => {
  const csv = generateCSV(filteredUsers.value);
  downloadCSV(csv, '用户数据导出.csv');
  toast('用户数据已导出');
};

const batchExport = () => {
  const selectedData = mockUsers.value.filter(u => selectedUsers.value.includes(u.id));
  const csv = generateCSV(selectedData);
  downloadCSV(csv, '选中用户数据.csv');
  toast(`已导出 ${selectedUsers.value.length} 个用户数据`);
};

const generateCSV = (users: any[]) => {
  const headers = ['用户ID', '姓名', '邮箱', '会员等级', '企业名称', '认证状态', '剩余额度', '总额度', '消费金额', '项目数量', '订单数量', '注册时间'];
  const rows = users.map(u => [
    u.id,
    u.name,
    u.email,
    u.levelLabel,
    u.company || '-',
    u.companyVerified ? '已认证' : '未认证',
    u.quota - u.usedQuota,
    u.quota,
    u.totalSpent,
    u.projectCount,
    u.orderCount,
    formatDate(u.registeredAt)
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

const resetAdvancedFilter = () => {
  advancedFilter.value = {
    dateFrom: '',
    dateTo: '',
    spentMin: null,
    spentMax: null,
    projectMin: null,
    projectMax: null
  };
  advancedFilterApplied.value = false;
};

const applyAdvancedFilter = () => {
  advancedFilterApplied.value = true;
  toast('高级筛选已应用');
};

const grantQuota = (user: any) => {
  const amount = prompt('请输入要赠送的额度次数：', '5');
  if (amount) {
    user.quota += parseInt(amount);
    toast(`已为 ${user.name} 赠送 ${amount} 次额度`);
  }
};

const upgradeLevel = (user: any) => {
  if (user.level === 'free') {
    user.level = 'personal';
    user.levelLabel = '个人会员';
    user.quota = 20;
  } else if (user.level === 'personal') {
    user.level = 'enterprise';
    user.levelLabel = '企业会员';
    user.quota = 50;
  } else {
    toast('该用户已是最高等级');
    return;
  }
  toast(`${user.name} 已升级为 ${user.levelLabel}`);
};

const sendNotification = (user: any) => {
  toast(`已向 ${user.name} 发送通知`);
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
@keyframes slide-up {
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.animate-slide-up {
  animation: slide-up 0.3s ease-out;
}
</style>
