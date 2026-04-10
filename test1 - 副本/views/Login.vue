
<template>
  <div class="min-h-screen w-full flex items-center justify-center bg-tech-gradient relative overflow-hidden font-sans text-slate-900">
    
    <!-- Ambient Background -->
    <div class="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none"></div>
    <div class="absolute top-[-10%] left-[-10%] w-[620px] h-[620px] bg-tech-primary/15 rounded-full blur-[140px] animate-[pulse_8s_infinite]"></div>
    <div class="absolute bottom-[-10%] right-[-10%] w-[620px] h-[620px] bg-tech-secondary/12 rounded-full blur-[140px] animate-[pulse_10s_infinite_reverse]"></div>

    <!-- Login Card -->
    <div class="w-full max-w-md bg-white/95 backdrop-blur-xl border border-tech-border rounded-2xl shadow-[0_25px_60px_rgba(15,23,42,0.12)] overflow-hidden relative z-10 animate-fadeIn">
      
      <!-- Header -->
      <div class="p-8 pb-0 text-center">
        <div class="flex justify-center mb-4">
           <div class="w-14 h-14 rounded-xl bg-gradient-to-tr from-tech-primary to-blue-500 flex items-center justify-center shadow-lg shadow-tech-primary/30">
              <BrainCircuit :size="32" class="text-white" />
           </div>
        </div>
        <h1 class="text-2xl font-bold text-slate-900 tracking-wide">投标<span class="text-tech-primary">无忧</span></h1>
        <p class="text-slate-500 text-xs mt-2 uppercase tracking-widest">Intelligent Bidding System</p>
        <p class="text-slate-500 text-xs mt-3">北京中宏安科技发展有限公司</p>
      </div>

      <!-- Tabs -->
      <div class="flex justify-center gap-6 mt-8 border-b border-tech-border px-8">
         <button 
            @click="activeTab = 'WECHAT'" 
            class="pb-3 text-sm font-medium transition-all relative"
            :class="activeTab === 'WECHAT' ? 'text-tech-primary' : 'text-slate-500 hover:text-slate-700'"
         >
            微信扫码
            <div v-if="activeTab === 'WECHAT'" class="absolute bottom-0 left-0 w-full h-0.5 bg-tech-primary shadow-[0_0_8px_rgba(37,99,235,0.35)]"></div>
         </button>
         <button 
            @click="activeTab = 'PHONE'" 
            class="pb-3 text-sm font-medium transition-all relative"
            :class="activeTab === 'PHONE' ? 'text-tech-primary' : 'text-slate-500 hover:text-slate-700'"
         >
            手机验证码
            <div v-if="activeTab === 'PHONE'" class="absolute bottom-0 left-0 w-full h-0.5 bg-tech-primary shadow-[0_0_8px_rgba(37,99,235,0.35)]"></div>
         </button>
         <button 
            @click="activeTab = 'PASSWORD'" 
            class="pb-3 text-sm font-medium transition-all relative"
            :class="activeTab === 'PASSWORD' ? 'text-tech-primary' : 'text-slate-500 hover:text-slate-700'"
         >
            账号密码
            <div v-if="activeTab === 'PASSWORD'" class="absolute bottom-0 left-0 w-full h-0.5 bg-tech-primary shadow-[0_0_8px_rgba(37,99,235,0.35)]"></div>
         </button>
      </div>

      <!-- Content Area -->
      <div class="p-8 pt-6 min-h-[300px]">
         
         <!-- 1. WECHAT LOGIN -->
         <div v-if="activeTab === 'WECHAT'" class="flex flex-col items-center animate-fadeIn">
            <div class="w-48 h-48 bg-white p-2 rounded-lg mb-4 relative group cursor-pointer overflow-hidden">
               <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://example.com/login" class="w-full h-full opacity-90 group-hover:opacity-100 transition-opacity rounded-md" alt="QR Code" />
               <!-- Scan Overlay -->
               <div class="absolute inset-0 bg-slate-900/55 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                  <div class="text-white text-xs font-bold flex flex-col items-center gap-2">
                     <RefreshCw :size="24" class="text-tech-primary"/>
                     点击刷新二维码
                  </div>
               </div>
            </div>
            <p class="text-slate-500 text-xs">请使用微信扫一扫登录</p>
            <div class="mt-4 flex items-center gap-2 text-[10px] text-slate-600 bg-tech-primary/10 px-3 py-1.5 rounded-full border border-tech-primary/15">
               <CheckCircle2 :size="12" class="text-green-500"/> 安全认证中
            </div>
         </div>

         <!-- 2. PHONE LOGIN -->
         <div v-if="activeTab === 'PHONE'" class="space-y-5 animate-fadeIn">
            <div class="space-y-1">
               <div class="relative group">
                  <Smartphone :size="18" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-tech-primary transition-colors"/>
                  <input v-model="form.phone" type="text" placeholder="请输入手机号" class="w-full bg-white border border-tech-border rounded-lg pl-10 pr-4 py-3 text-sm text-slate-900 focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/20 outline-none transition-colors placeholder-slate-400"/>
               </div>
            </div>
            <div class="space-y-1">
               <div class="flex gap-3">
                  <div class="relative group flex-1">
                     <ShieldCheck :size="18" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-tech-primary transition-colors"/>
                     <input v-model="form.code" type="text" placeholder="验证码" class="w-full bg-white border border-tech-border rounded-lg pl-10 pr-4 py-3 text-sm text-slate-900 focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/20 outline-none transition-colors placeholder-slate-400"/>
                  </div>
                  <button 
                     @click="sendCode" 
                     :disabled="timer > 0"
                     class="px-4 rounded-lg border text-xs font-bold transition-all whitespace-nowrap min-w-[100px]"
                     :class="timer > 0 ? 'bg-slate-100 text-slate-400 border-tech-border cursor-not-allowed' : 'bg-tech-primary text-white border-tech-primary/20 hover:shadow-[0_10px_25px_rgba(37,99,235,0.25)]'"
                  >
                     {{ timer > 0 ? `${timer}s 后重发` : '获取验证码' }}
                  </button>
               </div>
            </div>
            <button @click="handleLogin" class="w-full bg-tech-primary hover:bg-blue-600 text-white font-bold py-3 rounded-lg shadow-[0_12px_30px_rgba(37,99,235,0.25)] transition-all active:scale-95 flex items-center justify-center gap-2 mt-2">
               登 录 <ArrowRight :size="16"/>
            </button>
         </div>

         <!-- 3. PASSWORD LOGIN -->
         <div v-if="activeTab === 'PASSWORD'" class="space-y-5 animate-fadeIn">
            <div class="space-y-1">
               <div class="relative group">
                  <User :size="18" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-tech-primary transition-colors"/>
                  <input v-model="form.username" type="text" placeholder="账号 / 邮箱" class="w-full bg-white border border-tech-border rounded-lg pl-10 pr-4 py-3 text-sm text-slate-900 focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/20 outline-none transition-colors placeholder-slate-400"/>
               </div>
            </div>
            <div class="space-y-1">
               <div class="relative group">
                  <Lock :size="18" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-tech-primary transition-colors"/>
                  <input :type="showPassword ? 'text' : 'password'" v-model="form.password" placeholder="密码" class="w-full bg-white border border-tech-border rounded-lg pl-10 pr-10 py-3 text-sm text-slate-900 focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/20 outline-none transition-colors placeholder-slate-400"/>
                  <button @click="showPassword = !showPassword" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800">
                     <component :is="showPassword ? Eye : EyeOff" :size="16"/>
                  </button>
               </div>
            </div>
            <button @click="handleLogin" class="w-full bg-tech-primary hover:bg-blue-600 text-white font-bold py-3 rounded-lg shadow-[0_12px_30px_rgba(37,99,235,0.25)] transition-all active:scale-95 flex items-center justify-center gap-2 mt-2">
               登 录 <ArrowRight :size="16"/>
            </button>
         </div>

         <!-- Footer Actions -->
         <div class="mt-6 flex justify-between items-center text-xs text-slate-500">
            <div class="flex items-center gap-2 cursor-pointer" @click="agreed = !agreed">
               <div 
                  class="w-3 h-3 rounded border flex items-center justify-center transition-colors"
                  :class="agreed ? 'bg-tech-primary border-tech-primary' : 'border-slate-300 hover:border-slate-400'"
               >
                  <CheckCircle2 v-if="agreed" :size="10" class="text-white"/>
               </div>
               <span>我已阅读并同意 <span class="text-tech-primary hover:text-blue-700 cursor-pointer underline" @click.stop>服务条款</span></span>
            </div>
            <span class="hover:text-tech-primary cursor-pointer transition-colors">忘记密码?</span>
         </div>

      </div>
    </div>
    
    <div class="absolute bottom-6 text-[10px] text-slate-500 font-mono">
       SECURED BY AI ENGINE v2.0 | © 2024 北京中宏安科技发展有限公司
    </div>

  </div>
</template>

<script setup>
import { ref, inject } from 'vue';
import { 
   BrainCircuit, RefreshCw, CheckCircle2, Smartphone, ShieldCheck, ArrowRight, User, Lock, Eye, EyeOff
} from '../components/Icons.js';

const emit = defineEmits(['login']);
const showToast = inject('showToast');

const activeTab = ref('WECHAT'); // WECHAT, PHONE, PASSWORD
const agreed = ref(false);
const showPassword = ref(false);
const timer = ref(0);

const form = ref({
   phone: '',
   code: '',
   username: '',
   password: ''
});

const sendCode = () => {
   if (!form.value.phone) {
      showToast('请输入手机号', '', 'warning');
      return;
   }
   if (timer.value > 0) return;
   
   showToast('验证码已发送', '测试验证码: 123456', 'success');
   timer.value = 60;
   const interval = setInterval(() => {
      timer.value--;
      if (timer.value <= 0) clearInterval(interval);
   }, 1000);
};

const handleLogin = () => {
   if (!agreed.value) {
      showToast('请先同意服务条款', '', 'warning');
      return;
   }

   if (activeTab.value === 'PHONE') {
      if (!form.value.phone || !form.value.code) {
         showToast('请填写完整信息', '', 'warning');
         return;
      }
      // 手机验证码登录暂时保持模拟
      showToast('登录中...', '正在验证身份', 'loading', 1000);
      setTimeout(() => {
         emit('login');
      }, 1000);
   } else if (activeTab.value === 'PASSWORD') {
      if (!form.value.username || !form.value.password) {
         showToast('请输入账号和密码', '', 'warning');
         return;
      }
      
      // 真实登录验证
      import('../userManager.js').then(({ validateLogin }) => {
         const result = validateLogin(form.value.username, form.value.password);
         if (result.success) {
            showToast('登录成功', '欢迎回来', 'success');
            setTimeout(() => {
               emit('login');
            }, 500);
         } else {
            showToast('登录失败', result.message || '用户名或密码错误', 'error');
         }
      });
   } else if (activeTab.value === 'WECHAT') {
      // 微信登录暂时保持模拟
      showToast('登录中...', '正在验证身份', 'loading', 1000);
      setTimeout(() => {
         emit('login');
      }, 1000);
   }
};
</script>
