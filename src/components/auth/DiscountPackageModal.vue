<template>
  <div v-if="isOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
    <!-- 背景遮罩 -->
    <div 
      class="fixed inset-0 bg-black/40 backdrop-blur-sm transition-all duration-300" 
      @click="handleClose"
    ></div>

    <!-- 主弹窗容器 -->
    <div class="relative w-full max-w-4xl transform transition-all duration-300 animate-in fade-in zoom-in-95">
      
      <div class="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
        <!-- 顶部装饰条 -->
        <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500"></div>
        
        <!-- 关闭按钮 -->
        <button 
          v-if="canClose" 
          @click="handleClose" 
          class="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all"
        >
          <X class="w-4 h-4" />
        </button>

        <!-- 横向布局 -->
        <div class="flex flex-col md:flex-row">
          <!-- 左侧：视觉展示区 -->
          <div class="md:w-2/5 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 p-8 flex flex-col items-center justify-center border-r border-orange-200 relative overflow-hidden">
            <!-- 装饰元素 -->
            <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-400/20 to-red-400/20 rounded-full blur-3xl"></div>
            <div class="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-full blur-2xl"></div>
            
            <div class="relative z-10 text-center">
              <!-- 限时特惠标签 -->
              <div class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 to-orange-500 text-white text-sm font-black rounded-full mb-4 shadow-lg">
                <Zap class="w-4 h-4" />
                <span>限时特惠</span>
              </div>
              
              <!-- 折扣展示 -->
              <div class="mb-6">
                <div class="text-6xl font-black bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-2">
                  超值特惠
                </div>
                <div class="text-sm text-slate-600 font-bold">
                  🧧 新用户专享，仅此一次！
                </div>
              </div>
              
              <!-- 价格对比 -->
              <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                <div class="text-xs text-slate-500 mb-1">原价</div>
                <div class="text-lg text-slate-400 line-through mb-3">¥99</div>
                <div class="text-xs text-slate-600 mb-2">限时特惠价</div>
                <div class="flex items-baseline justify-center gap-2 mb-3">
                  <span class="text-5xl font-black text-orange-600">¥9.9</span>
                  <span class="text-slate-600 font-bold">/ 周</span>
                </div>
                <div class="text-sm text-red-600 font-black">
                  立省 ¥89.1
                </div>
              </div>
              
              <!-- 倒计时 -->
              <div class="mt-6 bg-red-600 text-white rounded-lg px-4 py-3">
                <div class="text-xs mb-1">活动倒计时</div>
                <div class="text-lg font-black">距结束还剩 {{ getDaysRemaining() }} 天</div>
              </div>
            </div>
          </div>

          <!-- 右侧：内容说明区 -->
          <div class="md:w-3/5 p-8">
            <div class="space-y-6">
              <!-- 标题区 -->
              <div>
                <div class="flex items-center gap-3 mb-3">
                  <div class="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
                    <TrendingUp class="w-6 h-6 text-white" strokeWidth="2.5" />
                  </div>
                  <div>
                    <h3 class="text-2xl font-black text-slate-900">限时特惠套餐</h3>
                    <p class="text-sm text-orange-600 font-bold">新用户专享，活动时间：3月2日-3月9日</p>
                  </div>
                </div>
              </div>

              <!-- 套餐包含 -->
              <div class="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
                <div class="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Gift class="w-5 h-5 text-orange-600" />
                  <span>套餐包含</span>
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div class="flex items-start gap-2">
                    <Check class="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div class="font-bold text-slate-900">10次项目额度</div>
                      <div class="text-xs text-slate-600">可用于10个项目</div>
                    </div>
                  </div>
                  <div class="flex items-start gap-2">
                    <Check class="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div class="font-bold text-slate-900">活动时间内随买随用</div>
                      <div class="text-xs text-slate-600">活动期间内完成使用</div>
                    </div>
                  </div>
                  <div class="flex items-start gap-2">
                    <Check class="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div class="font-bold text-slate-900">清标分析</div>
                      <div class="text-xs text-slate-600">AI智能分析</div>
                    </div>
                  </div>
                  <div class="flex items-start gap-2">
                    <Check class="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div class="font-bold text-slate-900">废标条款识别</div>
                      <div class="text-xs text-slate-600">精准识别风险</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 企业微信二维码 -->
              <div class="bg-white rounded-xl p-5 border-2 border-orange-200 shadow-sm">
                <div class="flex items-start gap-4">
                  <div class="relative flex-shrink-0">
                    <img src="/images/qrcode/wechat-work.png" alt="企业微信" class="w-24 h-24 rounded-lg border border-orange-300 object-contain bg-gradient-to-br from-orange-100 to-red-100" />
                    <div class="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-md">
                      <span class="text-[10px]">🎁</span>
                    </div>
                  </div>
                  <div class="flex-1">
                    <div class="text-sm font-bold text-slate-900 mb-1">扫码添加企业微信</div>
                    <div class="text-xs text-slate-600 leading-relaxed">
                      <div class="flex items-center gap-1 mb-1">
                        <div class="w-1 h-1 bg-orange-500 rounded-full"></div>
                        <span>推荐新用户得额度奖励</span>
                      </div>
                      <div class="flex items-center gap-1 mb-1">
                        <div class="w-1 h-1 bg-orange-500 rounded-full"></div>
                        <span>1对1专属客户经理服务</span>
                      </div>
                      <div class="flex items-center gap-1">
                        <div class="w-1 h-1 bg-orange-500 rounded-full"></div>
                        <span>获取更多优惠和专业咨询</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 按钮组 -->
              <div class="space-y-3">
                <button
                  @click="handlePurchase"
                  :disabled="loading"
                  class="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:from-slate-400 disabled:to-slate-500 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  <Zap class="w-5 h-5" />
                  <span>{{ loading ? '处理中...' : '立即抢购' }}</span>
                  <ChevronRight class="w-5 h-5" />
                </button>
                
                <button
                  v-if="canClose"
                  @click="handleClose"
                  class="w-full text-sm text-slate-500 hover:text-slate-700 transition-colors py-2"
                >
                  稍后再说
                </button>
              </div>

                      <!-- 温馨提示 -->
                      <div class="bg-amber-50 border border-amber-200 rounded-lg p-3">
                        <div class="flex items-start gap-2">
                          <Sparkles class="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                          <p class="text-xs text-slate-600">
                            该套餐仅限2026年3月2日至3月9日注册的新用户购买，每人限购1次。购买成功后立即生效，共可用于10个项目。
                          </p>
                        </div>
                      </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 支付弹窗 -->
    <PaymentModal
      :is-open="showPaymentModal"
      :order="currentOrder"
      @close="closePaymentModal"
      @confirm="handleConfirmPayment"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { X, Gift, Sparkles, Check, ChevronRight, Zap, TrendingUp, QrCode } from 'lucide-vue-next';
import { useUser } from '../../composables/useUser';
import { useToast } from '../../composables/useToast';
import { useOrder } from '../../composables/useOrder';
import type { Order } from '../../composables/useOrder';
import PaymentModal from '../payment/PaymentModal.vue';

const { isDiscountModalOpen, closeDiscountModal, discountModalCanClose, user, addQuota, syncUser } = useUser();
const { addOrderRecord, updateOrder } = useOrder();
const canClose = discountModalCanClose;
const toast = useToast();

const isOpen = isDiscountModalOpen;
const loading = ref(false);
const showPaymentModal = ref(false);
const currentOrder = ref<Order | null>(null);

// 计算活动倒计时
const getDaysRemaining = () => {
  const now = new Date();
  const expire = new Date('2026-03-09 23:59:59');
  const diff = expire.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return Math.max(0, days);
};

const handleClose = () => {
  if (!canClose) return;
  closeDiscountModal();
};

const handlePurchase = async () => {
  if (loading.value) return;

  // 检查是否已购买
  if (user.value?.hasPurchasedDiscountPackage) {
    toast.warning('您已购买过该套餐（每人限购1次）');
    closeDiscountModal();
    return;
  }

  loading.value = true;

  try {
    // 创建订单
    const now = new Date();
    const createdAt = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const orderNo = `MAYEAR-${now.getTime()}`;
    
    currentOrder.value = addOrderRecord({
      createdAt,
      orderNo,
      planType: 'discount',
      title: '限时特惠套餐（10次项目额度）',
      amount: '9.9',
      status: '待支付',
      expireAt: '2026-03-09',
      validity: '活动期内可用（3月2日-3月9日，共10次项目额度）',
    });

    // 打开支付弹窗
    showPaymentModal.value = true;
  } catch (error) {
    toast.error('创建订单失败，请重试');
  } finally {
    loading.value = false;
  }
};

const closePaymentModal = () => {
  showPaymentModal.value = false;
  // 订单保持"待支付"状态
};

const handleConfirmPayment = () => {
  if (!currentOrder.value) return;

  // 更新订单状态为已支付
  updateOrder(currentOrder.value.id, '已支付');

  // 增加10次额度
  addQuota(10, 'discount');

  // 标记用户已购买特惠套餐
  if (user.value) {
    user.value.hasPurchasedDiscountPackage = true;
    syncUser();
  }

  // 关闭所有弹窗
  showPaymentModal.value = false;
  closeDiscountModal();

  // 提示成功
  toast.success('🎉 购买成功！您已获得 10 次项目额度，活动期内（3月2日-3月9日）可直接使用。');
};
</script>
