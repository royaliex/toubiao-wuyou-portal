<template>
  <Transition name="toast">
    <div 
      v-if="visible"
      class="fixed top-24 left-1/2 -translate-x-1/2 z-[9999] min-w-[360px] max-w-md"
    >
      <div 
        class="relative overflow-hidden rounded-2xl backdrop-blur-2xl shadow-2xl"
        :class="containerClasses"
      >
        <!-- 背景渐变 -->
        <div 
          class="absolute inset-0 opacity-10"
          :class="gradientClasses"
        ></div>
        
        <!-- 边框光效 -->
        <div 
          class="absolute inset-0 rounded-2xl opacity-50"
          :class="borderClasses"
          style="padding: 1px; -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude;"
        ></div>
        
        <!-- 内容 -->
        <div class="relative flex items-start gap-4 p-5">
          <!-- 图标 -->
          <div 
            class="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
            :class="iconBgClasses"
          >
            <Check v-if="type === 'success'" class="w-6 h-6 text-white" :stroke-width="3" />
            <X v-else-if="type === 'error'" class="w-6 h-6 text-white" :stroke-width="3" />
            <AlertTriangle v-else-if="type === 'warning'" class="w-6 h-6 text-white" :stroke-width="3" />
            <Info v-else class="w-6 h-6 text-white" :stroke-width="3" />
          </div>
          
          <!-- 文字 -->
          <div class="flex-1 pt-1">
            <div class="text-base font-black text-white leading-relaxed tracking-wide">
              {{ message }}
            </div>
          </div>
          
          <!-- 关闭按钮 -->
          <button 
            @click="visible = false"
            class="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
          >
            <X class="w-5 h-5" :stroke-width="2.5" />
          </button>
        </div>
        
        <!-- 底部进度条 -->
        <div class="absolute bottom-0 left-0 right-0 h-1 bg-white/10 overflow-hidden">
          <div 
            class="h-full animate-progress"
            :class="progressClasses"
            :style="{ animationDuration: `${duration}ms` }"
          ></div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { Check, X, AlertTriangle, Info } from 'lucide-vue-next';

interface Props {
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'info',
  duration: 3000
});

const visible = ref(true);
let timer: ReturnType<typeof setTimeout> | null = null;

// 容器类
const containerClasses = computed(() => {
  const baseClasses = 'bg-slate-900/90 border-2';
  const typeClasses = {
    success: 'border-emerald-500/30',
    error: 'border-red-500/30',
    warning: 'border-amber-500/30',
    info: 'border-blue-500/30'
  };
  return `${baseClasses} ${typeClasses[props.type]}`;
});

// 渐变背景类
const gradientClasses = computed(() => {
  const gradients = {
    success: 'bg-gradient-to-br from-emerald-500 to-green-500',
    error: 'bg-gradient-to-br from-red-500 to-rose-500',
    warning: 'bg-gradient-to-br from-amber-500 to-orange-500',
    info: 'bg-gradient-to-br from-blue-500 to-cyan-500'
  };
  return gradients[props.type];
});

// 边框类
const borderClasses = computed(() => {
  const borders = {
    success: 'bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-400',
    error: 'bg-gradient-to-r from-red-400 via-rose-400 to-red-400',
    warning: 'bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400',
    info: 'bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400'
  };
  return borders[props.type];
});

// 图标背景类
const iconBgClasses = computed(() => {
  const iconBgs = {
    success: 'bg-gradient-to-br from-emerald-500 to-green-600 shadow-emerald-500/50',
    error: 'bg-gradient-to-br from-red-500 to-rose-600 shadow-red-500/50',
    warning: 'bg-gradient-to-br from-amber-500 to-orange-600 shadow-amber-500/50',
    info: 'bg-gradient-to-br from-blue-500 to-cyan-600 shadow-blue-500/50'
  };
  return iconBgs[props.type];
});

// 进度条类
const progressClasses = computed(() => {
  const progress = {
    success: 'bg-gradient-to-r from-emerald-400 to-green-400',
    error: 'bg-gradient-to-r from-red-400 to-rose-400',
    warning: 'bg-gradient-to-r from-amber-400 to-orange-400',
    info: 'bg-gradient-to-r from-blue-400 to-cyan-400'
  };
  return progress[props.type];
});

watch(visible, (val) => {
  if (!val) {
    emit('close');
  }
});

const emit = defineEmits<{
  close: [];
}>();

const startTimer = () => {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    visible.value = false;
  }, props.duration);
};

startTimer();

defineExpose({
  close: () => {
    visible.value = false;
  }
});
</script>

<style scoped>
/* 进入/退出动画 */
.toast-enter-active {
  transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.toast-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(-50%) translateY(-30px) scale(0.85);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-20px) scale(0.9);
}

/* 进度条动画 */
@keyframes progress {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}

.animate-progress {
  animation: progress linear forwards;
}
</style>
