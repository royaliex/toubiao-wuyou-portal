import { ref } from 'vue';

// ===== 修改：不再使用localStorage持久化，每次刷新页面横幅都会重新出现 =====
// 横幅关闭状态只在当前会话中生效，刷新页面后会重置
const bannerClosed = ref(false);

export function useTopBanner() {
  const closeBanner = () => {
    // 只在内存中设置关闭状态，不保存到localStorage
    bannerClosed.value = true;
  };

  return {
    bannerClosed,
    bannerVisible: () => !bannerClosed.value,
    closeBanner,
  };
}

export function getBannerClosedRef() {
  return bannerClosed;
}
