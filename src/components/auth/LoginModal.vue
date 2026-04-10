<template>
  <div v-if="isOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
    <!-- Backdrop -->
    <div 
      class="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300" 
      @click="closeLogin"
    ></div>

    <!-- Modal Panel -->
    <div class="relative w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-0 text-left align-middle shadow-xl transition-all border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
      <!-- Header Background -->
      <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brandBlue to-cyan-400"></div>
      <button @click="closeLogin" class="absolute top-4 right-4 text-slate-400 hover:text-slate-600 z-10">
        <X class="w-5 h-5" />
      </button>

      <div class="p-8">
        <div class="text-center mb-8">
          <h3 class="text-2xl font-black text-slate-900 mb-2">欢迎回来</h3>
          <p class="text-slate-500 text-sm">登录投标无忧，开启智能中标之旅</p>
        </div>

        <!-- Tabs -->
        <div v-if="currentTab !== 'register'" class="flex border-b border-slate-200 mb-6">
          <button 
            v-for="tab in tabs" 
            :key="tab.id"
            @click="currentTab = tab.id"
            :class="['flex-1 pb-3 text-sm font-medium transition-colors relative', currentTab === tab.id ? 'text-brandBlue font-bold' : 'text-slate-500 hover:text-slate-700']"
          >
            {{ tab.name }}
            <div v-if="currentTab === tab.id" class="absolute bottom-0 left-0 w-full h-0.5 bg-brandBlue"></div>
          </button>
        </div>

        <!-- Wechat -->
        <div v-if="currentTab === 'wechat'" class="text-center py-4">
          <div class="w-40 h-40 bg-white border border-slate-200 rounded-lg mx-auto mb-4 flex items-center justify-center cursor-pointer hover:shadow-lg transition-shadow overflow-hidden" @click="handleLogin('wechat')">
             <img src="/images/qrcode/wechat-login.png" alt="微信登录二维码" class="w-full h-full object-contain" @error="($event.target as HTMLImageElement).style.display='none'" />
             <QrCode class="w-24 h-24 text-slate-800" />
          </div>
          <p class="text-sm text-slate-500">请使用微信扫描二维码登录<br/><span class="text-xs text-brandBlue/80 cursor-pointer hover:text-brandBlue" @click="handleLogin('wechat')">(点击二维码模拟登录)</span></p>
        </div>

        <!-- Phone -->
        <form v-if="currentTab === 'phone'" @submit.prevent="handleLogin('phone')" class="space-y-4">
          <div>
            <label class="block text-slate-500 text-xs mb-1">手机号</label>
            <div class="relative">
              <input v-model="form.phone" type="tel" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brandBlue focus:bg-white transition-colors" placeholder="请输入手机号" />
              <Phone class="absolute right-3 top-3.5 w-4 h-4 text-slate-400" />
            </div>
          </div>
          <div>
            <label class="block text-slate-500 text-xs mb-1">验证码</label>
            <div class="flex space-x-2">
              <input v-model="form.verifyCode" type="text" class="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brandBlue focus:bg-white transition-colors" placeholder="6位验证码" />
              <button
                type="button"
                @click="sendLoginSMS"
                :disabled="smsCountdown > 0"
                class="px-4 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
                :class="smsCountdown > 0 ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
              >
                {{ smsCountdown > 0 ? `${smsCountdown}s` : '获取验证码' }}
              </button>
            </div>
          </div>
          <Button variant="primary" class="w-full mt-4" :disabled="loading">登录</Button>
        </form>

        <!-- Password -->
        <form v-if="currentTab === 'password'" @submit.prevent="handleLogin('password')" class="space-y-4">
          <div>
            <label class="block text-slate-500 text-xs mb-1">账号/邮箱</label>
            <div class="relative">
              <input v-model="form.email" type="text" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brandBlue focus:bg-white transition-colors" placeholder="体验账号输入 'free'" />
              <User class="absolute right-3 top-3.5 w-4 h-4 text-slate-400" />
            </div>
          </div>
          <div>
            <label class="block text-slate-500 text-xs mb-1">密码</label>
            <div class="relative">
              <input v-model="form.password" type="password" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brandBlue focus:bg-white transition-colors" placeholder="任意密码" />
              <Lock class="absolute right-3 top-3.5 w-4 h-4 text-slate-400" />
            </div>
          </div>
          <Button variant="primary" class="w-full mt-4" :disabled="loading">登录</Button>
        </form>

        <!-- Register (New) -->
        <form v-if="currentTab === 'register'" @submit.prevent="handleRegister" class="space-y-4">
          <div>
             <h4 class="text-slate-900 text-lg font-bold mb-4 text-center">注册新账号</h4>
          </div>
          
          <!-- 手机号 -->
          <div>
            <label class="block text-slate-500 text-xs mb-1">手机号 <span class="text-red-500">*</span></label>
            <div class="relative">
              <input v-model="registerForm.phone" type="tel" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brandBlue focus:bg-white transition-colors" placeholder="请输入手机号" />
              <Phone class="absolute right-3 top-3.5 w-4 h-4 text-slate-400" />
            </div>
          </div>
          
          <!-- 验证码 -->
          <div>
            <label class="block text-slate-500 text-xs mb-1">验证码 <span class="text-red-500">*</span></label>
            <div class="flex space-x-2">
              <input v-model="registerForm.verifyCode" type="text" maxlength="6" class="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brandBlue focus:bg-white transition-colors" placeholder="6位验证码" />
              <button
                type="button"
                @click="sendRegisterSMS"
                :disabled="registerSmsCountdown > 0 || loadingSMS"
                class="px-4 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
                :class="registerSmsCountdown > 0 || loadingSMS ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
              >
                {{ loadingSMS ? '发送中...' : registerSmsCountdown > 0 ? `${registerSmsCountdown}s` : '获取验证码' }}
              </button>
            </div>
          </div>
          
          <!-- 公司名称 -->
          <div>
            <label class="block text-slate-500 text-xs mb-1">公司名称 <span class="text-red-500">*</span></label>
            <div class="relative">
              <input v-model="registerForm.company" type="text" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brandBlue focus:bg-white transition-colors" placeholder="请输入公司全称" />
              <Building2 class="absolute right-3 top-3.5 w-4 h-4 text-slate-400" />
            </div>
          </div>
          
          <!-- 服务协议 -->
          <div class="flex items-start mt-4">
             <input type="checkbox" v-model="registerForm.agreed" class="mt-1 mr-2" />
             <p class="text-xs text-slate-500">
               我已阅读并同意 <a href="#" class="text-brandBlue hover:underline">《服务协议》</a> 和 <a href="#" class="text-brandBlue hover:underline">《隐私政策》</a>
             </p>
          </div>
          
          <Button variant="primary" class="w-full mt-4" :disabled="loading || !canRegister">立即注册</Button>
          <div class="mt-4 text-center">
             <button type="button" @click="currentTab = 'wechat'" class="text-sm text-slate-500 hover:text-slate-700">
                已有账号? <span class="text-brandBlue font-bold">直接登录</span>
             </button>
          </div>
        </form>

        <!-- Footer -->
        <div v-if="currentTab !== 'register'" class="mt-6 text-center">
          <p class="text-sm text-slate-500">
            还没有账号?
            <button type="button" @click="currentTab = 'register'" class="text-brandBlue font-bold ml-1 hover:underline">立即免费注册</button>
          </p>
        </div>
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
import { ref, reactive, computed } from 'vue';
import { useRouter } from 'vue-router';
import { QrCode, Phone, User, Lock, X, Building2 } from 'lucide-vue-next';
import Button from '../ui/Button.vue';
import SliderCaptcha from '../ui/SliderCaptcha.vue';
import SMSVerifyModal from '../ui/SMSVerifyModal.vue';
import { useUser } from '../../composables/useUser';
import { useToast } from '../../composables/useToast';

const router = useRouter();
const { isLoginOpen, closeLogin, login, user, syncUser, openDiscountModal } = useUser();
const toast = useToast();

// Alias for template readability
const isOpen = isLoginOpen;

const currentTab = ref('wechat'); // 'wechat' | 'phone' | 'password' | 'register' (new)
const loading = ref(false);
const loadingSMS = ref(false);
const smsCountdown = ref(0);
const registerSmsCountdown = ref(0);

const form = reactive({
  phone: '',
  email: '',
  password: '',
  verifyCode: '',
  // Register fields
  confirmPassword: ''
});

const registerForm = reactive({
  phone: '',
  verifyCode: '',
  company: '',
  agreed: false
});

// Check if can register
const canRegister = computed(() => {
  return registerForm.phone &&
         registerForm.verifyCode &&
         registerForm.verifyCode.length === 6 &&
         registerForm.company &&
         registerForm.agreed;
});

const tabs = [
  { id: 'wechat', name: '微信扫码' },
  { id: 'phone', name: '手机验证码' },
  { id: 'password', name: '账号密码' },
];

// 滑动验证码相关状态
const captchaVisible = ref(false);
const captchaMode = ref<'sms' | 'login' | 'register_sms'>('sms');
const pendingPhone = ref('');

// 短信验证弹窗状态
const smsVerifyVisible = ref(false);
const userPhone = ref('13800138000'); // 实际应从用户信息获取

// 显示滑动验证码
const showCaptcha = (mode: 'sms' | 'login' | 'register_sms') => {
  captchaMode.value = mode;
  captchaVisible.value = true;
};

// 关闭滑动验证码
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

// 处理滑动验证码成功
const handleCaptchaSuccess = () => {
  if (captchaMode.value === 'sms') {
    // 手机登录 - 发送验证码
    startSMSCountdown();
    toast.info('验证码已发送，请查收短信（模拟：验证码为 123456）');
    captchaVisible.value = false;
  } else if (captchaMode.value === 'register_sms') {
    // 注册 - 发送验证码
    startRegisterSMSCountdown();
    toast.info('验证码已发送，请查收短信（模拟：验证码为 123456）');
    captchaVisible.value = false;
  } else if (captchaMode.value === 'login') {
    // 账号密码登录：滑动验证通过后，显示短信验证
    captchaVisible.value = false;
    smsVerifyVisible.value = true;
  }
};

// 开始登录验证码倒计时
const startSMSCountdown = () => {
  smsCountdown.value = 20;
  const timer = setInterval(() => {
    smsCountdown.value--;
    if (smsCountdown.value <= 0) {
      clearInterval(timer);
    }
  }, 1000);
};

// 开始注册验证码倒计时
const startRegisterSMSCountdown = () => {
  registerSmsCountdown.value = 20;
  const timer = setInterval(() => {
    registerSmsCountdown.value--;
    if (registerSmsCountdown.value <= 0) {
      clearInterval(timer);
    }
  }, 1000);
};

// 发送登录验证码
const sendLoginSMS = () => {
  if (smsCountdown.value > 0) return;
  if (!form.phone || !/^1[3-9]\d{9}$/.test(form.phone)) {
    toast.error('请输入正确的手机号码');
    return;
  }
  showCaptcha('sms');
};

// 发送注册验证码
const sendRegisterSMS = async () => {
  if (loadingSMS.value || registerSmsCountdown.value > 0) return;

  if (!registerForm.phone || !/^1[3-9]\d{9}$/.test(registerForm.phone)) {
    toast.error('请输入正确的手机号码');
    return;
  }

  loadingSMS.value = true;
  await new Promise(resolve => setTimeout(resolve, 500));
  loadingSMS.value = false;

  showCaptcha('register_sms');
};

const handleLogin = async (type: string) => {
  if (type === 'phone' || type === 'password') {
    // 需要滑动验证
    showCaptcha('login');
  } else {
    // 微信登录直接执行
    await executeLogin(type);
  }
};

// 执行登录
const executeLogin = async (type?: string) => {
  loading.value = true;
  try {
    const loginType = type || currentTab.value;
    const email = loginType === 'password' ? form.email : (loginType === 'wechat' ? 'admin@company.com' : 'test@phone.com');
    await login(email, 'password');
    closeLogin();
  } finally {
    loading.value = false;
  }
};


// Handle registration
const handleRegister = async () => {
  if (loading.value) return;

  // Validate
  if (!registerForm.phone || !/^1[3-9]\d{9}$/.test(registerForm.phone)) {
    toast.error('请输入正确的手机号码');
    return;
  }

  if (!registerForm.verifyCode || registerForm.verifyCode.length !== 6) {
    toast.error('请输入6位验证码');
    return;
  }

  if (registerForm.verifyCode !== '123456') {
    toast.error('验证码错误，请重新输入（模拟：正确验证码为 123456）');
    return;
  }

  if (!registerForm.company || registerForm.company.trim().length === 0) {
    toast.error('请输入公司名称');
    return;
  }

  if (!registerForm.agreed) {
    toast.error('请先阅读并同意服务协议和隐私政策');
    return;
  }

  loading.value = true;

  try {
    // Simulate registration API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Create user account with phone and company
    const email = `${registerForm.phone}@phone.com`;
    const success = await login(email, 'password', true); // isNewUser = true

    if (success) {
      // Update user with company info
      if (user.value) {
        user.value.company = registerForm.company;
        user.value.name = registerForm.phone; // Use phone as name initially
        syncUser();
      }

      toast.success('注册成功！');
      closeLogin();
      // 注册成功后弹出特惠套餐推荐弹窗（不可关闭）
      if (user.value && !user.value.hasPurchasedDiscountPackage) {
        setTimeout(() => {
          openDiscountModal({ canClose: false });
        }, 500);
      }
    } else {
      toast.error('注册失败，请重试');
    }
  } catch (error) {
    toast.error('注册失败，请重试');
  } finally {
    loading.value = false;
  }
};
</script>
