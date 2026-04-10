<template>
  <div class="min-h-screen hero-gradient flex items-center justify-center p-4">
    <div class="glass-card rounded-2xl p-8 w-full max-w-md">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-black text-white mb-2">投标无忧</h1>
        <p class="text-slate-300 text-sm">先体检，再封标</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <div>
          <label class="block text-white text-sm font-medium mb-2">邮箱</label>
          <input
            v-model="email"
            type="email"
            required
            class="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brandBlue focus:border-transparent"
            placeholder="请输入邮箱"
          />
        </div>

        <div>
          <label class="block text-white text-sm font-medium mb-2">密码</label>
          <input
            v-model="password"
            type="password"
            required
            class="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brandBlue focus:border-transparent"
            placeholder="请输入密码"
          />
        </div>

        <div class="flex items-center justify-between text-sm">
          <label class="flex items-center text-slate-300">
            <input type="checkbox" class="mr-2" />
            记住我
          </label>
          <a href="#" class="text-brandBlue-light hover:text-brandBlue">忘记密码？</a>
        </div>

        <Button
          type="submit"
          variant="primary"
          class="w-full"
          :disabled="loading"
        >
          {{ loading ? '登录中...' : '登录' }}
        </Button>
      </form>

      <div class="mt-6 text-center">
        <p class="text-slate-400 text-sm">
          还没有账号？
          <router-link to="/" class="text-brandBlue-light hover:text-brandBlue font-medium">
            返回首页
          </router-link>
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
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUser } from '../composables/useUser';
import Button from '../components/ui/Button.vue';
import SliderCaptcha from '../components/ui/SliderCaptcha.vue';
import SMSVerifyModal from '../components/ui/SMSVerifyModal.vue';
import { useToast } from '../composables/useToast';

const router = useRouter();
const { login } = useUser();
const toast = useToast();

const email = ref('');
const password = ref('');
const loading = ref(false);

const captchaVisible = ref(false);
const smsVerifyVisible = ref(false);
const userPhone = ref('13800138000'); // 实际应从用户信息获取

const handleLogin = () => {
  if (loading.value) return;
  if (!email.value || !password.value) {
    toast.error('请输入邮箱和密码');
    return;
  }
  // 显示滑动验证码
  captchaVisible.value = true;
};

const closeCaptcha = () => {
  captchaVisible.value = false;
};

const handleCaptchaSuccess = () => {
  captchaVisible.value = false;
  // 显示短信验证弹窗
  smsVerifyVisible.value = true;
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

const executeLogin = async () => {
  loading.value = true;

  // Add 1 second delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  try {
    const success = await login(email.value, password.value);
    if (success) {
      router.push('/workbench');
    } else {
      toast.error('登录失败，请检查邮箱和密码');
    }
  } finally {
    loading.value = false;
  }
};
</script>

