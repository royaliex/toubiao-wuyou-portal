<template>
  <div
    :class="[
      'rounded-xl p-6 transition-all duration-300',
      glass ? 'glass-card' : 'bg-white border border-slate-200',
      hover && 'hover:shadow-xl hover:-translate-y-1 cursor-pointer'
    ]"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  glass?: boolean;
  hover?: boolean;
}

withDefaults(defineProps<Props>(), {
  glass: false,
  hover: false,
});
</script>

