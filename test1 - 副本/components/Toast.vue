
<template>
  <TransitionGroup 
    tag="div" 
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="translate-y-2 opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-2 opacity-0"
    class="fixed top-20 right-8 z-[9999] flex flex-col gap-3 pointer-events-none"
  >
    <div 
      v-for="toast in toasts" 
      :key="toast.id"
      class="pointer-events-auto min-w-[300px] bg-white/95 backdrop-blur-md border border-tech-border rounded-lg shadow-[0_20px_40px_rgba(15,23,42,0.12)] p-4 flex items-center gap-3 relative overflow-hidden group"
    >
      <!-- Status Icon -->
      <div class="shrink-0">
        <Loader2 v-if="toast.type === 'loading'" class="animate-spin text-tech-primary" :size="20" />
        <CheckCircle2 v-else-if="toast.type === 'success'" class="text-green-500" :size="20" />
        <AlertTriangle v-else-if="toast.type === 'warning'" class="text-orange-500" :size="20" />
        <XCircle v-else class="text-red-500" :size="20" />
      </div>

      <!-- Content -->
      <div class="flex-1 min-w-0">
        <h4 class="text-sm font-bold text-slate-900">{{ toast.title }}</h4>
        <p v-if="toast.message" class="text-xs text-slate-500 mt-0.5">{{ toast.message }}</p>
      </div>

      <!-- Close Button -->
      <button @click="$emit('close', toast.id)" class="text-slate-400 hover:text-slate-700 transition-colors">
        <X :size="14" />
      </button>

      <!-- Progress Bar (for auto-close) -->
      <div v-if="toast.duration > 0" class="absolute bottom-0 left-0 h-0.5 bg-current opacity-50 w-full" :class="getTypeColor(toast.type)">
         <div class="h-full w-full origin-left animate-[shrink_linear_forwards]" :style="{ animationDuration: `${toast.duration}ms` }"></div>
      </div>
    </div>
  </TransitionGroup>
</template>

<script setup>
import { CheckCircle2, AlertTriangle, XCircle, Info, Loader2, X } from './Icons.js';

defineProps({
  toasts: {
    type: Array,
    required: true
  }
});

const getTypeColor = (type) => {
  switch (type) {
    case 'success': return 'bg-green-500 text-green-500';
    case 'warning': return 'bg-orange-500 text-orange-500';
    case 'error': return 'bg-red-500 text-red-500';
    default: return 'bg-tech-primary text-tech-primary';
  }
};
</script>

<style>
@keyframes shrink {
  from { transform: scaleX(1); }
  to { transform: scaleX(0); }
}
</style>
