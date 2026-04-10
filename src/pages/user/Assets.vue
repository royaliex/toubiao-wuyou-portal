<template>
  <div class="max-w-5xl mx-auto space-y-8" v-if="user">
    
    <!-- 我的权益概览 -->
    <div class="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h2 class="text-2xl font-bold mb-1">我的权益</h2>
          <p class="text-blue-100 text-sm">查看您的套餐使用情况</p>
        </div>
        <div class="text-right">
          <div class="text-sm text-blue-100">总可用次数</div>
          <div class="text-4xl font-black">{{ totalCredits }}</div>
          <div class="text-xs text-blue-100 mt-1">次</div>
        </div>
      </div>
      
      <div v-if="userPackagesData.activity.length > 0 || userPackagesData.standard.length > 0" class="grid grid-cols-1 gap-4">
        <!-- 活动套餐 -->
        <div v-if="userPackagesData.activity.length > 0">
          <div class="flex items-center gap-2 mb-3">
            <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <Gift :size="18" />
            </div>
            <h3 class="font-bold text-lg">活动套餐</h3>
            <span class="text-xs bg-orange-500 px-2 py-0.5 rounded-full">优先使用</span>
          </div>
          <div class="space-y-3">
            <div 
              v-for="pkg in userPackagesData.activity" 
              :key="pkg.id"
              class="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
            >
              <div class="flex items-center justify-between mb-2">
                <div class="font-bold text-lg">{{ pkg.packageName }}</div>
                <span 
                  :class="getPackageStatusClass(pkg)"
                  class="px-3 py-1 rounded-full text-xs font-bold"
                >
                  {{ getPackageStatusText(pkg) }}
                </span>
              </div>
              <div class="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <div class="text-blue-100 mb-1">剩余次数</div>
                  <div class="text-2xl font-bold">{{ pkg.remainingCredits }}/{{ pkg.totalCredits }}</div>
                </div>
                <div>
                  <div class="text-blue-100 mb-1">有效期至</div>
                  <div class="font-bold">{{ pkg.expireDate }}</div>
                </div>
                <div>
                  <div class="text-blue-100 mb-1">剩余天数</div>
                  <div class="font-bold">{{ getRemainingDays(pkg.expireDate) }} 天</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 标准套餐 -->
        <div v-if="userPackagesData.standard.length > 0">
          <div class="flex items-center gap-2 mb-3">
            <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <Star :size="18" />
            </div>
            <h3 class="font-bold text-lg">标准套餐</h3>
          </div>
          <div class="space-y-3">
            <div 
              v-for="pkg in userPackagesData.standard" 
              :key="pkg.id"
              class="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
            >
              <div class="flex items-center justify-between mb-2">
                <div class="font-bold text-lg">{{ pkg.packageName }}</div>
                <span 
                  :class="getPackageStatusClass(pkg)"
                  class="px-3 py-1 rounded-full text-xs font-bold"
                >
                  {{ getPackageStatusText(pkg) }}
                </span>
              </div>
              <div class="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <div class="text-blue-100 mb-1">剩余次数</div>
                  <div class="text-2xl font-bold">{{ pkg.remainingCredits }}/{{ pkg.totalCredits }}</div>
                </div>
                <div>
                  <div class="text-blue-100 mb-1">有效期至</div>
                  <div class="font-bold">{{ pkg.expireDate }}</div>
                </div>
                <div>
                  <div class="text-blue-100 mb-1">剩余天数</div>
                  <div class="font-bold">{{ getRemainingDays(pkg.expireDate) }} 天</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div v-else class="text-center py-8">
        <Package :size="48" class="mx-auto mb-3 opacity-50" />
        <p class="text-blue-100">暂无可用套餐，请购买套餐后使用</p>
      </div>
    </div>
    
    <!-- Company Verification Status -->
    <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg flex items-center justify-center" :class="user?.companyVerified ? 'bg-green-100' : 'bg-yellow-100'">
            <Building2 :size="20" :class="user?.companyVerified ? 'text-green-600' : 'text-yellow-600'" />
          </div>
          <div>
            <div class="text-sm font-bold text-slate-900">公司认证状态</div>
            <div class="text-xs text-slate-500">{{ user?.company || '未设置公司名称' }}</div>
            <div v-if="!user?.companyVerified" class="text-xs text-brandBlue font-bold mt-1">
              🎁 认证通过后赠送5次使用额度
            </div>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <span 
            class="px-3 py-1 rounded-lg text-xs font-bold"
            :class="user?.companyVerified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'"
          >
            {{ user?.companyVerified ? '已认证' : '未认证' }}
          </span>
          <button 
            v-if="!user?.companyVerified"
            @click="$router.push('/user/dashboard')"
            class="text-xs text-brandBlue hover:underline font-bold"
          >
            前往认证
          </button>
        </div>
      </div>
    </div>
    
    <!-- 套餐购买与支付 -->
    <section>
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg font-bold text-slate-900">套餐购买与支付</h2>
        <div class="flex items-center gap-2">
          <button
            @click="filterPackageType = 'all'"
            class="px-3 py-1 rounded-lg text-sm font-medium transition-all"
            :class="filterPackageType === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          >
            全部
          </button>
          <button
            @click="filterPackageType = 'activity'"
            class="px-3 py-1 rounded-lg text-sm font-medium transition-all"
            :class="filterPackageType === 'activity' ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          >
            活动版
          </button>
          <button
            @click="filterPackageType = 'standard'"
            class="px-3 py-1 rounded-lg text-sm font-medium transition-all"
            :class="filterPackageType === 'standard' ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          >
            标准版
          </button>
        </div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- 动态套餐列表 -->
        <div
          v-for="pkg in displayedPackages"
          :key="pkg.id"
          class="border-2 rounded-2xl p-6 cursor-pointer transition-all relative group hover:shadow-xl"
          :class="[
            selectedPackageId === pkg.id ? 'border-brandBlue ring-2 ring-brandBlue/50' : 'border-slate-200 hover:border-brandBlue/50',
            pkg.type === 'activity' ? 'bg-gradient-to-br from-orange-50 to-red-50' : 'bg-white'
          ]"
          @click="selectPackage(pkg)"
        >
          <!-- 标签 -->
          <div v-if="pkg.badge" class="absolute -top-2 -right-2 z-10">
            <div class="px-3 py-1 rounded-full shadow-lg text-xs font-black text-white"
              :class="{
                'bg-gradient-to-r from-red-600 to-orange-500': pkg.badge === '限时',
                'bg-gradient-to-r from-blue-600 to-blue-500': pkg.badge === '推荐',
                'bg-gradient-to-r from-green-600 to-green-500': pkg.badge === '新人',
                'bg-gradient-to-r from-yellow-600 to-yellow-500': pkg.badge === '热销',
                'bg-gradient-to-r from-purple-600 to-purple-500': pkg.badge === '体验'
              }"
            >
              {{ pkg.badge }}
            </div>
          </div>

          <!-- 类型标签 -->
          <div class="absolute top-4 left-4">
            <span 
              class="px-2 py-1 rounded-full text-xs font-bold"
              :class="pkg.type === 'activity' ? 'bg-orange-100 text-orange-700' : 'bg-purple-100 text-purple-700'"
            >
              {{ pkg.type === 'activity' ? '活动版' : '标准版' }}
            </span>
          </div>

          <!-- 选择标记 -->
          <div class="flex justify-end mb-4">
            <div
              class="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all"
              :class="selectedPackageId === pkg.id ? 'bg-brandBlue border-brandBlue scale-110' : 'border-slate-300'"
            >
              <Check v-if="selectedPackageId === pkg.id" class="w-4 h-4 text-white" />
            </div>
          </div>

          <!-- 套餐名称 -->
          <div class="mb-4">
            <h3 class="font-bold text-slate-900 text-lg mb-2">{{ pkg.name }}</h3>
            <p class="text-sm text-slate-600">{{ pkg.description }}</p>
          </div>

          <!-- 价格 -->
          <div class="mb-4">
            <div v-if="pkg.discountPrice && pkg.discountPrice !== pkg.salePrice" class="flex items-baseline gap-2 mb-1">
              <div class="text-sm text-slate-400 line-through">¥{{ pkg.originalPrice.toLocaleString() }}</div>
              <div class="inline-flex items-center gap-1 px-2 py-0.5 bg-red-600 text-white text-xs font-black rounded">
                {{ Math.round((1 - pkg.salePrice / pkg.originalPrice) * 10) }}折
              </div>
            </div>
            <div class="flex items-baseline gap-2">
              <div class="text-3xl font-black"
                :class="pkg.type === 'activity' ? 'text-orange-600' : 'text-slate-900'"
              >
                ¥{{ pkg.salePrice.toLocaleString() }}
              </div>
              <div class="text-sm text-slate-500">/ {{ pkg.credits }}次</div>
            </div>
            <div v-if="pkg.discountPrice && pkg.discountPrice !== pkg.salePrice" class="mt-2 text-xs text-red-600 font-bold">
              立省 ¥{{ (pkg.originalPrice - pkg.salePrice).toLocaleString() }}
            </div>
          </div>

          <!-- 权益列表 -->
          <div class="space-y-2">
            <div v-for="(feature, idx) in pkg.features.slice(0, 4)" :key="idx" class="flex items-center gap-2 text-sm text-slate-700">
              <CheckCircle :size="14" class="text-green-600 flex-shrink-0" />
              <span>{{ feature }}</span>
            </div>
          </div>

          <!-- 活动时间 -->
          <div v-if="pkg.type === 'activity' && pkg.activityEndDate" class="mt-4 pt-4 border-t border-slate-200">
            <div class="flex items-center gap-2 text-xs text-orange-600 font-bold">
              <Clock :size="14" />
              活动截止: {{ pkg.activityEndDate }}
            </div>
          </div>

          <!-- 购买限制 -->
          <div v-if="pkg.purchaseLimit" class="mt-2">
            <div class="text-xs text-slate-500">
              限购 {{ pkg.purchaseLimit }} 次
            </div>
          </div>
        </div>
      </div>

      <!-- 如果没有可用套餐 -->
      <div v-if="displayedPackages.length === 0" class="text-center py-12 bg-white rounded-2xl border-2 border-dashed border-slate-300">
        <Package :size="64" class="mx-auto mb-4 text-slate-300" />
        <p class="text-slate-500">暂无可用套餐</p>
      </div>

      <!-- 购买按钮 -->
      <div v-if="selectedPackageId" class="mt-6">
        <Button 
          variant="primary" 
          size="lg" 
          class="w-full" 
          @click="handlePurchase" 
          :disabled="loadingPurchase"
          :class="selectedPackage?.type === 'activity' ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600' : ''"
        >
          {{ loadingPurchase ? '处理中...' : `立即购买 - ¥${selectedPackage?.salePrice.toLocaleString()}` }}
        </Button>
      </div>
    </section>

    <!-- 发票管理已迁移至「我的订单」页，这里仅保留资产信息 -->

    <!-- 消费明细（示例数据） -->
    <section>
      <h2 class="text-lg font-bold text-slate-900 mb-4">消费明细</h2>
      <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table class="w-full">
          <thead class="bg-slate-50 border-b border-slate-100">
            <tr>
              <th class="text-left text-xs font-semibold text-slate-500 px-6 py-3">时间</th>
              <th class="text-left text-xs font-semibold text-slate-500 px-6 py-3">项目</th>
              <th class="text-left text-xs font-semibold text-slate-500 px-6 py-3">变动</th>
              <th class="text-left text-xs font-semibold text-slate-500 px-6 py-3">操作人</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="i in 3" :key="i">
              <td class="px-6 py-4 text-sm text-slate-500">2024-03-1{{ i }} 10:00</td>
              <td class="px-6 py-4 text-sm text-slate-900">项目体检：XX公安局物业采购</td>
              <td class="px-6 py-4 text-sm font-bold text-slate-900">-1 次</td>
              <td class="px-6 py-4 text-sm text-slate-500">{{ user?.name }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 支付弹窗（二维码在右侧） -->
    <div
      v-if="showPaymentModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      @click.self="closePaymentModal"
    >
      <div class="bg-white rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        <div class="flex flex-col md:flex-row">
          <!-- 左侧：订单信息 + 支付方式 -->
          <div class="flex-1 p-6 border-b md:border-b-0 md:border-r border-slate-100">
            <div class="text-sm text-slate-500 mb-2">订单信息</div>
            <div class="bg-slate-50 rounded-lg p-4 mb-4">
              <div class="flex justify-between items-center mb-1">
                <div>
                  <div class="text-sm font-bold text-slate-900">
                    {{ currentOrder?.title }}
                  </div>
                  <div class="text-xs text-slate-500 mt-1">
                    订单号：{{ currentOrder?.orderNo }}
                  </div>
                </div>
                <div class="text-2xl font-black text-slate-900">
                  ¥ {{ currentOrder?.amount }}
                </div>
              </div>
              <div class="mt-3 text-xs text-slate-500">
                支持微信 / 支付宝 / 对公转账，支付完成后请点击“我已支付”按钮，系统会自动刷新订单状态。
              </div>
            </div>

            <!-- 支付方式选择 -->
            <div class="space-y-3">
              <div class="text-xs font-bold text-slate-500 mb-1">选择支付方式</div>

              <div
                @click="paymentMethod = 'wechat'"
                class="flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-all hover:shadow-sm"
                :class="paymentMethod === 'wechat' ? 'border-green-500 bg-green-50/40' : 'border-slate-200 bg-white'"
              >
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-[#09BB07] flex items-center justify-center text-white text-xs font-bold">
                    微
                  </div>
                  <div>
                    <div class="text-sm font-bold text-slate-800">微信支付</div>
                    <div class="text-[11px] text-slate-500">推荐使用微信扫码完成支付</div>
                  </div>
                </div>
                <div
                  class="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                  :class="paymentMethod === 'wechat' ? 'border-green-500' : 'border-slate-300'"
                >
                  <div v-if="paymentMethod === 'wechat'" class="w-2.5 h-2.5 rounded-full bg-green-500" />
                </div>
              </div>

              <div
                @click="paymentMethod = 'alipay'"
                class="flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-all hover:shadow-sm"
                :class="paymentMethod === 'alipay' ? 'border-blue-500 bg-blue-50/40' : 'border-slate-200 bg-white'"
              >
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-[#1677FF] flex items-center justify-center text-white text-xs font-bold">
                    支
                  </div>
                  <div>
                    <div class="text-sm font-bold text-slate-800">支付宝</div>
                    <div class="text-[11px] text-slate-500">支持个人及企业支付宝扫码付款</div>
                  </div>
                </div>
                <div
                  class="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                  :class="paymentMethod === 'alipay' ? 'border-blue-500' : 'border-slate-300'"
                >
                  <div v-if="paymentMethod === 'alipay'" class="w-2.5 h-2.5 rounded-full bg-blue-500" />
                </div>
              </div>

              <div
                @click="paymentMethod = 'transfer'"
                class="flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-all hover:shadow-sm"
                :class="paymentMethod === 'transfer' ? 'border-indigo-500 bg-indigo-50/40' : 'border-slate-200 bg-white'"
              >
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                    公
                  </div>
                  <div>
                    <div class="text-sm font-bold text-slate-800">对公转账</div>
                    <div class="text-[11px] text-slate-500">适合企业财务对公打款</div>
                  </div>
                </div>
                <div
                  class="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                  :class="paymentMethod === 'transfer' ? 'border-indigo-500' : 'border-slate-300'"
                >
                  <div v-if="paymentMethod === 'transfer'" class="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                </div>
              </div>

              <!-- 对公转账信息 -->
              <div
                v-if="paymentMethod === 'transfer'"
                class="mt-3 bg-indigo-50 border border-indigo-100 rounded-xl p-4 text-xs text-slate-700 space-y-2"
              >
                <div class="font-bold text-indigo-800 mb-1">对公转账信息</div>
                <div class="flex justify-between">
                  <span>户名：</span>
                  <span class="font-bold select-all">北京中宏安科技发展有限公司</span>
                </div>
                <div class="flex justify-between">
                  <span>账号：</span>
                  <span class="font-bold font-mono select-all">1100 1018 8000 5300 8888</span>
                </div>
                <div class="flex justify-between">
                  <span>开户行：</span>
                  <span>中国建设银行北京中关村支行</span>
                </div>
                <div class="flex justify-between border-t border-indigo-200 pt-2 mt-2">
                  <span class="text-indigo-600">备注码：</span>
                  <span class="font-bold text-indigo-700 font-mono">TBY-{{ currentOrder?.orderNo?.slice(-6) }}</span>
                </div>
                <div class="mt-2 text-[10px] text-indigo-500 leading-relaxed">
                  * 请在转账时填写备注码，方便系统自动核对款项。财务到账后 1 个工作日内完成权益开通。
                </div>
              </div>
            </div>
          </div>

          <!-- 右侧：模拟二维码 -->
          <div class="w-full md:w-80 p-6 flex flex-col items-center justify-between bg-slate-50">
            <div class="text-center mb-4">
              <div class="text-sm font-bold text-slate-900 mb-1">
                {{ paymentMethod === 'alipay' ? '支付宝扫码支付' : paymentMethod === 'transfer' ? '请使用手机银行扫码' : '微信扫码支付' }}
              </div>
              <div class="text-xs text-slate-500">
                {{ paymentMethod === 'transfer' ? '使用手机银行扫描二维码完成对公转账' : '请使用对应 App 扫码完成支付' }}
              </div>
            </div>
            <img :src="'/images/payment/' + paymentMethod + '-qr.png'" alt="支付二维码" class="w-44 h-44 rounded-xl border border-slate-200 mb-4 object-contain bg-white" />
            <div class="w-full flex gap-3 mt-2">
              <Button
                variant="outline"
                class="flex-1"
                @click="closePaymentModal"
                :disabled="loadingConfirmPayment"
              >
                取消
              </Button>
              <Button
                variant="primary"
                class="flex-1"
                @click="confirmPayment"
                :disabled="loadingConfirmPayment"
              >
                {{ loadingConfirmPayment ? '确认中...' : '我已支付' }}
              </Button>
            </div>
            <div class="mt-3 text-[11px] text-slate-400 text-center">
              如支付遇到问题，可联系客户经理协助处理。
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { Building2, Check, Gift, Star, Package, CheckCircle, Clock } from 'lucide-vue-next';
import Button from '../../components/ui/Button.vue';
import { useUser } from '../../composables/useUser';
import { useToast } from '../../composables/useToast';
import { useRouter } from 'vue-router';
import { useOrder, type Order } from '../../composables/useOrder';
import { usePackage } from '../../composables/usePackage';

const { user, addQuota, syncUser } = useUser();
const toast = useToast();
const router = useRouter();
const { addOrderRecord, updateOrder } = useOrder();
const { 
  getUserTotalCredits, 
  getUserPackagesByType, 
  checkAndExpirePackages,
  enabledPackages,
  purchasePackage,
  canUserPurchase,
  getAvailablePackagesForUser // 新增：根据用户过滤套餐
} = usePackage();

// 检查并更新过期套餐
checkAndExpirePackages();

// 获取用户套餐数据
const userPackagesData = computed(() => {
  if (!user.value?.id) {
    return { activity: [], standard: [] };
  }
  return getUserPackagesByType(user.value.id);
});

// 计算总可用次数
const totalCredits = computed(() => {
  if (!user.value?.id) return 0;
  return getUserTotalCredits(user.value.id);
});

// 获取剩余天数
const getRemainingDays = (expireDate: string): number => {
  const now = new Date();
  const expire = new Date(expireDate);
  const diff = expire.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
};

// 获取套餐状态样式
const getPackageStatusClass = (pkg: any) => {
  // ===== 新增：待发放状态 =====
  if (pkg.status === 'pending' || pkg.deliveryStatus === 'pending') {
    return 'bg-yellow-500/80 text-white';
  }
  if (pkg.status === 'expired') {
    return 'bg-red-500/80 text-white';
  }
  if (pkg.status === 'exhausted') {
    return 'bg-gray-500/80 text-white';
  }
  const days = getRemainingDays(pkg.expireDate);
  if (days <= 3) {
    return 'bg-orange-500/80 text-white';
  }
  return 'bg-green-500/80 text-white';
};

// 获取套餐状态文本
const getPackageStatusText = (pkg: any) => {
  // ===== 新增：待发放状态 =====
  if (pkg.status === 'pending' || pkg.deliveryStatus === 'pending') {
    if (pkg.scheduledDeliveryDate) {
      return `${pkg.scheduledDeliveryDate} 发放`;
    }
    return '待发放';
  }
  if (pkg.status === 'expired') {
    return '已过期';
  }
  if (pkg.status === 'exhausted') {
    return '已用完';
  }
  const days = getRemainingDays(pkg.expireDate);
  if (days <= 3) {
    return `即将过期`;
  }
  return '使用中';
};

// 套餐选择和购买
const selectedPackageId = ref<string | null>(null);
const filterPackageType = ref<'all' | 'standard' | 'activity'>('all');
const loadingPurchase = ref(false);
const loadingConfirmPayment = ref(false);
const showPaymentModal = ref(false);
const currentOrder = ref<Order | null>(null);
const paymentMethod = ref<'wechat' | 'alipay' | 'transfer'>('wechat');

// 筛选后的套餐列表（根据用户注册时间过滤）
const displayedPackages = computed(() => {
  // ===== 新增：使用 getAvailablePackagesForUser 过滤套餐 =====
  let pkgs = user.value?.registeredAt 
    ? getAvailablePackagesForUser(user.value.registeredAt)
    : enabledPackages.value;
  
  if (filterPackageType.value !== 'all') {
    pkgs = pkgs.filter(p => p.type === filterPackageType.value);
  }
  
  return pkgs.sort((a, b) => a.displayOrder - b.displayOrder);
});

// 当前选中的套餐
const selectedPackage = computed(() => {
  return enabledPackages.value.find(p => p.id === selectedPackageId.value);
});

// 选择套餐
const selectPackage = (pkg: any) => {
  selectedPackageId.value = pkg.id;
};

// 处理购买
const handlePurchase = async () => {
  if (!selectedPackage.value || loadingPurchase.value) return;
  
  if (!user.value?.id) {
    toast.error('请先登录');
    return;
  }
  
  loadingPurchase.value = true;
  
  try {
    // ===== 新增：传递用户注册时间进行检查 =====
    const checkResult = canUserPurchase(
      user.value.id, 
      selectedPackage.value.id,
      user.value.registeredAt // 传递用户注册时间
    );
    if (!checkResult.canPurchase) {
      toast.error(checkResult.message);
      loadingPurchase.value = false;
      return;
    }
    
    // 创建订单
    const order: Order = {
      id: `ORD${Date.now()}`,
      userId: user.value.id,
      userName: user.value.name,
      userEmail: user.value.email,
      packageId: selectedPackage.value.id,
      title: selectedPackage.value.name,
      planType: selectedPackage.value.category || 'single',
      amount: selectedPackage.value.salePrice.toString(),
      status: '待支付',
      statusLabel: '待支付',
      paymentMethod: 'wechat',
      createdAt: new Date().toISOString()
    };
    
    currentOrder.value = order;
    addOrderRecord(order);
    
    // 显示支付模态框
    showPaymentModal.value = true;
    loadingPurchase.value = false;
  } catch (error) {
    console.error('创建订单失败:', error);
    toast.error('创建订单失败，请重试');
    loadingPurchase.value = false;
  }
};

// 获取支付按钮文案（保留旧方法兼容性）
const getPayButtonText = () => {
  return '立即购买';
  return `立即支付 ¥ ${selectedPlan.value === 'single' ? '600' : '25,000'}`;
};

// 年卡点击需要企业认证
const handleAnnualPlanClick = () => {
  if (!user.value?.companyVerified) {
    toast.warning('购买企业年卡需要先完成企业认证，请先前往个人中心完成企业认证');
    router.push('/user/dashboard');
    return;
  }
  selectedPlan.value = 'annual';
};

const handlePay = async () => {
  if (loadingPay.value) return;

  if (!user.value) {
    toast.error('请先登录后再进行支付');
    return;
  }

  // 年卡需要企业认证
  if (selectedPlan.value === 'annual' && !user.value.companyVerified) {
    toast.error('购买企业年卡需要先完成企业认证，请先前往个人中心完成企业认证');
    router.push('/user/dashboard');
    return;
  }

  loadingPay.value = true;
  await new Promise(resolve => setTimeout(resolve, 800));

  // 创建订单（待支付）
  const now = new Date();
  const createdAt = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
  const orderNo = `USER-${now.getTime()}`;
  const isSingle = selectedPlan.value === 'single';
  
  // 判断是否为9.9元限时特惠套餐
  const isDiscountPackage = isSingle && showDiscountPackage.value;
  
  const amount = isSingle ? '600' : '25,000';
  const serviceName = isDiscountPackage 
    ? '9.9元限时特惠套餐（10次项目额度）'
    : (isSingle ? '投标无忧-单次体检券' : '投标无忧-企业年卡套餐');

  // 计算到期时间和有效期
  const expireDate = new Date(now);
  expireDate.setFullYear(expireDate.getFullYear() + 1);
  const expireAt = isDiscountPackage 
    ? '2026-03-14' 
    : expireDate.toISOString().split('T')[0];
  const validity = isDiscountPackage ? '根据活动规则' : '1年';

  currentOrder.value = addOrderRecord({
    createdAt,
    orderNo,
    planType: isDiscountPackage ? 'discount' : (isSingle ? 'single' : 'enterprise'),
    title: serviceName,
    amount,
    status: '待支付',
    expireAt,
    validity,
  });

  showPaymentModal.value = true;
  loadingPay.value = false;
};

const closePaymentModal = () => {
  showPaymentModal.value = false;
  // 不修改订单状态，保持为“待支付”
};

const confirmPayment = async () => {
  if (!currentOrder.value || loadingConfirmPayment.value) return;
  
  if (!user.value?.id) {
    toast.error('用户信息错误');
    return;
  }
  
  loadingConfirmPayment.value = true;

  await new Promise(resolve => setTimeout(resolve, 1000));

  try {
    // 更新订单状态为已支付
    const updatedOrder = updateOrder(currentOrder.value.id, '已支付');
    
    // 如果订单有关联的套餐ID，使用新的套餐系统
    if (currentOrder.value.packageId && updatedOrder) {
      // ===== 新增：传递用户注册时间 =====
      const result = purchasePackage(
        user.value.id, 
        currentOrder.value.packageId,
        user.value.registeredAt // 传递用户注册时间
      );
      
      if (result.success) {
        // 成功发放套餐
        let message = `🎉 支付成功！${result.message}`;
        
        // ===== 新增：如果是待发放套餐，特别提示 =====
        if (result.isPending) {
          message += '\n💡 权益将在指定日期自动发放，届时您即可使用';
        }
        
        toast.success(message);
      } else {
        toast.error(result.message);
        loadingConfirmPayment.value = false;
        return;
      }
    } else {
      // 兼容旧的订单系统
      let quotaAmount = 1;
      const type = currentOrder.value.planType;
      
      if (currentOrder.value.planType === 'discount') {
        quotaAmount = 20;
        if (user.value) {
          user.value.hasPurchasedDiscountPackage = true;
          syncUser();
        }
      } else if (currentOrder.value.planType === 'single') {
        quotaAmount = 1;
      } else if (currentOrder.value.planType === 'enterprise') {
        quotaAmount = 50;
      }
      
      addQuota(quotaAmount, type as any);
      toast.success(`🎉 支付成功！已增加 ${quotaAmount} 次项目额度。`);
    }

    loadingConfirmPayment.value = false;
    closePaymentModal();
  } catch (error) {
    console.error('支付处理失败:', error);
    toast.error('支付处理失败，请重试');
    loadingConfirmPayment.value = false;
  }
};
</script>
