<template>
  <div class="max-w-6xl mx-auto space-y-8">
    <div class="flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-slate-900">我的订单</h1>
        <p class="text-sm text-slate-500 mt-1">查看和管理套餐订单，完成支付并申请开票</p>
      </div>
    </div>

    <!-- 订单筛选与开票方式 -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div class="inline-flex rounded-full bg-slate-100 p-1 text-xs">
        <button
          v-for="tab in statusTabs"
          :key="tab.value"
          class="px-3 py-1 rounded-full font-medium transition-colors"
          :class="tab.value === currentStatus ? 'bg-white text-brandBlue shadow-sm' : 'text-slate-500 hover:text-slate-700'"
          @click="currentStatus = tab.value"
        >
          {{ tab.label }}
        </button>
      </div>
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-3 text-sm">
          <span class="text-slate-500 font-medium">开票方式</span>
          <div class="inline-flex rounded-full bg-slate-100 p-1 text-xs">
            <button
              class="px-3 py-1 rounded-full font-medium transition-colors"
              :class="invoiceMode === 'merge' ? 'bg-white text-brandBlue shadow-sm' : 'text-slate-500 hover:text-slate-700'"
              @click="invoiceMode = 'merge'"
            >
              统一开一张票
            </button>
            <button
              class="px-3 py-1 rounded-full font-medium transition-colors"
              :class="invoiceMode === 'separate' ? 'bg-white text-brandBlue shadow-sm' : 'text-slate-500 hover:text-slate-700'"
              @click="invoiceMode = 'separate'"
            >
              每单独立开票
            </button>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          @click="openInvoiceModal"
          :disabled="selectedOrderIds.length === 0 || loadingOpenInvoice"
        >
          {{ loadingOpenInvoice ? '加载中...' : `申请开票${selectedOrderIds.length ? ` (${selectedOrderIds.length})` : ''}` }}
        </Button>
      </div>
    </div>

    <!-- 订单列表 -->
    <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <table class="w-full">
        <thead class="bg-slate-50 border-b border-slate-100">
          <tr>
            <th class="w-10 px-4 py-3">
              <input
                type="checkbox"
                class="w-4 h-4 text-brandBlue border-slate-300 rounded focus:ring-brandBlue focus:ring-2"
                :checked="isAllSelected"
                @change="toggleSelectAll"
              />
            </th>
            <th class="text-left text-xs font-semibold text-slate-500 px-4 py-3">下单时间</th>
            <th class="text-left text-xs font-semibold text-slate-500 px-4 py-3">订单号</th>
            <th class="text-left text-xs font-semibold text-slate-500 px-4 py-3">内容</th>
            <th class="text-left text-xs font-semibold text-slate-500 px-4 py-3">金额</th>
            <th class="text-left text-xs font-semibold text-slate-500 px-4 py-3">有效期</th>
            <th class="text-left text-xs font-semibold text-slate-500 px-4 py-3">到期时间</th>
            <th class="text-left text-xs font-semibold text-slate-500 px-4 py-3">状态</th>
            <th class="text-right text-xs font-semibold text-slate-500 px-4 py-3">操作</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr
            v-for="order in filteredOrders"
            :key="order.id"
            :class="isOrderSelected(order.id) ? 'bg-blue-50/50' : ''"
            class="hover:bg-slate-50 transition-colors"
          >
            <td class="px-4 py-3 align-top">
              <input
                type="checkbox"
                class="w-4 h-4 text-brandBlue border-slate-300 rounded focus:ring-brandBlue focus:ring-2"
                :checked="isOrderSelected(order.id)"
                :disabled="order.status !== '已支付'"
                @change="toggleOrder(order.id)"
              />
            </td>
            <td class="px-4 py-3 text-sm text-slate-500 align-top whitespace-nowrap">
              {{ order.createdAt }}
            </td>
            <td class="px-4 py-3 text-sm text-slate-500 align-top">
              {{ order.orderNo }}
            </td>
            <td class="px-4 py-3 text-sm text-slate-900 align-top">
              <div class="font-medium">
                {{ order.title }}
              </div>
              <div class="text-xs text-slate-500 mt-1">
                订单号：{{ order.orderNo }}
              </div>
            </td>
            <td class="px-4 py-3 text-sm text-slate-900 align-top whitespace-nowrap">
              ¥ {{ order.amount }}
            </td>
            <td class="px-4 py-3 text-sm text-slate-600 align-top">
              {{ order.validity || '1年' }}
            </td>
            <td class="px-4 py-3 text-sm text-slate-600 align-top whitespace-nowrap">
              {{ order.expireAt || '-' }}
            </td>
            <td class="px-4 py-3 align-top">
              <span
                class="inline-flex items-center px-2 py-1 rounded-full text-xs font-bold"
                :class="order.status === '已支付' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'"
              >
                {{ order.status }}
              </span>
            </td>
            <td class="px-4 py-3 text-right align-top">
              <div class="flex justify-end gap-2">
                <Button
                  v-if="order.status === '待支付'"
                  size="sm"
                  variant="outline"
                  @click="payOrder(order)"
                  :disabled="loadingPay"
                >
                  去支付
                </Button>
                <Button
                  v-else-if="order.planType !== 'free'"
                  size="sm"
                  variant="outline"
                  @click="openInvoiceForSingle(order)"
                >
                  开票
                </Button>
                <span v-else class="text-xs text-slate-400">赠送额度</span>
              </div>
            </td>
          </tr>
          <tr v-if="!filteredOrders.length">
            <td colspan="7" class="px-6 py-10 text-center text-sm text-slate-400">
              暂无相关订单，您可以在「资产与支付」中购买套餐后查看这里的订单记录。
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 发票记录简表 -->
    <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100">
        <h2 class="text-sm font-bold text-slate-900">最近发票记录</h2>
      </div>
      <table class="w-full">
        <thead class="bg-slate-50 border-b border-slate-100">
          <tr>
            <th class="text-left text-xs font-semibold text-slate-500 px-6 py-3">开票时间</th>
            <th class="text-left text-xs font-semibold text-slate-500 px-6 py-3">抬头</th>
            <th class="text-left text-xs font-semibold text-slate-500 px-6 py-3">金额</th>
            <th class="text-left text-xs font-semibold text-slate-500 px-6 py-3">状态</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-for="invoice in invoiceList" :key="invoice.id" class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-3 text-sm text-slate-500">{{ invoice.date }}</td>
            <td class="px-6 py-3 text-sm text-slate-900">{{ invoice.title }}</td>
            <td class="px-6 py-3 text-sm text-slate-900">¥ {{ invoice.amount }}</td>
            <td class="px-6 py-3">
              <span
                class="inline-flex items-center px-2 py-1 rounded-full text-xs font-bold"
                :class="invoice.status === '已开票'
                  ? 'bg-green-100 text-green-700'
                  : invoice.status === '审核中'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-yellow-100 text-yellow-700'"
              >
                {{ invoice.status }}
              </span>
            </td>
          </tr>
          <tr v-if="!invoiceList.length">
            <td colspan="4" class="px-6 py-8 text-center text-sm text-slate-400">
              暂无发票记录，完成支付并发起开票后，可以在这里查看。
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 支付弹窗（二维码在右侧） -->
    <div
      v-if="showPaymentModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      @click.self="closePaymentModal"
    >
      <div class="bg-white rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        <div class="flex flex-col md:flex-row">
          <!-- 左侧：服务内容 -->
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
            <ul class="space-y-2 text-xs text-slate-500">
              <li>· 单次体检券：适合临时补充次数，支付成功后立即生效；</li>
              <li>· 企业年卡套餐：包含 50 次体检额度及子账号权益，适合团队长期使用；</li>
              <li>· 如需合同与线下盖章，请联系客户经理。</li>
            </ul>
          </div>

          <!-- 右侧：模拟二维码 -->
          <div class="w-full md:w-80 p-6 flex flex-col items-center justify-between bg-slate-50">
            <div class="text-center mb-4">
              <div class="text-sm font-bold text-slate-900 mb-1">扫码支付</div>
              <div class="text-xs text-slate-500">请使用微信或支付宝扫码完成支付</div>
            </div>
            <img src="/images/payment/wechat-qr.png" alt="支付二维码" class="w-44 h-44 rounded-xl border border-slate-200 mb-4 object-contain bg-white" />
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

    <!-- 开票弹窗 -->
    <div
      v-if="showInvoiceModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      @click.self="showInvoiceModal = false"
    >
      <div
        class="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
      >
        <div class="p-6 border-b border-slate-100 flex-shrink-0">
          <h3 class="text-lg font-bold text-slate-900">申请开票</h3>
          <p class="mt-1 text-xs text-slate-500">
            当前选中 {{ selectedOrders.length }} 笔已支付订单，{{ invoiceMode === 'merge' ? '将统一开具一张发票' : '将为每笔订单分别开票' }}
          </p>
        </div>
        <div class="flex-1 overflow-y-auto p-6 space-y-4">
          <!-- Invoice Type -->
          <div>
            <label class="block text-xs font-bold text-slate-500 mb-2">发票类型</label>
            <div class="flex gap-4">
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="radio" v-model="invoiceForm.type" value="general" class="accent-brandBlue" />
                <span class="text-sm text-slate-700">增值税普通发票</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="radio" v-model="invoiceForm.type" value="special" class="accent-brandBlue" />
                <span class="text-sm text-slate-700">增值税专用发票</span>
              </label>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-500 mb-1">发票抬头</label>
            <input
              v-model="invoiceForm.title"
              type="text"
              class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:border-brandBlue outline-none"
              placeholder="请输入发票抬头"
            />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-500 mb-1">税号</label>
            <input
              v-model="invoiceForm.taxId"
              type="text"
              class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:border-brandBlue outline-none"
              placeholder="输入纳税人识别号"
            />
          </div>

          <!-- Special Invoice Fields -->
          <div v-if="invoiceForm.type === 'special'" class="space-y-4 pt-2 border-t border-slate-100 animate-fadeIn">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-500 mb-1">注册地址</label>
                <input
                  v-model="invoiceForm.address"
                  type="text"
                  class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:border-brandBlue outline-none"
                  placeholder="营业执照注册地址"
                />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-500 mb-1">注册电话</label>
                <input
                  v-model="invoiceForm.phone"
                  type="text"
                  class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:border-brandBlue outline-none"
                  placeholder="企业注册电话"
                />
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-500 mb-1">开户银行</label>
                <input
                  v-model="invoiceForm.bank"
                  type="text"
                  class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:border-brandBlue outline-none"
                  placeholder="企业开户行"
                />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-500 mb-1">银行账号</label>
                <input
                  v-model="invoiceForm.account"
                  type="text"
                  class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:border-brandBlue outline-none"
                  placeholder="银行账号"
                />
              </div>
            </div>
          </div>

          <!-- Selected Orders Summary -->
          <div v-if="selectedOrders.length > 0" class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <div class="text-xs font-bold text-blue-700 mb-2">已选订单 ({{ selectedOrders.length }} 笔)</div>
            <div class="space-y-1 max-h-40 overflow-y-auto pr-2">
              <div
                v-for="order in selectedOrders"
                :key="order.id"
                class="text-xs text-blue-600 flex justify-between py-1"
              >
                <span class="truncate mr-2">
                  {{ order.createdAt }} - {{ order.planType === 'single' ? '单次体检券' : '企业年卡' }}
                </span>
                <span class="font-bold flex-shrink-0">
                  ¥ {{ order.amount }}
                </span>
              </div>
            </div>
            <div class="mt-2 pt-2 border-t border-blue-200 flex justify-between text-sm font-bold text-blue-700">
              <span>合计金额</span>
              <span>¥ {{ totalSelectedAmount }}</span>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-500 mb-1">开票金额</label>
            <input
              type="text"
              :value="`¥ ${totalSelectedAmount}`"
              disabled
              class="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-500 font-bold"
            />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-500 mb-1">接收邮箱</label>
            <input
              v-model="invoiceForm.email"
              type="email"
              class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:border-brandBlue outline-none"
              placeholder="接收电子发票"
            />
          </div>
        </div>
        <div class="p-6 bg-slate-50 border-t border-slate-100 flex gap-4 flex-shrink-0">
          <Button variant="outline" class="flex-1" @click="showInvoiceModal = false" :disabled="loadingSubmitInvoice">
            取消
          </Button>
          <Button
            variant="primary"
            class="flex-1 shadow-lg shadow-brandBlue/20"
            @click="submitInvoice"
            :disabled="loadingSubmitInvoice"
          >
            {{ loadingSubmitInvoice ? '提交中...' : '提交申请' }}
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import Button from '../../components/ui/Button.vue';
import { useToast } from '../../composables/useToast';
import { useUser } from '../../composables/useUser';
import { useOrder } from '../../composables/useOrder';
import { useInvoice } from '../../composables/useInvoice';

const toast = useToast();
const { user, addQuota } = useUser();
const { orderList, updateOrder } = useOrder();
const { invoiceList, addInvoiceRecord } = useInvoice();

const statusTabs = [
  { label: '全部', value: 'all' },
  { label: '待支付', value: 'pending' },
  { label: '已支付', value: 'paid' },
] as const;

const currentStatus = ref<'all' | 'pending' | 'paid'>('all');

const invoiceMode = ref<'merge' | 'separate'>('merge');

const selectedOrderIds = ref<number[]>([]);

const showPaymentModal = ref(false);
const currentOrder = ref<(typeof orderList.value)[number] | null>(null);
const loadingPay = ref(false);
const loadingConfirmPayment = ref(false);

const showInvoiceModal = ref(false);
const loadingOpenInvoice = ref(false);
const loadingSubmitInvoice = ref(false);

const invoiceForm = reactive({
  title: '',
  taxId: '',
  email: '',
  type: 'general',
  address: '',
  phone: '',
  bank: '',
  account: '',
});

const filteredOrders = computed(() => {
  if (currentStatus.value === 'pending') {
    return orderList.value.filter(o => o.status === '待支付');
  }
  if (currentStatus.value === 'paid') {
    return orderList.value.filter(o => o.status === '已支付');
  }
  return orderList.value;
});

const isAllSelected = computed(() => {
  const paidOrders = filteredOrders.value.filter(o => o.status === '已支付' && o.planType !== 'free');
  return paidOrders.length > 0 && paidOrders.every(o => selectedOrderIds.value.includes(o.id));
});

const selectedOrders = computed(() => {
  return orderList.value.filter(o => selectedOrderIds.value.includes(o.id) && o.status === '已支付' && o.planType !== 'free');
});

const totalSelectedAmount = computed(() => {
  const total = selectedOrders.value.reduce((sum, o) => {
    if (o.planType === 'free') return sum;
    const amount = parseFloat(o.amount.replace(/,/g, ''));
    return sum + (isNaN(amount) ? 0 : amount);
  }, 0);
  return total.toLocaleString('zh-CN');
});

const isOrderSelected = (id: number) => selectedOrderIds.value.includes(id);

const toggleOrder = (id: number) => {
  const idx = selectedOrderIds.value.indexOf(id);
  if (idx > -1) {
    selectedOrderIds.value.splice(idx, 1);
  } else {
    const order = orderList.value.find(o => o.id === id);
    if (order && order.status === '已支付' && order.planType !== 'free') {
      selectedOrderIds.value.push(id);
    }
  }
};

const toggleSelectAll = () => {
  const paidOrders = filteredOrders.value.filter(o => o.status === '已支付' && o.planType !== 'free');
  if (isAllSelected.value) {
    selectedOrderIds.value = [];
  } else {
    selectedOrderIds.value = paidOrders.map(o => o.id);
  }
};

const payOrder = (order: (typeof orderList.value)[number]) => {
  if (loadingPay.value) return;
  currentOrder.value = order;
  showPaymentModal.value = true;
};

const closePaymentModal = () => {
  showPaymentModal.value = false;
  currentOrder.value = null;
};

const confirmPayment = async () => {
  if (!currentOrder.value || loadingConfirmPayment.value) return;
  loadingConfirmPayment.value = true;

  await new Promise(resolve => setTimeout(resolve, 1000));

  updateOrder(currentOrder.value.id, '已支付');

  const quotaAmount = currentOrder.value.planType === 'single' ? 1 : currentOrder.value.planType === 'free' ? 3 : 50;
  const type = currentOrder.value.planType as 'single' | 'enterprise' | 'free';
  addQuota(quotaAmount, type);

  toast.success('支付成功，订单状态已更新为已支付，额度已到账。');

  loadingConfirmPayment.value = false;
  closePaymentModal();
};

const openInvoiceModal = async () => {
  if (!selectedOrderIds.value.length || loadingOpenInvoice.value) return;

  loadingOpenInvoice.value = true;
  await new Promise(resolve => setTimeout(resolve, 500));

  if (user.value?.company) {
    invoiceForm.title = user.value.company;
  }

  showInvoiceModal.value = true;
  loadingOpenInvoice.value = false;
};

const openInvoiceForSingle = (order: (typeof orderList.value)[number]) => {
  selectedOrderIds.value = [order.id];
  invoiceMode.value = 'separate';
  openInvoiceModal();
};

const submitInvoice = async () => {
  if (!selectedOrderIds.value.length || loadingSubmitInvoice.value) {
    return;
  }

  if (!invoiceForm.title || !invoiceForm.taxId || !invoiceForm.email) {
    toast.error('请完善发票抬头、税号和接收邮箱信息');
    return;
  }

  loadingSubmitInvoice.value = true;
  await new Promise(resolve => setTimeout(resolve, 1000));

  const orders = selectedOrders.value;

  if (!orders.length) {
    toast.error('请选择至少一笔已支付订单');
    loadingSubmitInvoice.value = false;
    return;
  }

  if (invoiceMode.value === 'merge') {
    const total = orders
      .reduce((sum, o) => {
        const amount = parseFloat(o.amount.replace(/,/g, ''));
        return sum + (isNaN(amount) ? 0 : amount);
      }, 0)
      .toLocaleString('zh-CN');

    addInvoiceRecord({
      date: new Date().toISOString().split('T')[0],
      title: invoiceForm.title,
      amount: total,
      status: '待开票',
      type: 'enterprise',
    });
  } else {
    orders.forEach(o => {
      addInvoiceRecord({
        date: new Date().toISOString().split('T')[0],
        title: invoiceForm.title,
        amount: o.amount,
        status: '待开票',
        type: o.planType === 'single' ? 'single' : 'enterprise',
      });
    });
  }

  selectedOrderIds.value = [];

  invoiceForm.title = '';
  invoiceForm.taxId = '';
  invoiceForm.email = '';
  invoiceForm.type = 'general';
  invoiceForm.address = '';
  invoiceForm.phone = '';
  invoiceForm.bank = '';
  invoiceForm.account = '';

  showInvoiceModal.value = false;
  toast.success('发票申请已提交，请耐心等待审核。');
  loadingSubmitInvoice.value = false;
};
</script>
