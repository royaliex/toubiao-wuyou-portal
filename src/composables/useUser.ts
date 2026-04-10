import { ref, computed, inject, provide, type InjectionKey, type Ref } from 'vue';
import type { App } from 'vue';

export interface User {
  id: string;
  name: string;
  email: string;
  level: 'free' | 'personal' | 'enterprise' | 'private';
  levelLabel: string;
  levelColor: string;
  planName?: string;
  quota: number;
  usedQuota: number;
  balance: number;
  expireDate?: string;
  company?: string;
  companyVerified?: boolean;
  hasPurchasedSingle?: boolean; // 是否购买过单次体验
  hasPurchasedEnterprise?: boolean; // 是否购买过企业版
  discountPackageQuota?: number; // 马年特惠套餐剩余次数
  discountPackageExpireAt?: string; // 马年特惠套餐有效期至
  hasPurchasedDiscountPackage?: boolean; // 是否购买过马年特惠套餐（每人限购1次）
}

export interface UserStore {
  user: Ref<User | null>;
  isLoggedIn: Ref<boolean>;
  isLoginOpen: Ref<boolean>;
  isDiscountModalOpen: Ref<boolean>;
  discountModalCanClose: Ref<boolean>;
  login: (email?: string, password?: string, isNewUser?: boolean) => Promise<boolean>;
  logout: () => void;
  openLogin: () => void;
  closeLogin: () => void;
  openDiscountModal: (options?: { canClose?: boolean }) => void;
  closeDiscountModal: () => void;
  addQuota: (amount: number, type: 'single' | 'enterprise' | 'discount') => void;
  syncUser: () => void;
  verifyCompany: (certType: 'businessLicense' | 'dingtalk', file: File) => Promise<boolean>;
}

const UserStoreKey: InjectionKey<UserStore> = Symbol('userStore');

export function createUserStore(): UserStore {
  const savedUser = localStorage.getItem('user');
  // Ensure we start with null user unless explicitly logged in
  const user = ref<User | null>(null);
  const isLoginOpen = ref(false);
  const isDiscountModalOpen = ref(false);
  const discountModalCanClose = ref(true);
  
  // Try to restore session if valid
  if (savedUser) {
    try {
        const parsed = JSON.parse(savedUser);
        user.value = parsed;
        // Ensure companyVerified exists
        if (user.value && user.value.companyVerified === undefined) {
          user.value.companyVerified = false;
        }
        // Ensure purchase flags exist
        if (user.value) {
          if (user.value.hasPurchasedSingle === undefined) {
            user.value.hasPurchasedSingle = false;
          }
          if (user.value.hasPurchasedEnterprise === undefined) {
            user.value.hasPurchasedEnterprise = false;
          }
          if (user.value.discountPackageQuota === undefined) {
            user.value.discountPackageQuota = 0;
          }
          if (user.value.discountPackageExpireAt === undefined) {
            user.value.discountPackageExpireAt = '';
          }
          // Recalculate level based on purchase history
          const hasAnyPurchase = user.value.hasPurchasedSingle || user.value.hasPurchasedEnterprise;
          if (hasAnyPurchase && user.value.level === 'free') {
            if (user.value.hasPurchasedSingle && !user.value.hasPurchasedEnterprise) {
              user.value.level = 'personal';
              user.value.levelLabel = '个人会员';
              user.value.planName = '个人会员';
            }
          } else if (!hasAnyPurchase && user.value.level !== 'enterprise') {
            user.value.level = 'free';
            user.value.levelLabel = '普通用户';
            user.value.planName = '免费版';
          }
        }
    } catch (e) {
        localStorage.removeItem('user');
    }
  }
  
  const isLoggedIn = computed(() => user.value !== null);

  const login = async (email?: string, password?: string, isNewUser: boolean = false): Promise<boolean> => {
    // Mock login logic
    const isEnterprise = true; 
    
    if (email?.includes('free')) {
        user.value = {
            id: '2',
            name: '体验用户',
            email: email || 'test@free.com',
            level: 'free',
            levelLabel: '体验用户',
            levelColor: 'bg-slate-500',
            planName: '免费体验版',
            quota: 5,
            usedQuota: 1,
            balance: 0,
            company: '北京中宏安科技发展有限公司',
            companyVerified: false,
            discountPackageQuota: 0,
            discountPackageExpireAt: '',
            hasPurchasedDiscountPackage: false,
        };
    } else if (isNewUser) {
        // New registered user - no credits until company verification
        user.value = {
            id: Date.now().toString(),
            name: '新用户',
            email: email || 'newuser@example.com',
            level: 'free',
            levelLabel: '普通用户',
            levelColor: 'bg-slate-500',
            planName: '免费版',
            quota: 0,
            usedQuota: 0,
            balance: 0,
            expireDate: '',
            company: '',
            companyVerified: false,
            hasPurchasedSingle: false,
            hasPurchasedEnterprise: false,
            discountPackageQuota: 0,
            discountPackageExpireAt: '',
            hasPurchasedDiscountPackage: false,
        };
    } else {
        user.value = {
            id: '1',
            name: '王经理',
            email: email || 'admin@company.com',
            level: 'free',
            levelLabel: '普通用户',
            levelColor: 'bg-slate-500',
            planName: '免费版',
            quota: 0,
            usedQuota: 0,
            balance: 0,
            expireDate: '',
            company: '北京中宏安科技发展有限公司',
            companyVerified: false,
            hasPurchasedSingle: false,
            hasPurchasedEnterprise: false,
            discountPackageQuota: 0,
            discountPackageExpireAt: '',
            hasPurchasedDiscountPackage: false,
        };
    }
    
    syncUser();
    
    // 登录/注册后若未购买过特惠套餐，弹出推荐弹窗
    if (user.value && !user.value.hasPurchasedDiscountPackage) {
      setTimeout(() => {
        isDiscountModalOpen.value = true;
        discountModalCanClose.value = !isNewUser; // 注册用户不可关闭，登录用户可关闭
      }, 500);
    }
    
    return true;
  };

  const logout = () => {
    user.value = null;
    localStorage.removeItem('user');
    localStorage.removeItem('userData'); // Clear target session too
    localStorage.removeItem('userPassword');
  };

  const addQuota = (amount: number, type: 'single' | 'enterprise' | 'discount') => {
    if (!user.value) return;
    
    user.value.quota += amount;
    
    if (type === 'enterprise') {
       // Extend expire date by 1 year
       const currentExpire = user.value.expireDate ? new Date(user.value.expireDate) : new Date();
       currentExpire.setFullYear(currentExpire.getFullYear() + 1);
       user.value.expireDate = currentExpire.toISOString().split('T')[0];
       user.value.level = 'enterprise';
       user.value.levelLabel = '企业年费会员';
       user.value.planName = '企业年费会员 (已续费)';
       user.value.hasPurchasedEnterprise = true;
    } else if (type === 'single') {
       // 购买单次体验，如果之前没有购买过企业版，则设置为个人会员
       if (!user.value.hasPurchasedEnterprise) {
         user.value.level = 'personal';
         user.value.levelLabel = '个人会员';
         user.value.planName = '个人会员';
         user.value.hasPurchasedSingle = true;
       }
    } else if (type === 'discount') {
       // 购买马年特惠套餐（20次，一个月有效）
       user.value.discountPackageQuota = (user.value.discountPackageQuota || 0) + 20;
       const expire = new Date();
       expire.setDate(expire.getDate() + 30);
       user.value.discountPackageExpireAt = expire.toISOString().split('T')[0];
       // 特惠套餐也增加总额度
       user.value.quota += amount;
    }

    syncUser();
  };

  const openDiscountModal = (options?: { canClose?: boolean }) => {
    discountModalCanClose.value = options?.canClose !== false;
    isDiscountModalOpen.value = true;
  };

  const closeDiscountModal = () => {
    isDiscountModalOpen.value = false;
    discountModalCanClose.value = true;
  };

  const verifyCompany = (certType: 'businessLicense' | 'dingtalk', file: File) => {
    if (!user.value) return Promise.resolve(false);
    
    // Check if already verified (to avoid duplicate rewards)
    const wasAlreadyVerified = user.value.companyVerified === true;
    
    // Simulate API call
    return new Promise<boolean>((resolve) => {
      setTimeout(() => {
        user.value!.companyVerified = true;
        
        // Add 5 credits as reward for first-time verification
        if (!wasAlreadyVerified) {
          user.value!.quota += 5;
        }
        
        syncUser();
        resolve(true);
      }, 1000);
    });
  };

  const syncUser = () => {
    if (!user.value) return;
    
    // 根据消费记录更新会员等级显示
    // 如果用户购买过单次体验或企业版，则不是"普通用户"
    const hasAnyPurchase = user.value.hasPurchasedSingle || user.value.hasPurchasedEnterprise;
    if (hasAnyPurchase && user.value.level === 'free') {
      // 如果购买过单次但没有购买过企业版，应该是个人会员
      if (user.value.hasPurchasedSingle && !user.value.hasPurchasedEnterprise) {
        user.value.level = 'personal';
        user.value.levelLabel = '个人会员';
        user.value.planName = '个人会员';
      }
    } else if (!hasAnyPurchase && user.value.level !== 'enterprise') {
      // 完全没有购买记录（包括企业认证通过但未消费），显示为普通用户
      user.value.level = 'free';
      user.value.levelLabel = '普通用户';
      user.value.planName = '免费版';
    }
    
    localStorage.setItem('user', JSON.stringify(user.value));

    // Sync to Target Platform (test1 - 副本)
    const targetUser = {
      username: user.value.email, // Use email as username
      name: user.value.name,
      role: user.value.levelLabel,
      avatar: 'https://picsum.photos/100/100', // Default
      company: user.value.company || '北京中宏安科技发展有限公司',
      phone: '138****8888', // Mock
      email: user.value.email,
      isEnterprise: user.value.level === 'enterprise',
      isPersonal: user.value.level === 'personal', // 个人会员标识
      enterprisePacks: user.value.hasPurchasedEnterprise ? 5 : 0,
      singlePacks: user.value.hasPurchasedSingle ? 1 : 0,
      totalCredits: user.value.quota,
      usedCredits: user.value.usedQuota,
      expireDate: user.value.expireDate || '2024-12-31',
      companyVerified: user.value.companyVerified || false
    };
    localStorage.setItem('userData', JSON.stringify(targetUser));
    localStorage.setItem('userPassword', 'admin'); // Mock password
  };

  return {
    user,
    isLoggedIn,
    isLoginOpen,
    isDiscountModalOpen,
    discountModalCanClose,
    login,
    logout,
    openLogin: () => isLoginOpen.value = true,
    closeLogin: () => isLoginOpen.value = false,
    openDiscountModal,
    closeDiscountModal,
    addQuota,
    syncUser,
    verifyCompany
  };
}

export function useUser(): UserStore {
  const store = inject(UserStoreKey);
  if (!store) {
    throw new Error('UserStore not provided');
  }
  return store;
}

export function provideUserStore(app: App, store: UserStore) {
  app.provide(UserStoreKey, store);
}
