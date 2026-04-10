
<template>
  <div
    @click="onClick"
    class="glass-panel rounded-xl transition-all duration-300"
    :class="[
      noPadding ? '' : 'p-6',
      hoverable ? 'hover:shadow-[0_0_20px_rgba(14,165,233,0.15)] hover:border-tech-primary/30 cursor-pointer hover:-translate-y-1' : '',
      className
    ]"
  >
    <slot></slot>
  </div>
</template>

<script setup>
const props = defineProps({
  className: {
    type: String,
    default: ''
  },
  hoverable: {
    type: Boolean,
    default: false
  },
  noPadding: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['click']);
const onClick = () => emit('click');
</script>
