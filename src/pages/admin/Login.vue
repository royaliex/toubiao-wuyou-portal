<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
    </div>

    <div class="relative w-full max-w-md">
      <div class="bg-white rounded-2xl shadow-2xl p-8">
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mb-4 shadow-lg">
            <Shield class="w-8 h-8 text-white" />
          </div>
          <h1 class="text-2xl font-black text-slate-900 mb-2">后台管理系统</h1>
          <p class="text-sm text-slate-500">投标无忧管理平台</p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-2">账号</label>
            <input 
              v-model="username" 
              type="text" 
              class="w-full px-4 py-3 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
              placeholder="请输入管理员账号"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-bold text-slate-700 mb-2">密码</label>
            <input 
              v-model="password" 
              type="password" 
              class="w-full px-4 py-3 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
              placeholder="请输入密码"
              required
            />
          </div>

          <div v-if="errorMessage" class="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg">
            {{ errorMessage }}
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-lg hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ loading ? '登录中...' : '登录' }}
          </button>
        </form>

        <div class="mt-6 pt-6 border-t border-slate-100 text-center text-sm text-slate-500">
          <p>默认账号: admin / 密码: admin123</p>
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
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { Shield } from 'lucide-vue-next';
import SliderCaptcha from '../../components/ui/SliderCaptcha.vue';
import SMSVerifyModal from '../../components/ui/SMSVerifyModal.vue';
import { useAdmin } from '../../composables/useAdmin';

const router = useRouter();
const { login } = useAdmin();

const username = ref('');
const password = ref('');
const loading = ref(false);
const errorMessage = ref('');
const captchaVisible = ref(false);
const smsVerifyVisible = ref(false);
const userPhone = ref('13800138000'); // 实际应从用户信息获取

// 显示滑动验证码
const showCaptcha = () => {
  if (!username.value || !password.value) {
    errorMessage.value = '请输入账号和密码';
    return;
  }
  errorMessage.value = '';
  captchaVisible.value = true;
};

// 关闭滑动验证码
const closeCaptcha = () => {
  captchaVisible.value = false;
};

// 处理滑动验证码成功
const handleCaptchaSuccess = () => {
  captchaVisible.value = false;
  // 显示短信验证弹窗
  smsVerifyVisible.value = true;
};

// 执行登录
const executeLogin = async () => {
  errorMessage.value = '';
  loading.value = true;

  try {
    const success = await login(username.value, password.value);

    if (success) {
      router.push('/admin/dashboard');
    } else {
      errorMessage.value = '账号或密码错误';
    }
  } catch (error) {
    errorMessage.value = '登录失败，请重试';
  } finally {
    loading.value = false;
  }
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

const handleLogin = () => {
  showCaptcha();
};
</script>
