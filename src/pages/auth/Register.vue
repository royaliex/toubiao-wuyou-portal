<template>
  <div class="min-h-screen hero-gradient flex items-center justify-center p-4">
    <div class="glass-card rounded-2xl w-full max-w-md overflow-hidden relative">
      <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brandBlue to-cyan-400"></div>

      <div class="p-8">
        <div class="text-center mb-8">
          <h1 class="text-2xl font-black text-white mb-2">创建账号</h1>
          <p class="text-slate-400 text-sm">完成企业认证后赠送 5 次使用额度</p>
        </div>

        <form @submit.prevent="handleRegister" class="space-y-4">
          <div>
            <label class="block text-slate-400 text-xs mb-1">企业名称 (选填)</label>
            <div class="relative">
              <input type="text" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brandBlue transition-colors" placeholder="请输入企业名称" />
              <Building2 class="absolute right-3 top-3.5 w-4 h-4 text-slate-500" />
            </div>
          </div>
          <div>
            <label class="block text-slate-400 text-xs mb-1">手机号</label>
            <div class="relative">
              <input type="tel" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brandBlue transition-colors" placeholder="请输入手机号" />
              <Phone class="absolute right-3 top-3.5 w-4 h-4 text-slate-500" />
            </div>
          </div>
          <div>
            <label class="block text-slate-400 text-xs mb-1">验证码</label>
            <div class="flex space-x-2">
              <input type="text" class="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brandBlue transition-colors" placeholder="6位验证码" />
              <button type="button" class="px-4 py-3 bg-white/10 text-white rounded-lg text-sm hover:bg-white/20 transition-colors">获取验证码</button>
            </div>
          </div>
          <div>
            <label class="block text-slate-400 text-xs mb-1">设置密码</label>
            <div class="relative">
              <input type="password" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brandBlue transition-colors" placeholder="请输入密码" />
              <Lock class="absolute right-3 top-3.5 w-4 h-4 text-slate-500" />
            </div>
          </div>

          <div class="flex items-start mt-4">
             <input type="checkbox" class="mt-1 mr-2" />
             <p class="text-xs text-slate-400">
               我已阅读并同意 <a href="#" class="text-brandBlue-light">《服务协议》</a> 和 <a href="#" class="text-brandBlue-light">《隐私政策》</a>
             </p>
          </div>

          <Button variant="primary" class="w-full mt-4">立即注册</Button>
        </form>
      </div>

      <div class="bg-white/5 p-4 text-center">
        <p class="text-sm text-slate-400">
          已有账号? 
          <router-link to="/login" class="text-brandBlue-light hover:text-white font-bold ml-1">直接登录</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { Building2, Phone, Lock } from 'lucide-vue-next';
import Button from '../../components/ui/Button.vue';

const router = useRouter();

const handleRegister = () => {
  router.push('/login');
};
</script>

