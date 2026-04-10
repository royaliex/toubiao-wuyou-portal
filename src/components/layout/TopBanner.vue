<template>
  <div
    v-if="shouldShowBanner"
    class="fixed top-0 left-0 right-0 z-[60] h-[90px] shadow-xl overflow-hidden"
  >
    <!-- 轮播容器 -->
    <div 
      class="relative w-full h-full transition-transform duration-500 ease-in-out flex"
      :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
    >
      <!-- 横幅1：AI编标功能即将上线 -->
      <div class="min-w-full h-full relative">
        <!-- 背景层 -->
        <div class="absolute inset-0 bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-600"></div>
        <div class="absolute inset-0 opacity-10 ai-pattern"></div>
        
        <!-- 装饰光晕 -->
        <div class="absolute -top-20 -left-20 w-80 h-80 bg-cyan-400/30 rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute -bottom-10 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"></div>
        
        <!-- 星光装饰 -->
        <div class="absolute top-6 left-[20%] w-2 h-2 bg-cyan-300 rounded-full animate-ping"></div>
        <div class="absolute bottom-6 left-[30%] w-3 h-3 bg-blue-200 rounded-full animate-pulse"></div>
        <div class="absolute top-8 right-[25%] w-2 h-2 bg-purple-300 rounded-full animate-ping"></div>

        <!-- 内容 -->
        <div class="relative h-full max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div class="flex items-center gap-6">
            <div class="hidden md:flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl shadow-lg transform hover:scale-110 transition-transform duration-300">
              <svg class="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div class="space-y-1">
              <div class="flex items-center gap-3">
                <h2 class="text-2xl md:text-3xl font-black text-white tracking-wide drop-shadow-lg flex items-center gap-2">
                  <span class="relative inline-block">
                    <span class="relative z-10 text-3xl md:text-4xl font-black bg-gradient-to-r from-yellow-300 via-cyan-300 to-yellow-300 bg-clip-text text-transparent animate-gradient-x drop-shadow-2xl">
                      全网最强
                    </span>
                    <span class="absolute inset-0 blur-lg bg-gradient-to-r from-yellow-300 via-cyan-300 to-yellow-300 opacity-50 animate-pulse"></span>
                  </span>
                  <span>AI 编标功能 · 即将上线</span>
                </h2>
                <span class="hidden sm:inline-block px-2.5 py-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 text-indigo-900 text-xs font-black rounded-full animate-bounce shadow-md">
                  敬请期待
                </span>
              </div>
              <p class="text-sm md:text-base text-blue-100 font-medium flex items-center gap-2">
                <svg class="w-4 h-4 text-cyan-300" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>智能分析 · 一键生成 · 精准匹配 · 扫码关注获取最新动态</span>
              </p>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <div class="hidden lg:block">
              <div class="relative">
                <img src="/images/qrcode/wechat-work.png" alt="企业微信" class="w-16 h-16 rounded-xl border-2 border-cyan-300 object-contain bg-white shadow-lg" />
                <div class="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center shadow-md">
                  <span class="text-[8px]">✨</span>
                </div>
              </div>
            </div>
            <div class="hidden lg:block text-right">
              <div class="text-xs text-blue-200 font-bold mb-0.5">扫码关注</div>
              <div class="text-[10px] text-cyan-200">获取上线通知</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 横幅2：限时特惠套餐（新用户专享）-->
      <div class="min-w-full h-full relative">
        <!-- 背景层 - 喜庆的红金渐变 -->
        <div class="absolute inset-0 bg-gradient-to-r from-red-700 via-red-600 to-orange-600"></div>
        <div class="absolute inset-0 opacity-10 festival-pattern"></div>
        
        <!-- 装饰光晕 -->
        <div class="absolute -top-20 -left-20 w-72 h-72 bg-yellow-400/30 rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute -bottom-10 right-0 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl"></div>
        
        <!-- 烟花装饰 -->
        <div class="absolute top-4 left-[15%] w-3 h-3 bg-yellow-300 rounded-full animate-ping"></div>
        <div class="absolute bottom-4 left-[25%] w-2 h-2 bg-yellow-200 rounded-full animate-pulse"></div>
        <div class="absolute top-6 right-[20%] w-2 h-2 bg-amber-300 rounded-full animate-ping"></div>

        <!-- 内容 -->
        <div class="relative h-full max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div class="flex items-center gap-6 cursor-pointer group" @click="handleNewSpringBannerClick">
            <div class="hidden md:flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-red-500 rounded-2xl shadow-lg transform group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-br from-yellow-300/50 to-transparent"></div>
              <div class="text-3xl relative z-10">🎊</div>
            </div>
            <div class="space-y-1">
              <div class="flex items-center gap-3">
                <h2 class="text-2xl md:text-3xl font-black text-white tracking-wide drop-shadow-lg flex items-center gap-2">
                  <span>🎊</span>
                  <span>新春特惠 · 新用户专享</span>
                </h2>
                <span class="hidden sm:inline-block px-2.5 py-0.5 bg-gradient-to-r from-yellow-400 to-amber-400 text-red-700 text-xs font-black rounded-full animate-bounce shadow-md border border-yellow-500">
                  限时1折
                </span>
                <span class="hidden sm:inline-block px-2.5 py-0.5 bg-gradient-to-r from-yellow-400 to-amber-400 text-red-700 text-xs font-black rounded-full shadow-md border border-yellow-500">
                  新人专属
                </span>
              </div>
              <p class="text-sm md:text-base text-yellow-100 font-medium flex items-center gap-2">
                <svg class="w-4 h-4 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>9.9元抢购10次项目额度 · 活动时间：3月2日-3月9日 · 新用户专享</span>
              </p>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <div class="hidden lg:flex flex-col items-end gap-0.5">
              <div class="text-sm text-yellow-200 line-through">原价 ¥99</div>
              <div class="text-3xl font-black text-yellow-400 drop-shadow-lg">¥9.9</div>
            </div>
            <button
              @click="handleNewSpringBannerClick"
              class="group/btn relative px-6 py-3 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-red-700 font-black text-base rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2 border-2 border-yellow-500"
            >
              <Zap class="w-5 h-5" />
              <span>立即抢购</span>
              <ChevronRight class="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              <div class="absolute -inset-1 bg-yellow-400/50 rounded-full blur-md opacity-50 group-hover/btn:opacity-75 transition-opacity -z-10"></div>
            </button>
          </div>
        </div>
      </div>

      <!-- 横幅3：新春推荐有礼 -->
      <div class="min-w-full h-full relative">
        <!-- 背景层 - 新春红色渐变 -->
        <div class="absolute inset-0 bg-gradient-to-r from-red-600 via-orange-500 to-red-600"></div>
        <div class="absolute inset-0 opacity-10 festival-pattern"></div>
        
        <!-- 装饰光晕 -->
        <div class="absolute -top-20 -left-20 w-80 h-80 bg-yellow-300/30 rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute -bottom-10 right-10 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl"></div>
        
        <!-- 烟花装饰 -->
        <div class="absolute top-4 left-[12%] w-3 h-3 bg-yellow-300 rounded-full animate-ping"></div>
        <div class="absolute bottom-5 left-[22%] w-2 h-2 bg-yellow-200 rounded-full animate-pulse"></div>
        <div class="absolute top-5 right-[18%] w-2 h-2 bg-amber-300 rounded-full animate-ping"></div>
        <div class="absolute bottom-4 right-[30%] w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>

        <!-- 内容 -->
        <div class="relative h-full max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div class="flex items-center gap-6">
            <div class="hidden md:flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-red-500 rounded-2xl shadow-lg transform hover:scale-110 transition-transform duration-300">
              <div class="text-3xl">🧧</div>
            </div>
            <div class="space-y-1">
              <div class="flex items-center gap-3">
                <h2 class="text-2xl md:text-3xl font-black text-white tracking-wide drop-shadow-lg flex items-center gap-2">
                  <span>老用户福利 · 推荐有礼</span>
                </h2>
                <span class="hidden sm:inline-block px-2.5 py-0.5 bg-gradient-to-r from-yellow-400 to-amber-400 text-red-700 text-xs font-black rounded-full animate-bounce shadow-md border border-yellow-500">
                  推荐得奖励
                </span>
              </div>
              <p class="text-sm md:text-base text-yellow-100 font-medium flex items-center gap-2">
                <svg class="w-4 h-4 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>推荐新用户支付9.9元限时特惠，您获赠<span class="text-yellow-300 font-black mx-1">2次</span>使用额度 · 推荐越多赚越多 · 活动时间同步为3月2日-3月9日</span>
              </p>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <div class="hidden lg:flex flex-col items-center gap-1 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
              <div class="text-xs text-yellow-200 font-bold">推荐1人得</div>
              <div class="text-2xl font-black text-yellow-400 drop-shadow-lg">2次</div>
            </div>
            <button
              @click="handleReferralBannerClick"
              class="group/btn relative px-6 py-3 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-red-700 font-black text-base rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2 border-2 border-yellow-500"
            >
              <TrendingUp class="w-5 h-5" />
              <span>联系销售</span>
              <ChevronRight class="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              <div class="absolute -inset-1 bg-yellow-400/50 rounded-full blur-md opacity-50 group-hover/btn:opacity-75 transition-opacity -z-10"></div>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 翻页按钮 -->
    <button
      @click="prevBanner"
      class="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center text-white transition-all"
      aria-label="上一个"
    >
      <ChevronLeft class="w-5 h-5" />
    </button>
    <button
      @click="nextBanner"
      class="absolute right-24 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center text-white transition-all"
      aria-label="下一个"
    >
      <ChevronRight class="w-5 h-5" />
    </button>

    <!-- 进度指示器 -->
    <div class="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-2">
      <button
        v-for="i in 3"
        :key="i"
        @click="currentIndex = i - 1"
        class="w-2 h-2 rounded-full transition-all"
        :class="currentIndex === i - 1 ? 'bg-white w-6' : 'bg-white/50'"
        :aria-label="`切换到横幅${i}`"
      ></button>
    </div>

    <!-- 关闭按钮 -->
    <button
      type="button"
      class="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center text-white transition-all hover:rotate-90 duration-300 border border-white/20"
      aria-label="关闭"
      @click.stop="closeBanner"
    >
      <X class="w-5 h-5" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { X, ChevronRight, ChevronLeft, Zap, TrendingUp } from 'lucide-vue-next';
import { useTopBanner } from '../../composables/useTopBanner';
import { useUser } from '../../composables/useUser';
import { getBannerClosedRef } from '../../composables/useTopBanner';

const route = useRoute();
const router = useRouter();
const { closeBanner } = useTopBanner();
const { isLoggedIn, openLogin } = useUser();

const bannerClosed = getBannerClosedRef();

// 工作台和个人中心页面不显示横幅
const isInWorkspace = computed(() => route.path.startsWith('/platform'));
const isInUserCenter = computed(() => route.path.startsWith('/user'));
const shouldShowBanner = computed(() => !bannerClosed.value && !isInWorkspace.value && !isInUserCenter.value);

// 轮播状态
const currentIndex = ref(0);
let autoplayTimer: NodeJS.Timeout | null = null;

// 自动轮播（增加到12秒，给用户足够时间阅读）
const startAutoplay = () => {
  autoplayTimer = setInterval(() => {
    nextBanner();
  }, 12000);
};

const stopAutoplay = () => {
  if (autoplayTimer) {
    clearInterval(autoplayTimer);
    autoplayTimer = null;
  }
};

const nextBanner = () => {
  currentIndex.value = (currentIndex.value + 1) % 3;
};

const prevBanner = () => {
  currentIndex.value = (currentIndex.value - 1 + 3) % 3;
};

const handleNewSpringBannerClick = () => {
  if (!isLoggedIn.value) {
    openLogin();
    return;
  }
  router.push('/user/assets');
};

// 推荐有礼横幅点击
const handleReferralBannerClick = () => {
  // 跳转到首页的咨询表单或直接打开登录/咨询弹窗
  router.push('/');
};

onMounted(() => {
  if (shouldShowBanner.value) {
    startAutoplay();
  }
});

onUnmounted(() => {
  stopAutoplay();
});
</script>

<style scoped>
.ai-pattern {
  background-image: 
    repeating-linear-gradient(
      90deg,
      transparent,
      transparent 30px,
      rgba(255, 255, 255, 0.03) 30px,
      rgba(255, 255, 255, 0.03) 60px
    ),
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 30px,
      rgba(255, 255, 255, 0.02) 30px,
      rgba(255, 255, 255, 0.02) 60px
    );
}

.festival-pattern {
  background-image: 
    repeating-linear-gradient(
      45deg,
      transparent,
      transparent 20px,
      rgba(255, 255, 255, 0.03) 20px,
      rgba(255, 255, 255, 0.03) 40px
    ),
    repeating-linear-gradient(
      -45deg,
      transparent,
      transparent 20px,
      rgba(255, 255, 255, 0.02) 20px,
      rgba(255, 255, 255, 0.02) 40px
    );
}

@keyframes gradient-x {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.animate-gradient-x {
  background-size: 200% 200%;
  animation: gradient-x 3s ease infinite;
}
</style>
