<template>
  <div class="min-h-screen hero-gradient flex items-center justify-center p-4">
    <div class="glass-card rounded-2xl w-full max-w-md overflow-hidden relative">
      <!-- Decor -->
      <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brandBlue to-cyan-400"></div>

      <div class="p-8">
        <div class="text-center mb-8">
          <h1 class="text-2xl font-black text-white mb-2">欢迎回来</h1>
          <p class="text-slate-400 text-sm">登录投标无忧，开启智能中标之旅</p>
        </div>

        <!-- Login Methods Tabs -->
        <div class="flex border-b border-white/10 mb-6">
          <button 
            v-for="tab in tabs" 
            :key="tab.id"
            @click="currentTab = tab.id"
            :class="['flex-1 pb-3 text-sm font-medium transition-colors relative', currentTab === tab.id ? 'text-white' : 'text-slate-500 hover:text-slate-300']"
          >
            {{ tab.name }}
            <div v-if="currentTab === tab.id" class="absolute bottom-0 left-0 w-full h-0.5 bg-brandBlue"></div>
          </button>
        </div>

        <!-- Wechat Login -->
        <div v-if="currentTab === 'wechat'" class="text-center py-4">
          <div class="w-48 h-48 bg-white rounded-lg mx-auto mb-4 flex items-center justify-center cursor-pointer overflow-hidden" @click="handleLogin('wechat')">
             <img src="/images/qrcode/wechat-login.png" alt="微信登录二维码" class="w-full h-full object-contain" @error="($event.target as HTMLImageElement).style.display='none'" />
             <QrCode class="w-32 h-32 text-slate-800" />
          </div>
          <p class="text-sm text-slate-400">请使用微信扫描二维码登录 (点击模拟登录)</p>
        </div>

        <!-- Phone Login -->
        <form v-if="currentTab === 'phone'" @submit.prevent="handleLogin('phone')" class="space-y-4">
          <div>
            <label class="block text-slate-400 text-xs mb-1">手机号</label>
            <div class="relative">
              <input v-model="form.phone" type="tel" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brandBlue transition-colors" placeholder="请输入手机号" />
              <Phone class="absolute right-3 top-3.5 w-4 h-4 text-slate-500" />
            </div>
          </div>
          <div>
            <label class="block text-slate-400 text-xs mb-1">验证码</label>
            <div class="flex space-x-2">
              <input type="text" class="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brandBlue transition-colors" placeholder="6位验证码" />
              <button
                type="button"
                @click="sendSMSCode"
                :disabled="smsCountdown > 0"
                class="px-4 py-3 bg-white/10 text-white rounded-lg text-sm hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ smsCountdown > 0 ? `${smsCountdown}s` : '获取验证码' }}
              </button>
            </div>
          </div>
          <Button variant="primary" class="w-full mt-4" :disabled="loading">登录</Button>
        </form>

        <!-- Password Login -->
        <form v-if="currentTab === 'password'" @submit.prevent="handleLogin('password')" class="space-y-4">
          <div>
            <label class="block text-slate-400 text-xs mb-1">账号/邮箱</label>
            <div class="relative">
              <input v-model="form.email" type="text" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brandBlue transition-colors" placeholder="体验账号输入 'free' 模拟体验版" />
              <User class="absolute right-3 top-3.5 w-4 h-4 text-slate-500" />
            </div>
          </div>
          <div>
            <label class="block text-slate-400 text-xs mb-1">密码</label>
            <div class="relative">
              <input v-model="form.password" type="password" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brandBlue transition-colors" placeholder="任意密码" />
              <Lock class="absolute right-3 top-3.5 w-4 h-4 text-slate-500" />
            </div>
          </div>
          <div class="flex justify-between items-center text-xs">
             <label class="flex items-center text-slate-400 cursor-pointer">
               <input type="checkbox" class="mr-2" /> 记住我
             </label>
             <a href="#" class="text-brandBlue-light hover:underline">忘记密码?</a>
          </div>
          <Button variant="primary" class="w-full mt-4" :disabled="loading">登录</Button>
        </form>
      </div>

      <div class="bg-white/5 p-4 text-center">
        <p class="text-sm text-slate-400">
          还没有账号?
          <router-link to="/register" class="text-brandBlue-light hover:text-white font-bold ml-1">立即免费注册</router-link>
        </p>
      </div>
    </div>
  </div>

  <!-- 滑动验证码弹窗 -->
  <SliderCaptcha
    :visible="captchaVisible"
    :is-modal="true"
    @success="handleCaptchaSuccess"
    @close="closeCaptcha"
  />

  <!-- 短信验证弹窗 -->
  <SMSVerifyModal
    :visible="smsVerifyVisible"
    :phone="userPhone"
    @success="handleSMSVerifySuccess"
    @close="closeSMSVerify"
  />
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { QrCode, Phone, User, Lock } from 'lucide-vue-next';
import Button from '../../components/ui/Button.vue';
import SliderCaptcha from '../../components/ui/SliderCaptcha.vue';
import SMSVerifyModal from '../../components/ui/SMSVerifyModal.vue';
import { useUser } from '../../composables/useUser';

const router = useRouter();
const { login } = useUser();

const currentTab = ref('wechat');
const loading = ref(false);
const form = reactive({
  phone: '',
  email: '',
  password: ''
});

// 验证码状态
const smsCountdown = ref(0);
const captchaVisible = ref(false);
const smsVerifyVisible = ref(false);
const captchaMode = ref<'sms' | 'login'>('sms');
const pendingLoginType = ref<string>('');

// 用户手机号（实际应从用户信息或后端获取）
const userPhone = ref('13800138000');

const tabs = [
  { id: 'wechat', name: '微信扫码' },
  { id: 'phone', name: '手机验证码' },
  { id: 'password', name: '账号密码' },
];

// 发送验证码
const sendSMSCode = () => {
  if (smsCountdown.value > 0) return;
  if (!form.phone) {
    alert('请输入手机号');
    return;
  }
  // 显示滑动验证码
  captchaMode.value = 'sms';
  captchaVisible.value = true;
};

// 处理滑动验证码验证成功
const handleCaptchaSuccess = () => {
  if (captchaMode.value === 'sms') {
    // 开始倒计时
    smsCountdown.value = 20;
    const timer = setInterval(() => {
      smsCountdown.value--;
      if (smsCountdown.value <= 0) {
        clearInterval(timer);
      }
    }, 1000);
    // 模拟发送验证码
    alert('验证码已发送：123456');
    captchaVisible.value = false;
  } else {
    // 账号密码登录：滑动验证通过后，显示短信验证
    captchaVisible.value = false;
    // 显示短信验证弹窗（自动获取验证码）
    smsVerifyVisible.value = true;
  }
};

// 执行登录
const executeLogin = async () => {
  loading.value = true;
  try {
    const email = currentTab.value === 'password' ? form.email : (currentTab.value === 'wechat' ? 'admin@company.com' : 'test@phone.com');
    await login(email, 'password');
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  } finally {
    loading.value = false;
  }
};

// 登录按钮点击
const handleLogin = async (type: string) => {
  if (type === 'phone') {
    // 手机验证码登录也需要先验证
    captchaMode.value = 'login';
    captchaVisible.value = true;
  } else if (type === 'password') {
    // 账号密码登录需要先验证
    captchaMode.value = 'login';
    captchaVisible.value = true;
  } else {
    // 微信登录直接执行
    await executeLogin();
  }
};

// 关闭验证码弹窗
const closeCaptcha = () => {
  captchaVisible.value = false;
};

// 短信验证成功
const handleSMSVerifySuccess = () => {
  smsVerifyVisible.value = false;
  // 执行实际登录
  executeLogin();
};

// 关闭短信验证弹窗
const closeSMSVerify = () => {
  smsVerifyVisible.value = false;
};
</script>
