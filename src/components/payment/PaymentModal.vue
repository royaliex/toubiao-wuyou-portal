<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
    @click.self="handleClose"
  >
    <div class="bg-white rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
      <div class="flex flex-col md:flex-row">
        <!-- 左侧：订单信息 -->
        <div class="flex-1 p-6 border-b md:border-b-0 md:border-r border-slate-100">
          <div class="flex items-center justify-between mb-4">
            <div class="text-lg font-bold text-slate-900">订单信息</div>
            <button
              @click="handleClose"
              class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <div class="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 mb-4 border border-orange-200">
            <div class="flex justify-between items-start mb-3">
              <div>
                <div class="text-base font-bold text-slate-900">
                  {{ order?.title }}
                </div>
                <div class="text-xs text-slate-500 mt-1">
                  订单号：{{ order?.orderNo }}
                </div>
                <div class="inline-flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-red-600 to-orange-500 text-white text-xs font-black rounded-full mt-2">
                  <Zap class="w-3 h-3" />
                  <span>马年特惠 · 0.5折</span>
                </div>
              </div>
              <div class="text-right">
                <div class="text-xs text-slate-500 line-through">¥12,000</div>
                <div class="text-3xl font-black text-orange-600">
                  ¥{{ order?.amount }}
                </div>
              </div>
            </div>

            <div class="border-t border-orange-200 pt-3 mt-3">
              <div class="grid grid-cols-2 gap-2 text-xs">
                <div class="flex items-center gap-1 text-slate-600">
                  <Check class="w-3 h-3 text-orange-600" />
                  <span>20次项目额度</span>
                </div>
                <div class="flex items-center gap-1 text-slate-600">
                  <Check class="w-3 h-3 text-orange-600" />
                  <span>有效期一个月</span>
                </div>
                <div class="flex items-center gap-1 text-slate-600">
                  <Check class="w-3 h-3 text-orange-600" />
                  <span>全景体检分析</span>
                </div>
                <div class="flex items-center gap-1 text-slate-600">
                  <Check class="w-3 h-3 text-orange-600" />
                  <span>LLM废标条款</span>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
            <div class="text-xs text-slate-600 space-y-1">
              <div class="flex items-start gap-2">
                <Sparkles class="w-3 h-3 text-amber-600 flex-shrink-0 mt-0.5" />
                <span>支持微信 / 支付宝 / 对公转账</span>
              </div>
              <div class="flex items-start gap-2">
                <Sparkles class="w-3 h-3 text-amber-600 flex-shrink-0 mt-0.5" />
                <span>支付完成后请点击"我已支付"，系统自动生效</span>
              </div>
              <div class="flex items-start gap-2">
                <Sparkles class="w-3 h-3 text-amber-600 flex-shrink-0 mt-0.5" />
                <span>该套餐每人限购1次，支付后立即到账</span>
              </div>
            </div>
          </div>

          <div class="text-xs text-slate-400">
            如需合同与开票服务，请联系右侧企业微信客户经理
          </div>
        </div>

        <!-- 右侧：支付二维码 -->
        <div class="w-full md:w-80 p-6 flex flex-col items-center justify-between bg-slate-50">
          <div class="text-center mb-4">
            <div class="text-sm font-bold text-slate-900 mb-1">扫码支付</div>
            <div class="text-xs text-slate-500">请使用微信或支付宝扫码完成支付</div>
          </div>

          <img src="/images/payment/wechat-qr.png" alt="支付二维码" class="w-48 h-48 rounded-xl border-2 border-slate-200 mb-4 shadow-lg object-contain bg-white" />

          <div class="w-full space-y-3">
            <button
              @click="handleConfirmPayment"
              :disabled="loading"
              class="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:from-slate-400 disabled:to-slate-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              <Check class="w-5 h-5" />
              <span>{{ loading ? '处理中...' : '我已支付' }}</span>
            </button>

            <button
              @click="handleClose"
              class="w-full text-sm text-slate-500 hover:text-slate-700 transition-colors py-2"
            >
              稍后支付
            </button>
          </div>

          <div class="text-xs text-slate-400 text-center mt-4">
            支付遇到问题？<br/>联系客服协助处理
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { X, Check, Zap, Sparkles } from 'lucide-vue-next';
import type { Order } from '../../composables/useOrder';

interface Props {
  isOpen: boolean;
  order: Order | null;
}

interface Emits {
  (e: 'close'): void;
  (e: 'confirm'): void;
}

defineProps<Props>();
const emit = defineEmits<Emits>();

const loading = ref(false);

const handleClose = () => {
  if (loading.value) return;
  emit('close');
};

const handleConfirmPayment = async () => {
  if (loading.value) return;
  loading.value = true;

  try {
    // 模拟支付确认延迟
    await new Promise(resolve => setTimeout(resolve, 1000));
    emit('confirm');
  } finally {
    loading.value = false;
  }
};
</script>
