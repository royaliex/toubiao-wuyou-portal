<template>
  <Teleport to="body">
    <div class="slider-captcha" :class="{ 'is-modal': isModal }" v-if="visible">
      <!-- 遮罩层 -->
      <div v-if="isModal" class="captcha-overlay" @click="handleClose"></div>

      <!-- 验证码主体 -->
      <div class="captcha-container" :class="{ 'modal-style': isModal, 'is-fading-out': isFadingOut }">
        <div v-if="isModal" class="captcha-header">
          <div class="header-left">
            <Shield class="shield-icon" />
            <h3 class="captcha-title">安全验证</h3>
          </div>
          <button class="captcha-close" @click="handleClose" :disabled="isVerified">
            <X class="close-icon" />
          </button>
        </div>

        <div class="captcha-body">
          <!-- 提示文字 -->
          <div class="tip-container" v-if="!isVerified">
            <p class="captcha-tip">
              <ShieldCheck class="tip-icon" />
              <span>请按住滑块，拖动到最右侧</span>
            </p>
          </div>

          <!-- 滑块轨道 -->
          <div
            class="slider-track"
            :class="{ 'is-success': isVerified, 'is-dragging': isDragging }"
            ref="trackRef"
          >
            <!-- 背景流光效果 -->
            <div class="shimmer" v-if="!isVerified"></div>

            <!-- 背景文字 -->
            <span class="track-text" v-if="!isVerified && !isDragging">
              <ArrowRight class="text-icon" />
              {{ trackText }}
              <ArrowRight class="text-icon" />
            </span>

            <!-- 进度填充 -->
            <div class="slider-fill" :style="fillStyle">
              <div class="fill-shimmer" v-if="isDragging && !isVerified"></div>
            </div>

            <!-- 成功遮罩 -->
            <div class="success-overlay" v-if="isVerified">
              <div class="success-content">
                <div class="success-icon-wrapper">
                  <Check class="success-icon" />
                </div>
                <span class="success-text">验证成功</span>
              </div>
            </div>

            <!-- 滑块 -->
            <div
              class="slider-btn"
              :class="{ 'is-dragging': isDragging, 'is-success': isVerified }"
              :style="btnStyle"
              @mousedown="handleStart"
              @touchstart.prevent="handleStart"
              ref="sliderRef"
            >
              <div class="btn-bg"></div>
              <div class="btn-content">
                <ArrowRight v-if="!isVerified" class="slider-icon" />
                <Check v-else class="slider-icon success" />
              </div>
              <!-- 涟漪效果 -->
              <div class="ripple" v-if="isDragging"></div>
              <div class="ripple ripple-delay" v-if="isDragging"></div>
            </div>
          </div>

          <!-- 底部说明 -->
          <div class="captcha-footer" v-if="!isVerified">
            <Lock class="footer-icon" />
            <span>拖动验证，保障账号安全</span>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue';
import { ArrowRight, Check, X, Shield, ShieldCheck, Lock } from 'lucide-vue-next';

interface Props {
  visible: boolean;
  isModal?: boolean;
  trackText?: string;
}

const props = withDefaults(defineProps<Props>(), {
  visible: false,
  isModal: false,
  trackText: '滑动验证'
});

const emit = defineEmits<{
  success: [];
  close: [];
}>();

// 状态
const isDragging = ref(false);
const isVerified = ref(false);
const isFadingOut = ref(false);
const sliderPosition = ref(0);
const trackWidth = ref(0);
const sliderWidth = ref(44);
const startX = ref(0);
const startLeft = ref(0);
const successTimer = ref<number | null>(null);
const fadeOutTimer = ref<number | null>(null);
const rafId = ref<number | null>(null);

// 引用
const trackRef = ref<HTMLElement | null>(null);
const sliderRef = ref<HTMLElement | null>(null);

// 苹果风格的缓动曲线 - 更柔和
const SMOOTH = 'cubic-bezier(0.25, 0.1, 0.25, 1)';        // 标准平滑
const EASE_OUT_EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)';    // 指数减速 - 非常柔和
const EASE_OUT_QUART = 'cubic-bezier(0.165, 0.84, 0.44, 1)'; // 四次方减速
const SPRING_GENTLE = 'cubic-bezier(0.34, 1.3, 0.64, 1)';  // 轻柔弹簧

// 计算滑块最大位置
const maxPosition = computed(() => {
  return Math.max(0, trackWidth.value - sliderWidth.value);
});

// 填充样式 - 使用更慢更柔和的过渡
const fillStyle = computed(() => ({
  width: `${sliderPosition.value + sliderWidth.value / 2}px`,
  transition: isDragging.value ? 'none' : `width 0.8s ${EASE_OUT_EXPO}`
}));

// 滑块样式 - 使用更慢更柔和的过渡
const btnStyle = computed(() => ({
  transform: `translateX(${sliderPosition.value}px)`,
  transition: isDragging.value ? 'none' : `transform 0.8s ${EASE_OUT_EXPO}`
}));

// 更新尺寸
const updateDimensions = () => {
  nextTick(() => {
    if (trackRef.value) {
      trackWidth.value = trackRef.value.offsetWidth;
    }
    if (sliderRef.value) {
      sliderWidth.value = sliderRef.value.offsetWidth;
    }
  });
};

// 获取 clientX
const getClientX = (e: MouseEvent | TouchEvent): number => {
  if ('touches' in e) {
    return e.touches[0]?.clientX ?? 0;
  }
  return (e as MouseEvent).clientX;
};

// 使用 RAF 优化拖动性能
const scheduleUpdate = (position: number) => {
  if (rafId.value) {
    cancelAnimationFrame(rafId.value);
  }
  rafId.value = requestAnimationFrame(() => {
    sliderPosition.value = position;
  });
};

// 绑定/解绑事件
const bindEvents = () => {
  document.addEventListener('mousemove', handleMove, { passive: false });
  document.addEventListener('mouseup', handleEnd);
  document.addEventListener('touchmove', handleMove, { passive: false });
  document.addEventListener('touchend', handleEnd);
  document.addEventListener('touchcancel', handleEnd);
};

const unbindEvents = () => {
  document.removeEventListener('mousemove', handleMove);
  document.removeEventListener('mouseup', handleEnd);
  document.removeEventListener('touchmove', handleMove);
  document.removeEventListener('touchend', handleEnd);
  document.removeEventListener('touchcancel', handleEnd);
};

// 处理开始拖动
const handleStart = (e: MouseEvent | TouchEvent) => {
  if (isVerified.value) return;

  e.preventDefault();
  isDragging.value = true;
  startX.value = getClientX(e);
  startLeft.value = sliderPosition.value;

  bindEvents();
};

// 处理拖动中 - 使用 RAF
const handleMove = (e: MouseEvent | TouchEvent) => {
  if (!isDragging.value || isVerified.value) return;

  e.preventDefault();

  const clientX = getClientX(e);
  const deltaX = clientX - startX.value;
  let newPosition = startLeft.value + deltaX;

  // 限制范围
  newPosition = Math.max(0, Math.min(newPosition, maxPosition.value));

  // 使用 RAF 优化
  scheduleUpdate(newPosition);

  // 检查是否到达终点 (95%以上算成功)
  if (newPosition >= maxPosition.value * 0.95) {
    handleSuccess();
  }
};

// 处理结束拖动
const handleEnd = () => {
  if (!isDragging.value) return;

  isDragging.value = false;
  unbindEvents();

  // 如果没有验证成功，平滑回弹到原位
  if (!isVerified.value) {
    sliderPosition.value = 0;
  }
};

// 验证成功
const handleSuccess = () => {
  if (isVerified.value) return;

  isVerified.value = true;
  isDragging.value = false;

  // 取消任何待处理的 RAF
  if (rafId.value) {
    cancelAnimationFrame(rafId.value);
    rafId.value = null;
  }

  sliderPosition.value = maxPosition.value;

  unbindEvents();

  // 先显示成功状态 1.5秒，然后开始消退
  fadeOutTimer.value = window.setTimeout(() => {
    isFadingOut.value = true;
    // 消退动画完成后再触发成功事件
    successTimer.value = window.setTimeout(() => {
      emit('success');
    }, 500);
  }, 1500);
};

// 关闭弹窗
const handleClose = () => {
  if (!isVerified.value) {
    emit('close');
  }
};

// 重置状态
const reset = () => {
  isDragging.value = false;
  isVerified.value = false;
  isFadingOut.value = false;
  sliderPosition.value = 0;
  if (successTimer.value) {
    clearTimeout(successTimer.value);
    successTimer.value = null;
  }
  if (fadeOutTimer.value) {
    clearTimeout(fadeOutTimer.value);
    fadeOutTimer.value = null;
  }
  if (rafId.value) {
    cancelAnimationFrame(rafId.value);
    rafId.value = null;
  }
};

// 监听 visible 变化
watch(() => props.visible, (newVal) => {
  if (newVal) {
    reset();
    updateDimensions();
  }
});

// 监听窗口大小变化
const handleResize = () => {
  updateDimensions();
  if (isVerified.value) {
    sliderPosition.value = maxPosition.value;
  }
};

onMounted(() => {
  updateDimensions();
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  unbindEvents();
  if (successTimer.value) {
    clearTimeout(successTimer.value);
  }
  if (fadeOutTimer.value) {
    clearTimeout(fadeOutTimer.value);
  }
  if (rafId.value) {
    cancelAnimationFrame(rafId.value);
  }
});

// 暴露方法
defineExpose({
  reset
});
</script>

<style scoped>
.slider-captcha {
  position: relative;
}

.slider-captcha.is-modal {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
}

.captcha-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  animation: fadeIn 0.6s cubic-bezier(0.25, 0.1, 0.25, 1);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    backdrop-filter: blur(0px) saturate(100%);
  }
  to {
    opacity: 1;
    backdrop-filter: blur(20px) saturate(180%);
  }
}

.captcha-container {
  width: 100%;
}

.captcha-container.modal-style {
  position: relative;
  background: rgba(255, 255, 255, 0.98);
  border-radius: 24px;
  box-shadow:
    0 32px 64px -12px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(255, 255, 255, 0.6) inset;
  width: 92%;
  max-width: 400px;
  z-index: 1;
  animation: modalAppear 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
  will-change: transform, opacity;
}

.captcha-container.is-fading-out {
  animation: modalFadeOut 0.5s cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
}

@keyframes modalAppear {
  0% {
    opacity: 0;
    transform: scale(0.9) translateY(30px);
  }
  40% {
    opacity: 0.8;
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes modalFadeOut {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.95);
  }
}

.captcha-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 28px;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-bottom: 1px solid rgba(226, 232, 240, 0.8);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.shield-icon {
  width: 24px;
  height: 24px;
  color: #3b82f6;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.captcha-title {
  font-size: 17px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
  letter-spacing: -0.01em;
}

.captcha-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  color: #94a3b8;
  cursor: pointer;
  border-radius: 12px;
  transition: all 0.4s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.close-icon {
  width: 20px;
  height: 20px;
  transition: transform 0.5s cubic-bezier(0.34, 1.3, 0.64, 1);
}

.captcha-close:hover:not(:disabled) {
  background: rgba(241, 245, 249, 0.8);
  color: #64748b;
}

.captcha-close:hover:not(:disabled) .close-icon {
  transform: rotate(90deg);
}

.captcha-close:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.captcha-body {
  padding: 36px 32px;
}

.tip-container {
  margin-bottom: 24px;
}

.captcha-tip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 15px;
  color: #64748b;
  margin: 0;
  padding: 14px 20px;
  background: rgba(248, 250, 252, 0.8);
  border-radius: 14px;
  border: 1px solid rgba(226, 232, 240, 0.8);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition: all 0.5s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.tip-icon {
  width: 20px;
  height: 20px;
  color: #3b82f6;
  transition: transform 0.4s cubic-bezier(0.34, 1.3, 0.64, 1);
}

.captcha-tip:hover .tip-icon {
  transform: scale(1.1);
}

/* 滑块轨道 */
.slider-track {
  position: relative;
  height: 56px;
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(203, 213, 225, 0.5);
  box-shadow:
    inset 0 2px 4px rgba(0, 0, 0, 0.04),
    0 1px 2px rgba(255, 255, 255, 0.8) inset;
  transition: all 0.5s cubic-bezier(0.25, 0.1, 0.25, 1);
  will-change: transform, box-shadow;
}

.slider-track.is-dragging {
  border-color: rgba(59, 130, 246, 0.5);
  box-shadow:
    inset 0 2px 4px rgba(0, 0, 0, 0.04),
    0 0 0 5px rgba(59, 130, 246, 0.12);
  transform: scale(1.02);
}

.slider-track.is-success {
  background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
  border-color: rgba(74, 222, 128, 0.6);
  box-shadow:
    inset 0 2px 4px rgba(0, 0, 0, 0.04),
    0 0 30px rgba(74, 222, 128, 0.35);
  animation: successGlow 1s cubic-bezier(0.25, 0.1, 0.25, 1);
}

@keyframes successGlow {
  0% {
    box-shadow:
      inset 0 2px 4px rgba(0, 0, 0, 0.04),
      0 0 0 rgba(74, 222, 128, 0);
  }
  50% {
    box-shadow:
      inset 0 2px 4px rgba(0, 0, 0, 0.04),
      0 0 40px rgba(74, 222, 128, 0.5);
  }
  100% {
    box-shadow:
      inset 0 2px 4px rgba(0, 0, 0, 0.04),
      0 0 30px rgba(74, 222, 128, 0.35);
  }
}

/* 流光效果 */
.shimmer {
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.6) 50%,
    transparent 100%
  );
  animation: shimmer 3s cubic-bezier(0.25, 0.1, 0.25, 1) infinite;
}

@keyframes shimmer {
  0% { transform: translateX(0); }
  100% { transform: translateX(300%); }
}

/* 背景文字 */
.track-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 14px;
  font-weight: 500;
  color: #94a3b8;
  white-space: nowrap;
  user-select: none;
  pointer-events: none;
  display: flex;
  align-items: center;
  gap: 8px;
  letter-spacing: 0.5px;
  transition: opacity 0.4s ease;
}

.text-icon {
  width: 14px;
  height: 14px;
  opacity: 0.6;
  transition: transform 0.5s cubic-bezier(0.34, 1.3, 0.64, 1);
}

.slider-track:hover .text-icon {
  transform: translateX(4px);
}

/* 进度填充 */
.slider-fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: linear-gradient(90deg, #3b82f6 0%, #0ea5e9 50%, #06b6d4 100%);
  border-radius: 15px 0 0 15px;
  overflow: hidden;
  will-change: width;
}

.fill-shimmer {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.5) 50%,
    transparent 100%
  );
  animation: fillShimmer 1.2s cubic-bezier(0.25, 0.1, 0.25, 1) infinite;
}

@keyframes fillShimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.slider-track.is-success .slider-fill {
  background: linear-gradient(90deg, #22c55e 0%, #4ade80 100%);
  border-radius: 15px;
  width: 100% !important;
  transition: all 1s cubic-bezier(0.16, 1, 0.3, 1);
}

/* 成功遮罩 */
.success-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: successIn 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes successIn {
  0% {
    opacity: 0;
    transform: scale(0.95);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.success-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.success-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #22c55e 0%, #4ade80 100%);
  border-radius: 50%;
  box-shadow: 0 6px 16px rgba(34, 197, 94, 0.4);
  animation: iconWrapperPop 0.7s cubic-bezier(0.34, 1.3, 0.64, 1);
}

@keyframes iconWrapperPop {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  60% {
    transform: scale(1.15);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.success-icon {
  width: 18px;
  height: 18px;
  color: white;
  animation: checkDraw 0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
}

@keyframes checkDraw {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.success-text {
  color: #16a34a;
  font-weight: 600;
  font-size: 16px;
  animation: textFadeIn 0.6s cubic-bezier(0.25, 0.1, 0.25, 1) 0.1s both;
}

@keyframes textFadeIn {
  0% {
    opacity: 0;
    transform: translateX(-10px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

/* 滑块按钮 */
.slider-btn {
  position: absolute;
  top: 4px;
  left: 4px;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  cursor: pointer;
  user-select: none;
  will-change: transform;
  z-index: 10;
}

.btn-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-radius: 14px;
  box-shadow:
    0 4px 8px -2px rgba(0, 0, 0, 0.1),
    0 2px 4px -2px rgba(0, 0, 0, 0.06),
    0 0 0 1px rgba(0, 0, 0, 0.04) inset,
    0 1px 0 rgba(255, 255, 255, 0.8) inset;
  transition: all 0.4s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.slider-btn:hover .btn-bg {
  background: linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%);
  box-shadow:
    0 8px 12px -2px rgba(0, 0, 0, 0.12),
    0 4px 6px -2px rgba(0, 0, 0, 0.08),
    0 0 0 1px rgba(0, 0, 0, 0.04) inset,
    0 1px 0 rgba(255, 255, 255, 0.8) inset;
  transform: scale(1.03);
}

.btn-content {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #64748b;
  transition: all 0.4s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.slider-icon {
  width: 22px;
  height: 22px;
  transition: all 0.4s cubic-bezier(0.34, 1.3, 0.64, 1);
}

.slider-icon.success {
  color: white;
  animation: iconSpring 0.6s cubic-bezier(0.34, 1.3, 0.64, 1);
}

@keyframes iconSpring {
  0% { transform: scale(0) rotate(-45deg); }
  60% { transform: scale(1.2) rotate(5deg); }
  100% { transform: scale(1) rotate(0deg); }
}

/* 拖动状态 */
.slider-btn.is-dragging .btn-bg {
  background: linear-gradient(135deg, #3b82f6 0%, #0ea5e9 100%);
  box-shadow:
    0 10px 20px -4px rgba(59, 130, 246, 0.4),
    0 0 0 1px rgba(59, 130, 246, 0.5) inset;
  transform: scale(1.06);
}

.slider-btn.is-dragging .btn-content {
  color: white;
}

/* 涟漪效果 */
.ripple {
  position: absolute;
  inset: -2px;
  border: 2px solid rgba(59, 130, 246, 0.4);
  border-radius: 16px;
  animation: ripple 1.5s cubic-bezier(0.25, 0.1, 0.25, 1) infinite;
  pointer-events: none;
}

.ripple-delay {
  animation-delay: 0.5s;
}

@keyframes ripple {
  0% {
    transform: scale(1);
    opacity: 0.5;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}

/* 成功状态 */
.slider-btn.is-success .btn-bg {
  background: linear-gradient(135deg, #22c55e 0%, #4ade80 100%);
  box-shadow:
    0 8px 20px rgba(34, 197, 94, 0.4),
    0 0 0 1px rgba(34, 197, 94, 0.3) inset;
  animation: btnSuccess 0.5s cubic-bezier(0.34, 1.3, 0.64, 1);
}

@keyframes btnSuccess {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.12);
  }
  100% {
    transform: scale(1.06);
  }
}

.slider-btn.is-success .btn-content {
  color: white;
}

/* 底部说明 */
.captcha-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 20px;
  font-size: 13px;
  color: #94a3b8;
  opacity: 0.8;
  transition: opacity 0.4s ease;
}

.captcha-footer:hover {
  opacity: 1;
}

.footer-icon {
  width: 14px;
  height: 14px;
}

/* 适配深色背景 */
:global(.dark-bg) .captcha-container.modal-style {
  background: linear-gradient(135deg, rgba(30, 41, 59, 0.98) 0%, rgba(15, 23, 42, 0.98) 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

:global(.dark-bg) .captcha-header {
  background: linear-gradient(135deg, rgba(51, 65, 85, 0.8) 0%, rgba(30, 41, 59, 0.8) 100%);
  border-color: rgba(255, 255, 255, 0.1);
}

:global(.dark-bg) .captcha-title {
  color: #f1f5f9;
}

:global(.dark-bg) .captcha-close {
  color: #94a3b8;
}

:global(.dark-bg) .captcha-close:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #e2e8f0;
}

:global(.dark-bg) .captcha-tip {
  background: rgba(30, 41, 59, 0.6);
  border-color: rgba(255, 255, 255, 0.1);
  color: #94a3b8;
}

:global(.dark-bg) .slider-track {
  background: linear-gradient(135deg, rgba(51, 65, 85, 0.8) 0%, rgba(30, 41, 59, 0.8) 100%);
  border-color: rgba(255, 255, 255, 0.15);
}

:global(.dark-bg) .track-text {
  color: #64748b;
}

:global(.dark-bg) .btn-bg {
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

:global(.dark-bg) .captcha-footer {
  color: #64748b;
}
</style>
