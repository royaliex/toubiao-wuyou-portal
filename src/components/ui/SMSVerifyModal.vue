<template>
  <Teleport to="body">
    <div class="sms-verify-modal" v-if="visible">
      <!-- 遮罩层 -->
      <div class="modal-overlay" @click="handleClose"></div>

      <!-- 弹窗主体 -->
      <div class="modal-container" :class="{ 'is-fading-out': isFadingOut }">
        <div class="modal-header">
          <div class="header-left">
            <Smartphone class="phone-icon" />
            <h3 class="modal-title">安全验证</h3>
          </div>
          <button class="modal-close" @click="handleClose">
            <X class="close-icon" />
          </button>
        </div>

        <div class="modal-body">
          <!-- 说明文字 -->
          <div class="info-section">
            <p class="info-text">为了您的账号安全，需要进行短信验证</p>
            <div class="phone-display">
              <Shield class="shield-icon" />
              <span class="phone-number">{{ maskPhone(phone) }}</span>
            </div>
          </div>

          <!-- 验证码输入 -->
          <div class="code-section">
            <label class="code-label">验证码</label>
            <div class="code-input-wrapper">
              <input
                ref="codeInput"
                v-model="verifyCode"
                type="text"
                maxlength="6"
                class="code-input"
                placeholder="请输入6位验证码"
                @input="handleInput"
                @keyup.enter="handleSubmit"
              />
              <div class="code-status" v-if="verifyCode.length === 6">
                <Check v-if="verifyCode === '123456'" class="status-icon success" />
                <X v-else class="status-icon error" />
              </div>
            </div>

            <!-- 倒计时/重新获取 -->
            <div class="countdown-section">
              <template v-if="countdown > 0">
                <Loader2 class="countdown-icon spinning" />
                <span class="countdown-text">{{ countdown }}秒后重新获取</span>
              </template>
              <button
                v-else
                class="resend-btn"
                @click="handleResend"
                :disabled="loading"
              >
                <RefreshCw v-if="loading" class="btn-icon spinning" />
                <span>重新获取验证码</span>
              </button>
            </div>
          </div>

          <!-- 提交按钮 -->
          <button
            class="submit-btn"
            :class="{ 'is-valid': verifyCode.length === 6 && verifyCode === '123456' }"
            :disabled="!canSubmit"
            @click="handleSubmit"
          >
            <Loader2 v-if="loading" class="btn-icon spinning" />
            <span v-else>确认登录</span>
          </button>

          <!-- 提示 -->
          <p class="hint-text">
            <Lock class="hint-icon" />
            <span>验证码已发送至您的手机，请注意查收</span>
          </p>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue';
import {
  X,
  Smartphone,
  Shield,
  Check,
  Loader2,
  RefreshCw,
  Lock
} from 'lucide-vue-next';

interface Props {
  visible: boolean;
  phone: string;
}

const props = withDefaults(defineProps<Props>(), {
  visible: false,
  phone: ''
});

const emit = defineEmits<{
  success: [];
  close: [];
  resend: [];
}>();

// 状态
const verifyCode = ref('');
const countdown = ref(20);
const loading = ref(false);
const isFadingOut = ref(false);
let countdownTimer: number | null = null;
let fadeOutTimer: number | null = null;

const codeInput = ref<HTMLInputElement | null>(null);

// 是否可以提交
const canSubmit = computed(() => {
  return verifyCode.value.length === 6 && !loading.value;
});

// 隐藏手机号中间部分
const maskPhone = (phone: string) => {
  if (!phone || phone.length < 7) return phone;
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
};

// 处理输入
const handleInput = (e: Event) => {
  const target = e.target as HTMLInputElement;
  // 只允许数字
  verifyCode.value = target.value.replace(/\D/g, '').slice(0, 6);
};

// 开始倒计时
const startCountdown = () => {
  countdown.value = 20;
  if (countdownTimer) {
    clearInterval(countdownTimer);
  }
  countdownTimer = window.setInterval(() => {
    countdown.value--;
    if (countdown.value <= 0) {
      if (countdownTimer) {
        clearInterval(countdownTimer);
        countdownTimer = null;
      }
    }
  }, 1000);
};

// 重新获取验证码
const handleResend = () => {
  loading.value = true;
  // 模拟发送请求
  setTimeout(() => {
    loading.value = false;
    startCountdown();
    emit('resend');
  }, 800);
};

// 提交
const handleSubmit = () => {
  if (!canSubmit.value) return;

  loading.value = true;

  // 模拟验证
  setTimeout(() => {
    loading.value = false;
    if (verifyCode.value === '123456') {
      isFadingOut.value = true;
      fadeOutTimer = window.setTimeout(() => {
        emit('success');
      }, 400);
    }
  }, 600);
};

// 关闭
const handleClose = () => {
  if (loading.value) return;
  emit('close');
};

// 重置状态
const reset = () => {
  verifyCode.value = '';
  isFadingOut.value = false;
  loading.value = false;
  if (countdownTimer) {
    clearInterval(countdownTimer);
    countdownTimer = null;
  }
  if (fadeOutTimer) {
    clearTimeout(fadeOutTimer);
    fadeOutTimer = null;
  }
  // 自动开始倒计时
  startCountdown();
  // 聚焦输入框
  nextTick(() => {
    codeInput.value?.focus();
  });
};

// 监听 visible 变化
watch(() => props.visible, (newVal) => {
  if (newVal) {
    reset();
  } else {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
  }
});

onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer);
  }
  if (fadeOutTimer) {
    clearTimeout(fadeOutTimer);
  }
});

// 暴露方法
defineExpose({
  reset
});
</script>

<style scoped>
.sms-verify-modal {
  position: fixed;
  inset: 0;
  z-index: 210;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.5);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  animation: fadeIn 0.5s cubic-bezier(0.25, 0.1, 0.25, 1);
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

.modal-container {
  position: relative;
  background: rgba(255, 255, 255, 0.98);
  border-radius: 24px;
  box-shadow:
    0 32px 64px -12px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(255, 255, 255, 0.6) inset;
  width: 92%;
  max-width: 420px;
  z-index: 1;
  animation: modalAppear 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
}

.modal-container.is-fading-out {
  animation: modalFadeOut 0.4s cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
}

@keyframes modalAppear {
  0% {
    opacity: 0;
    transform: scale(0.9) translateY(30px);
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

.modal-header {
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

.phone-icon {
  width: 24px;
  height: 24px;
  color: #3b82f6;
}

.modal-title {
  font-size: 17px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.modal-close {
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

.modal-close:hover {
  background: rgba(241, 245, 249, 0.8);
  color: #64748b;
}

.modal-close:hover .close-icon {
  transform: rotate(90deg);
}

.modal-body {
  padding: 32px;
}

/* 信息区域 */
.info-section {
  text-align: center;
  margin-bottom: 28px;
}

.info-text {
  font-size: 14px;
  color: #64748b;
  margin: 0 0 16px 0;
}

.phone-display {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 24px;
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  border-radius: 14px;
  border: 1px solid rgba(59, 130, 246, 0.2);
}

.shield-icon {
  width: 20px;
  height: 20px;
  color: #3b82f6;
}

.phone-number {
  font-size: 18px;
  font-weight: 600;
  color: #1e40af;
  letter-spacing: 1px;
}

/* 验证码区域 */
.code-section {
  margin-bottom: 24px;
}

.code-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 10px;
}

.code-input-wrapper {
  position: relative;
  margin-bottom: 16px;
}

.code-input {
  width: 100%;
  height: 56px;
  padding: 0 20px;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 8px;
  text-align: center;
  color: #1e293b;
  background: #f8fafc;
  border: 2px solid #e2e8f0;
  border-radius: 14px;
  outline: none;
  transition: all 0.4s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.code-input:focus {
  border-color: #3b82f6;
  background: #ffffff;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
}

.code-input::placeholder {
  font-size: 15px;
  letter-spacing: 1px;
  color: #94a3b8;
  font-weight: 400;
}

.code-status {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
}

.status-icon {
  width: 24px;
  height: 24px;
}

.status-icon.success {
  color: #22c55e;
  animation: iconPop 0.4s cubic-bezier(0.34, 1.3, 0.64, 1);
}

.status-icon.error {
  color: #ef4444;
  animation: iconShake 0.4s cubic-bezier(0.25, 0.1, 0.25, 1);
}

@keyframes iconPop {
  0% { transform: scale(0); }
  70% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

@keyframes iconShake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

/* 倒计时区域 */
.countdown-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
}

.countdown-icon {
  width: 18px;
  height: 18px;
  color: #3b82f6;
}

.countdown-text {
  font-size: 14px;
  color: #64748b;
}

.resend-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 500;
  color: #3b82f6;
  background: rgba(59, 130, 246, 0.1);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.resend-btn:hover:not(:disabled) {
  background: rgba(59, 130, 246, 0.15);
  transform: translateY(-1px);
}

.resend-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-icon {
  width: 16px;
  height: 16px;
}

.spinning {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 提交按钮 */
.submit-btn {
  width: 100%;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  background: linear-gradient(135deg, #94a3b8 0%, #64748b 100%);
  border: none;
  border-radius: 14px;
  cursor: not-allowed;
  transition: all 0.4s cubic-bezier(0.25, 0.1, 0.25, 1);
  margin-bottom: 20px;
}

.submit-btn.is-valid {
  background: linear-gradient(135deg, #3b82f6 0%, #0ea5e9 100%);
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.35);
}

.submit-btn.is-valid:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(59, 130, 246, 0.4);
}

.submit-btn:disabled {
  opacity: 0.8;
}

/* 提示文字 */
.hint-text {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 13px;
  color: #94a3b8;
  margin: 0;
}

.hint-icon {
  width: 14px;
  height: 14px;
}
</style>
