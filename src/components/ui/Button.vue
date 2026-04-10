<template>
  <button
    :class="[
      'px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200',
      'focus:outline-none focus:ring-2 focus:ring-offset-2',
      variantClasses,
      sizeClasses,
      disabled && 'opacity-50 cursor-not-allowed'
    ]"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
});

defineEmits<{
  click: [event: MouseEvent];
}>();

const variantClasses = computed(() => {
  const variants = {
    primary: 'bg-brandBlue text-white hover:bg-brandBlue-light shadow-lg hover:shadow-xl hover:-translate-y-0.5',
    secondary: 'bg-slate-200 text-slate-700 hover:bg-slate-300',
    outline: 'border-2 border-brandBlue text-brandBlue hover:bg-brandBlue hover:text-white',
    gold: 'bg-winningGold text-white hover:bg-winningGold-light shadow-lg hover:shadow-xl hover:-translate-y-0.5',
  };
  return variants[props.variant];
});

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };
  return sizes[props.size];
});
</script>

