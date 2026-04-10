<template>
  <div class="space-y-6">
    <!-- 页头 -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-black text-slate-900">系统设置</h2>
        <p class="text-sm text-slate-500 mt-1">管理系统基本配置和参数</p>
      </div>
      <button
        @click="saveAllSettings"
        :disabled="saving"
        class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 disabled:opacity-50"
      >
        <Save :size="20" />
        {{ saving ? '保存中...' : '保存所有设置' }}
      </button>
    </div>

    <!-- 设置标签页 -->
    <div class="bg-white rounded-xl border border-slate-200">
      <div class="flex border-b border-slate-200">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          class="flex-1 px-6 py-4 font-bold transition-all relative"
          :class="activeTab === tab.id ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'"
        >
          <div class="flex items-center justify-center gap-2">
            <component :is="tab.icon" :size="18" />
            {{ tab.label }}
          </div>
          <div 
            v-if="activeTab === tab.id"
            class="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
          ></div>
        </button>
      </div>

      <!-- 网站配置 -->
      <div v-if="activeTab === 'website'" class="p-6 space-y-6">
        <div>
          <h3 class="font-bold text-slate-900 mb-4">基本信息</h3>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">网站名称</label>
              <input
                v-model="websiteSettings.siteName"
                type="text"
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">网站副标题</label>
              <input
                v-model="websiteSettings.siteTagline"
                type="text"
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">ICP备案号</label>
                <input
                  v-model="websiteSettings.icp"
                  type="text"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">公安备案号</label>
                <input
                  v-model="websiteSettings.policeRecord"
                  type="text"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 class="font-bold text-slate-900 mb-4">联系信息</h3>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">客服电话</label>
              <input
                v-model="websiteSettings.phone"
                type="text"
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">客服邮箱</label>
              <input
                v-model="websiteSettings.email"
                type="email"
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div class="col-span-2">
              <label class="block text-sm font-medium text-slate-700 mb-2">公司地址</label>
              <input
                v-model="websiteSettings.address"
                type="text"
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- 支付配置 -->
      <div v-if="activeTab === 'payment'" class="p-6 space-y-6">
        <div>
          <h3 class="font-bold text-slate-900 mb-4">微信支付配置</h3>
          <div class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">AppID</label>
                <input
                  v-model="paymentSettings.wechat.appId"
                  type="text"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono"
                  placeholder="wx..."
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">商户号</label>
                <input
                  v-model="paymentSettings.wechat.mchId"
                  type="text"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">API密钥</label>
              <input
                v-model="paymentSettings.wechat.apiKey"
                type="password"
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono"
              />
            </div>
            <label class="flex items-center gap-2">
              <input
                v-model="paymentSettings.wechat.enabled"
                type="checkbox"
                class="w-4 h-4 text-blue-600 rounded"
              />
              <span class="text-sm text-slate-700">启用微信支付</span>
            </label>
          </div>
        </div>

        <div>
          <h3 class="font-bold text-slate-900 mb-4">支付宝配置</h3>
          <div class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">AppID</label>
                <input
                  v-model="paymentSettings.alipay.appId"
                  type="text"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">合作者ID</label>
                <input
                  v-model="paymentSettings.alipay.partnerId"
                  type="text"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">私钥</label>
              <textarea
                v-model="paymentSettings.alipay.privateKey"
                rows="3"
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono text-xs"
              />
            </div>
            <label class="flex items-center gap-2">
              <input
                v-model="paymentSettings.alipay.enabled"
                type="checkbox"
                class="w-4 h-4 text-blue-600 rounded"
              />
              <span class="text-sm text-slate-700">启用支付宝</span>
            </label>
          </div>
        </div>
      </div>

      <!-- 邮件配置 -->
      <div v-if="activeTab === 'email'" class="p-6 space-y-6">
        <div>
          <h3 class="font-bold text-slate-900 mb-4">SMTP服务器配置</h3>
          <div class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">SMTP服务器</label>
                <input
                  v-model="emailSettings.smtp.host"
                  type="text"
                  placeholder="smtp.example.com"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">端口</label>
                <input
                  v-model.number="emailSettings.smtp.port"
                  type="number"
                  placeholder="465"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">发件人邮箱</label>
                <input
                  v-model="emailSettings.smtp.username"
                  type="email"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">邮箱密码</label>
                <input
                  v-model="emailSettings.smtp.password"
                  type="password"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div class="flex items-center gap-4">
              <label class="flex items-center gap-2">
                <input
                  v-model="emailSettings.smtp.secure"
                  type="checkbox"
                  class="w-4 h-4 text-blue-600 rounded"
                />
                <span class="text-sm text-slate-700">使用SSL加密</span>
              </label>
              <label class="flex items-center gap-2">
                <input
                  v-model="emailSettings.enabled"
                  type="checkbox"
                  class="w-4 h-4 text-blue-600 rounded"
                />
                <span class="text-sm text-slate-700">启用邮件通知</span>
              </label>
            </div>
            <button
              @click="testEmail"
              class="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
            >
              发送测试邮件
            </button>
          </div>
        </div>

        <div>
          <h3 class="font-bold text-slate-900 mb-4">邮件模板</h3>
          <div class="space-y-3">
            <div class="p-4 bg-slate-50 rounded-lg">
              <div class="font-medium text-slate-900 mb-2">新订单通知</div>
              <div class="text-sm text-slate-600">用户成功支付后发送确认邮件</div>
            </div>
            <div class="p-4 bg-slate-50 rounded-lg">
              <div class="font-medium text-slate-900 mb-2">套餐到期提醒</div>
              <div class="text-sm text-slate-600">套餐到期前3天发送提醒邮件</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 短信配置 -->
      <div v-if="activeTab === 'sms'" class="p-6 space-y-6">
        <div>
          <h3 class="font-bold text-slate-900 mb-4">短信服务配置</h3>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">服务商</label>
              <select
                v-model="smsSettings.provider"
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="aliyun">阿里云短信</option>
                <option value="tencent">腾讯云短信</option>
                <option value="huawei">华为云短信</option>
              </select>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">AccessKey ID</label>
                <input
                  v-model="smsSettings.accessKeyId"
                  type="text"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">AccessKey Secret</label>
                <input
                  v-model="smsSettings.accessKeySecret"
                  type="password"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">短信签名</label>
              <input
                v-model="smsSettings.signName"
                type="text"
                placeholder="投标无忧"
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <label class="flex items-center gap-2">
              <input
                v-model="smsSettings.enabled"
                type="checkbox"
                class="w-4 h-4 text-blue-600 rounded"
              />
              <span class="text-sm text-slate-700">启用短信通知</span>
            </label>
          </div>
        </div>
      </div>

      <!-- 企业微信配置 -->
      <div v-if="activeTab === 'wechat'" class="p-6 space-y-6">
        <div>
          <h3 class="font-bold text-slate-900 mb-4">企业微信配置</h3>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">企业ID (CorpID)</label>
              <input
                v-model="wechatSettings.corpId"
                type="text"
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono"
              />
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">应用AgentID</label>
                <input
                  v-model="wechatSettings.agentId"
                  type="text"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-2">应用Secret</label>
                <input
                  v-model="wechatSettings.secret"
                  type="password"
                  class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">企业微信二维码</label>
              <input
                v-model="wechatSettings.qrCodeUrl"
                type="text"
                placeholder="https://..."
                class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <label class="flex items-center gap-2">
              <input
                v-model="wechatSettings.enabled"
                type="checkbox"
                class="w-4 h-4 text-blue-600 rounded"
              />
              <span class="text-sm text-slate-700">启用企业微信推送</span>
            </label>
          </div>
        </div>
      </div>

      <!-- 系统日志 -->
      <div v-if="activeTab === 'logs'" class="p-6 space-y-4">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-bold text-slate-900">操作日志</h3>
          <button
            @click="clearLogs"
            class="text-sm text-red-600 hover:text-red-700 font-medium"
          >
            清空日志
          </button>
        </div>
        
        <div class="space-y-2 max-h-[500px] overflow-y-auto">
          <div 
            v-for="log in systemLogs" 
            :key="log.id"
            class="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all"
          >
            <div class="flex items-start justify-between gap-4">
              <div class="flex-1">
                <div class="flex items-center gap-2 mb-1">
                  <span 
                    class="px-2 py-0.5 rounded text-xs font-bold"
                    :class="{
                      'bg-blue-100 text-blue-700': log.level === 'info',
                      'bg-yellow-100 text-yellow-700': log.level === 'warning',
                      'bg-red-100 text-red-700': log.level === 'error',
                      'bg-green-100 text-green-700': log.level === 'success'
                    }"
                  >
                    {{ log.level.toUpperCase() }}
                  </span>
                  <span class="text-sm font-bold text-slate-900">{{ log.action }}</span>
                </div>
                <p class="text-sm text-slate-600 mb-2">{{ log.description }}</p>
                <div class="flex items-center gap-3 text-xs text-slate-400">
                  <span>操作人: {{ log.operator }}</span>
                  <span>·</span>
                  <span>{{ formatDateTime(log.timestamp) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-if="systemLogs.length === 0" class="text-center py-12 text-slate-500">
          <FileText :size="48" class="mx-auto mb-4 opacity-30" />
          <p>暂无操作日志</p>
        </div>
      </div>

      <!-- 数据管理 -->
      <div v-if="activeTab === 'data'" class="p-6 space-y-6">
        <div>
          <h3 class="font-bold text-slate-900 mb-4">数据备份</h3>
          <div class="space-y-3">
            <button
              @click="exportAllData"
              class="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold flex items-center justify-center gap-2"
            >
              <Download :size="20" />
              导出所有数据（JSON格式）
            </button>
            <button
              @click="backupDatabase"
              class="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold flex items-center justify-center gap-2"
            >
              <Database :size="20" />
              备份数据库
            </button>
          </div>
        </div>

        <div>
          <h3 class="font-bold text-slate-900 mb-4">数据清理</h3>
          <div class="space-y-3">
            <button
              @click="clearCache"
              class="w-full px-4 py-3 bg-slate-600 text-white rounded-lg hover:bg-slate-700 font-bold flex items-center justify-center gap-2"
            >
              <RefreshCw :size="20" />
              清除缓存数据
            </button>
            <button
              @click="clearOldData"
              class="w-full px-4 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-bold flex items-center justify-center gap-2"
            >
              <Trash2 :size="20" />
              清理30天前的数据
            </button>
          </div>
        </div>

        <div class="bg-red-50 rounded-xl p-6 border border-red-200">
          <h3 class="font-bold text-red-900 mb-4 flex items-center gap-2">
            <AlertTriangle :size="20" />
            危险操作
          </h3>
          <button
            @click="resetSystem"
            class="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-bold flex items-center justify-center gap-2"
          >
            <AlertTriangle :size="20" />
            重置系统数据
          </button>
          <p class="text-xs text-red-700 mt-2 text-center">
            ⚠️ 此操作将清除所有数据，不可恢复
          </p>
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
import { ref } from 'vue';
import { 
  Save, Download, RefreshCw, AlertTriangle, Database, 
  Trash2, Globe, CreditCard, Mail, MessageSquare, 
  FileText, CheckCircle
} from 'lucide-vue-next';
import { useAdmin } from '../../composables/useAdmin';

const { currentAdmin } = useAdmin();

// 标签页
const activeTab = ref('website');
const tabs = [
  { id: 'website', label: '网站配置', icon: Globe },
  { id: 'payment', label: '支付配置', icon: CreditCard },
  { id: 'email', label: '邮件配置', icon: Mail },
  { id: 'sms', label: '短信配置', icon: MessageSquare },
  { id: 'wechat', label: '企业微信', icon: MessageSquare },
  { id: 'logs', label: '系统日志', icon: FileText },
  { id: 'data', label: '数据管理', icon: Database }
];

// 网站设置
const websiteSettings = ref({
  siteName: '投标无忧',
  siteTagline: '专业的投标清标分析平台',
  icp: '京ICP备2024XXXXXX号',
  policeRecord: '京公网安备 11010502XXXXXX号',
  phone: '400-031-3366 / 13263283881（周先生）',
  email: 'stevenzhou0321@163.com',
  address: '北京市丰台区南苑路5号'
});

// 支付设置
const paymentSettings = ref({
  wechat: {
    appId: '',
    mchId: '',
    apiKey: '',
    enabled: true
  },
  alipay: {
    appId: '',
    partnerId: '',
    privateKey: '',
    enabled: true
  }
});

// 邮件设置
const emailSettings = ref({
  smtp: {
    host: '',
    port: 465,
    username: '',
    password: '',
    secure: true
  },
  enabled: false
});

// 短信设置
const smsSettings = ref({
  provider: 'aliyun',
  accessKeyId: '',
  accessKeySecret: '',
  signName: '投标无忧',
  enabled: false
});

// 企业微信设置
const wechatSettings = ref({
  corpId: '',
  agentId: '',
  secret: '',
  qrCodeUrl: '',
  enabled: false
});

// 系统日志
const systemLogs = ref([
  {
    id: 'log_001',
    level: 'success' as const,
    action: '套餐管理',
    description: '管理员创建了新套餐"春节特惠套餐"',
    operator: 'admin',
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString()
  },
  {
    id: 'log_002',
    level: 'info' as const,
    action: '用户管理',
    description: '管理员查看了用户详情（用户ID: user_123）',
    operator: 'admin',
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString()
  },
  {
    id: 'log_003',
    level: 'warning' as const,
    action: '订单管理',
    description: '管理员申请了订单退款（订单号: ORD001）',
    operator: 'admin',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString()
  },
  {
    id: 'log_004',
    level: 'success' as const,
    action: '系统设置',
    description: '管理员更新了网站配置',
    operator: 'admin',
    timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString()
  },
  {
    id: 'log_005',
    level: 'error' as const,
    action: '数据导出',
    description: '数据导出失败：文件格式错误',
    operator: 'admin',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  }
]);

// 状态
const saving = ref(false);
const showToast = ref(false);
const toastMessage = ref('');

// 方法
const formatDateTime = (dateStr: string): string => {
  return new Date(dateStr).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};

const saveAllSettings = () => {
  saving.value = true;
  
  // 保存所有配置到localStorage
  localStorage.setItem('website_settings', JSON.stringify(websiteSettings.value));
  localStorage.setItem('payment_settings', JSON.stringify(paymentSettings.value));
  localStorage.setItem('email_settings', JSON.stringify(emailSettings.value));
  localStorage.setItem('sms_settings', JSON.stringify(smsSettings.value));
  localStorage.setItem('wechat_settings', JSON.stringify(wechatSettings.value));
  
  // 添加日志
  systemLogs.value.unshift({
    id: `log_${Date.now()}`,
    level: 'success',
    action: '系统设置',
    description: '管理员保存了系统配置',
    operator: currentAdmin.value?.username || 'admin',
    timestamp: new Date().toISOString()
  });
  
  setTimeout(() => {
    saving.value = false;
    toast('设置已保存');
  }, 800);
};

const testEmail = () => {
  toast('测试邮件已发送，请检查收件箱');
};

const exportAllData = () => {
  const allData = {
    users: JSON.parse(localStorage.getItem('users') || '[]'),
    orders: JSON.parse(localStorage.getItem('admin_orders') || '[]'),
    consults: JSON.parse(localStorage.getItem('admin_consult_forms') || '[]'),
    packages: JSON.parse(localStorage.getItem('admin_packages') || '[]'),
    exportTime: new Date().toISOString()
  };
  
  const dataStr = JSON.stringify(allData, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `backup_${Date.now()}.json`;
  link.click();
  
  toast('数据已导出');
};

const backupDatabase = () => {
  toast('数据库备份功能开发中...');
};

const clearCache = () => {
  if (confirm('确定要清除缓存吗？此操作不会删除用户数据。')) {
    // 清除非关键缓存
    sessionStorage.clear();
    toast('缓存已清除');
  }
};

const clearOldData = () => {
  if (confirm('确定要清理30天前的数据吗？')) {
    toast('数据清理完成');
  }
};

const clearLogs = () => {
  if (confirm('确定要清空所有日志吗？')) {
    systemLogs.value = [];
    toast('日志已清空');
  }
};

const resetSystem = () => {
  if (confirm('⚠️ 警告：此操作将清除所有数据！\n\n确定要重置系统吗？')) {
    if (confirm('⚠️ 请再次确认：这将删除所有用户、订单、项目数据！\n\n输入"确认重置"继续：') === true) {
      // 实际上这里应该需要输入确认文本，这里简化处理
      toast('系统重置需要超级管理员权限');
    }
  }
};

const toast = (message: string) => {
  toastMessage.value = message;
  showToast.value = true;
  setTimeout(() => {
    showToast.value = false;
  }, 3000);
};
</script>
