<template>
  <Transition name="modal">
    <div 
      v-if="visible"
      class="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      @click.self="handleCancel"
    >
      <div class="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        <div class="p-6 text-center border-b border-slate-100">
          <div 
            class="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
            :class="{
              'bg-red-100 text-red-500': type === 'danger',
              'bg-blue-100 text-blue-500': type === 'warning',
              'bg-slate-100 text-slate-500': type === 'info'
            }"
          >
            <AlertTriangle v-if="type === 'danger' || type === 'warning'" class="w-6 h-6" />
            <Info v-else class="w-6 h-6" />
          </div>
          <h3 class="text-lg font-bold text-slate-900 mb-2">{{ title }}</h3>
          <p class="text-sm text-slate-600">{{ message }}</p>
        </div>
        <div class="p-6 flex gap-3">
          <Button variant="outline" class="flex-1" @click="handleCancel">
            {{ cancelText }}
          </Button>
          <Button 
            variant="primary" 
            class="flex-1"
            :class="{
              'bg-red-500 hover:bg-red-600': type === 'danger'
            }"
            @click="handleConfirm"
          >
            {{ confirmText }}
          </Button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { AlertTriangle, Info } from 'lucide-vue-next';
import Button from './Button.vue';

interface Props {
  visible: boolean;
  title: string;
  message: string;
  type?: 'danger' | 'warning' | 'info';
  confirmText?: string;
  cancelText?: string;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'info',
  confirmText: '确认',
  cancelText: '取消'
});

const emit = defineEmits<{
  confirm: [];
  cancel: [];
  'update:visible': [value: boolean];
}>();

const handleConfirm = () => {
  emit('confirm');
  emit('update:visible', false);
};

const handleCancel = () => {
  emit('cancel');
  emit('update:visible', false);
};
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s;
}
.modal-enter-active .bg-white,
.modal-leave-active .bg-white {
  transition: transform 0.2s, opacity 0.2s;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from .bg-white,
.modal-leave-to .bg-white {
  transform: scale(0.95);
  opacity: 0;
}
</style>

