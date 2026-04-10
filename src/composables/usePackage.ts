import { ref, computed } from 'vue';
import type { Package, UserPackage, UsageRecord, ExpirationRecord } from '../types/admin';

const packages = ref<Package[]>([]);
const userPackages = ref<UserPackage[]>([]);
const usageRecords = ref<UsageRecord[]>([]);
const expirationRecords = ref<ExpirationRecord[]>([]);

// 初始化模拟套餐数据
const initMockPackages = () => {
  const now = new Date();
  const mockPackages: Package[] = [
    // 标准版套餐
    {
      id: 'pkg_std_001',
      name: '单次清标体验',
      type: 'standard',
      category: '单次',
      credits: 1,
      duration: 7,
      originalPrice: 800,
      salePrice: 600,
      displayOrder: 1,
      isEnabled: true,
      description: '适合首次体验用户，快速了解系统功能',
      features: ['1次清标分析', '7天有效期', '基础功能', '在线客服支持'],
      badge: '体验',
      createdAt: now.toISOString(),
      updatedAt: now.toISOString()
    },
    {
      id: 'pkg_std_002',
      name: '企业月度会员',
      type: 'standard',
      category: '月度',
      credits: 10,
      duration: 30,
      originalPrice: 5000,
      discountPrice: 4500,
      salePrice: 4500,
      displayOrder: 3,
      isEnabled: true,
      description: '适合中小型企业，月度项目需求',
      features: ['10次清标分析', '30天有效期', '全部功能', '专属客服', '数据导出'],
      badge: '推荐',
      createdAt: now.toISOString(),
      updatedAt: now.toISOString()
    },
    {
      id: 'pkg_std_003',
      name: '企业年费会员',
      type: 'standard',
      category: '年度',
      credits: 50,
      duration: 365,
      originalPrice: 30000,
      discountPrice: 25000,
      salePrice: 25000,
      displayOrder: 5,
      isEnabled: true,
      description: '适合大型企业，长期稳定使用',
      features: ['50次清标分析', '365天有效期', '全部功能', 'VIP专属客服', '数据导出', '优先支持'],
      badge: '热销',
      createdAt: now.toISOString(),
      updatedAt: now.toISOString()
    },
    // 活动版套餐（马年特惠）
    {
      id: 'pkg_act_001',
      name: '马年特惠套餐',
      type: 'activity',
      category: '活动',
      credits: 10,
      duration: 30,
      originalPrice: 6000,
      discountPrice: 399,
      salePrice: 399,
      activityStartDate: '2026-02-01',
      activityEndDate: '2026-02-29',
      displayOrder: 2,
      isEnabled: true,
      purchaseLimit: 1,
      description: '马年限时特惠！20次仅需399元',
      features: ['20次清标分析', '30天有效期', '全部功能', '限时优惠'],
      badge: '限时',
      createdAt: now.toISOString(),
      updatedAt: now.toISOString()
    },
    {
      id: 'pkg_act_002',
      name: '新用户专享',
      type: 'activity',
      category: '活动',
      credits: 5,
      duration: 15,
      originalPrice: 2500,
      discountPrice: 199,
      salePrice: 199,
      activityStartDate: '2026-02-01',
      activityEndDate: '2026-03-31',
      displayOrder: 4,
      isEnabled: true,
      purchaseLimit: 1,
      description: '新用户专享优惠，首次购买特惠价',
      features: ['5次清标分析', '15天有效期', '全部功能', '新人专享'],
      badge: '新人',
      createdAt: now.toISOString(),
      updatedAt: now.toISOString()
    },
    // 9.9元限时特惠套餐（限定注册时间用户）
    {
      id: 'pkg_act_003',
      name: '限时特惠套餐',
      type: 'activity',
      category: '活动',
      credits: 10,
      duration: 8,
      originalPrice: 99,
      discountPrice: 9.9,
      salePrice: 9.9,
      activityStartDate: '2026-03-02',
      activityEndDate: '2026-03-09',
      displayOrder: 1, // 最高优先级显示
      isEnabled: true,
      purchaseLimit: 1,
      description: '新春特惠！仅限2月16-22日注册新用户购买，权益2月25日发放',
      features: ['14次清标分析（7天×2次/天）', '权益2月25日发放', '7天有效期', '限时特惠'],
      badge: '新春',
      // 核心：用户注册时间限制
      userRegisterStartDate: '2026-02-16',
      userRegisterEndDate: '2026-02-22',
      // 核心：延迟发放
      immediateDelivery: false,
      benefitDeliveryDate: '2026-02-25',
      createdAt: now.toISOString(),
      updatedAt: now.toISOString()
    }
  ];
  
  packages.value = mockPackages;
  savePackages();
};

// 数据持久化
const savePackages = () => {
  localStorage.setItem('admin_packages', JSON.stringify(packages.value));
};

const saveUserPackages = () => {
  localStorage.setItem('user_packages', JSON.stringify(userPackages.value));
};

const saveUsageRecords = () => {
  localStorage.setItem('usage_records', JSON.stringify(usageRecords.value));
};

const saveExpirationRecords = () => {
  localStorage.setItem('expiration_records', JSON.stringify(expirationRecords.value));
};

// 初始化数据
const loadPackages = () => {
  const saved = localStorage.getItem('admin_packages');
  if (saved) {
    try {
      const loadedPackages = JSON.parse(saved);
      // ===== 兼容性处理：为老套餐数据补充新字段的默认值 =====
      packages.value = loadedPackages.map((pkg: any) => ({
        ...pkg,
        // 如果没有用户注册时间限制字段，保持为 undefined（不限制）
        userRegisterStartDate: pkg.userRegisterStartDate || undefined,
        userRegisterEndDate: pkg.userRegisterEndDate || undefined,
        // 如果没有 immediateDelivery 字段，默认为 undefined（立即发放）
        immediateDelivery: pkg.immediateDelivery !== undefined ? pkg.immediateDelivery : undefined,
        // 如果没有 benefitDeliveryDate，保持为 undefined
        benefitDeliveryDate: pkg.benefitDeliveryDate || undefined
      }));
    } catch (e) {
      initMockPackages();
    }
  } else {
    initMockPackages();
  }
};

const loadUserPackages = () => {
  const saved = localStorage.getItem('user_packages');
  if (saved) {
    try {
      const loadedPackages = JSON.parse(saved);
      // ===== 兼容性处理：为老数据补充新字段 =====
      userPackages.value = loadedPackages.map((pkg: any) => ({
        ...pkg,
        // 如果没有 deliveryStatus 字段，默认为 'delivered'（已发放）
        deliveryStatus: pkg.deliveryStatus || 'delivered',
        // 如果没有 scheduledDeliveryDate，保持为 undefined
        scheduledDeliveryDate: pkg.scheduledDeliveryDate || undefined,
        // 兼容老的 status，如果是 'active' 且没有 deliveryStatus，确保是 delivered
        status: pkg.status || 'active'
      }));
    } catch (e) {
      userPackages.value = [];
    }
  }
};

const loadUsageRecords = () => {
  const saved = localStorage.getItem('usage_records');
  if (saved) {
    try {
      usageRecords.value = JSON.parse(saved);
    } catch (e) {
      usageRecords.value = [];
    }
  }
};

// 活动套餐到期自动下架（加载后执行一次，持久化已过期套餐的停用状态）
function applyExpiredPackageDisable() {
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  let hasChanges = false;
  packages.value.forEach((pkg: any) => {
    if (!pkg.isEnabled) return;
    const endDateStr = pkg.activityEndDate;
    if (!endDateStr) return;
    const endDate = new Date(endDateStr);
    endDate.setHours(23, 59, 59, 999);
    if (today > endDate) {
      pkg.isEnabled = false;
      pkg.updatedAt = new Date().toISOString();
      hasChanges = true;
    }
  });
  if (hasChanges) savePackages();
}

// 初始加载
if (packages.value.length === 0) {
  loadPackages();
  applyExpiredPackageDisable();
}
if (userPackages.value.length === 0) {
  loadUserPackages();
}
if (usageRecords.value.length === 0) {
  loadUsageRecords();
}

export function usePackage() {
  // ==================== 套餐管理（后台） ====================
  
  // 新增套餐
  const addPackage = (pkg: Omit<Package, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newPackage: Package = {
      ...pkg,
      id: `pkg_${pkg.type}_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    packages.value.push(newPackage);
    packages.value.sort((a, b) => a.displayOrder - b.displayOrder);
    savePackages();
    
    return newPackage.id;
  };
  
  // 更新套餐
  const updatePackage = (id: string, updates: Partial<Package>) => {
    const index = packages.value.findIndex(p => p.id === id);
    if (index !== -1) {
      packages.value[index] = {
        ...packages.value[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      packages.value.sort((a, b) => a.displayOrder - b.displayOrder);
      savePackages();
      return true;
    }
    return false;
  };
  
  // 删除套餐
  const deletePackage = (id: string) => {
    packages.value = packages.value.filter(p => p.id !== id);
    savePackages();
  };
  
  // 启用/停用套餐
  const togglePackageStatus = (id: string) => {
    const pkg = packages.value.find(p => p.id === id);
    if (pkg) {
      pkg.isEnabled = !pkg.isEnabled;
      pkg.updatedAt = new Date().toISOString();
      savePackages();
      return pkg.isEnabled;
    }
    return false;
  };
  
  // ==================== 套餐购买与发放 ====================
  
  // 检查用户注册时间是否符合套餐限制
  const checkUserRegistrationEligibility = (
    userRegisteredAt: string, 
    pkg: Package
  ): { eligible: boolean; message: string } => {
    // 如果套餐没有设置注册时间限制，则所有用户都可以购买
    if (!pkg.userRegisterStartDate || !pkg.userRegisterEndDate) {
      return { eligible: true, message: '无注册时间限制' };
    }
    
    const userRegisterDate = new Date(userRegisteredAt);
    const startDate = new Date(pkg.userRegisterStartDate);
    const endDate = new Date(pkg.userRegisterEndDate);
    
    // 结束日期包含当天的23:59:59
    endDate.setHours(23, 59, 59, 999);
    
    if (userRegisterDate < startDate || userRegisterDate > endDate) {
      const startStr = startDate.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
      const endStr = endDate.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
      return { 
        eligible: false, 
        message: `该套餐仅限${startStr}至${endStr}注册的用户购买` 
      };
    }
    
    return { eligible: true, message: '符合注册时间要求' };
  };
  
  // 检查用户是否可以购买（扩展版）
  const canUserPurchase = (
    userId: string, 
    packageId: string,
    userRegisteredAt?: string
  ): { canPurchase: boolean; message: string } => {
    const pkg = packages.value.find(p => p.id === packageId);
    if (!pkg) {
      return { canPurchase: false, message: '套餐不存在' };
    }
    
    if (!pkg.isEnabled) {
      return { canPurchase: false, message: '套餐已下架' };
    }
    
    // 检查活动时间
    if (pkg.type === 'activity' && pkg.activityStartDate && pkg.activityEndDate) {
      const now = new Date();
      const start = new Date(pkg.activityStartDate);
      const end = new Date(pkg.activityEndDate);
      end.setHours(23, 59, 59, 999);
      
      if (now < start) {
        return { canPurchase: false, message: '活动尚未开始' };
      }
      if (now > end) {
        return { canPurchase: false, message: '活动已结束' };
      }
    }
    
    // ===== 核心新增：检查用户注册时间限制 =====
    if (userRegisteredAt) {
      const eligibilityCheck = checkUserRegistrationEligibility(userRegisteredAt, pkg);
      if (!eligibilityCheck.eligible) {
        return { canPurchase: false, message: eligibilityCheck.message };
      }
    }
    
    // 检查购买次数限制
    if (pkg.purchaseLimit) {
      const userPurchaseCount = userPackages.value.filter(
        up => up.userId === userId && up.packageId === packageId
      ).reduce((sum, up) => sum + up.purchaseCount, 0);
      
      if (userPurchaseCount >= pkg.purchaseLimit) {
        return { 
          canPurchase: false, 
          message: `该套餐限购${pkg.purchaseLimit}次，您已达到购买上限` 
        };
      }
    }
    
    return { canPurchase: true, message: '可以购买' };
  };
  
  // 购买套餐（发放给用户）- 支持延迟发放
  const purchasePackage = (
    userId: string, 
    packageId: string,
    userRegisteredAt?: string
  ): { success: boolean; message: string; userPackageId?: string; isPending?: boolean } => {
    const checkResult = canUserPurchase(userId, packageId, userRegisteredAt);
    if (!checkResult.canPurchase) {
      return { success: false, message: checkResult.message };
    }
    
    const pkg = packages.value.find(p => p.id === packageId);
    if (!pkg) {
      return { success: false, message: '套餐不存在' };
    }
    
    const now = new Date();
    const expireDate = new Date(now.getTime() + pkg.duration * 24 * 60 * 60 * 1000);
    
    // ===== 核心新增：判断是否延迟发放 =====
    const isImmediateDelivery = pkg.immediateDelivery !== false; // 默认 true
    const deliveryStatus: 'pending' | 'delivered' = isImmediateDelivery ? 'delivered' : 'pending';
    const initialStatus: 'active' | 'pending' = isImmediateDelivery ? 'active' : 'pending';
    
    // 如果延迟发放，初始剩余次数为 0，等待发放后才能使用
    const initialRemainingCredits = isImmediateDelivery ? pkg.credits : 0;
    
    // 检查是否已有相同套餐
    const existingPackage = userPackages.value.find(
      up => up.userId === userId && 
            up.packageId === packageId && 
            (up.status === 'active' || up.status === 'pending')
    );
    
    if (existingPackage) {
      // 相同套餐叠加
      existingPackage.totalCredits += pkg.credits;
      
      // 如果是立即发放，叠加剩余次数；如果是延迟发放，暂不叠加
      if (isImmediateDelivery) {
        existingPackage.remainingCredits += pkg.credits;
      }
      
      existingPackage.purchaseCount += 1;
      
      // 时间叠加规则
      if (pkg.type === 'standard') {
        // 标准版：从当前到期日顺延
        const currentExpire = new Date(existingPackage.expireDate);
        const newExpire = new Date(currentExpire.getTime() + pkg.duration * 24 * 60 * 60 * 1000);
        existingPackage.expireDate = newExpire.toISOString().split('T')[0];
      } else {
        // 活动版：取最晚的到期日
        const currentExpire = new Date(existingPackage.expireDate);
        existingPackage.expireDate = currentExpire > expireDate 
          ? existingPackage.expireDate 
          : expireDate.toISOString().split('T')[0];
      }
      
      saveUserPackages();
      
      const message = isImmediateDelivery 
        ? `购买成功！已叠加到现有${pkg.name}` 
        : `购买成功！权益将于${pkg.benefitDeliveryDate}发放`;
      
      return { 
        success: true, 
        message,
        userPackageId: existingPackage.id,
        isPending: !isImmediateDelivery
      };
    } else {
      // 新购买的套餐
      const priority = pkg.type === 'activity' ? 1 : 2; // 活动版优先级更高
      
      const newUserPackage: UserPackage = {
        id: `up_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        userId,
        packageId: pkg.id,
        packageName: pkg.name,
        packageType: pkg.type,
        totalCredits: pkg.credits,
        usedCredits: 0,
        remainingCredits: initialRemainingCredits,
        purchaseDate: now.toISOString(),
        expireDate: expireDate.toISOString().split('T')[0],
        status: initialStatus,
        priority: priority,
        purchasePrice: pkg.salePrice,
        purchaseCount: 1,
        // 新增字段
        deliveryStatus: deliveryStatus,
        scheduledDeliveryDate: pkg.benefitDeliveryDate || undefined
      };
      
      userPackages.value.push(newUserPackage);
      saveUserPackages();
      
      const message = isImmediateDelivery 
        ? '购买成功！' 
        : `购买成功！权益将于${pkg.benefitDeliveryDate}发放`;
      
      return { 
        success: true, 
        message,
        userPackageId: newUserPackage.id,
        isPending: !isImmediateDelivery
      };
    }
  };
  
  // ==================== 套餐扣减（智能算法） ====================
  
  // ===== 核心新增：自动检查并发放待发放的权益 =====
  const autoDeliverPendingBenefits = (): number => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let deliveredCount = 0;
    
    userPackages.value.forEach(up => {
      if (up.deliveryStatus === 'pending' && up.scheduledDeliveryDate) {
        const deliveryDate = new Date(up.scheduledDeliveryDate);
        deliveryDate.setHours(0, 0, 0, 0);
        
        // 如果今天 >= 发放日期，则发放权益
        if (today >= deliveryDate) {
          up.deliveryStatus = 'delivered';
          up.status = 'active';
          up.remainingCredits = up.totalCredits - up.usedCredits;
          deliveredCount++;
          
          // 这里可以发送通知给用户（后续扩展）
          console.log(`[自动发放] 用户套餐 ${up.packageName} 已发放，剩余 ${up.remainingCredits} 次`);
        }
      }
    });
    
    if (deliveredCount > 0) {
      saveUserPackages();
    }
    
    return deliveredCount;
  };
  
  // 获取用户可用套餐（按扣减优先级排序）- 只包含已发放的套餐
  const getUserAvailablePackages = (userId: string): UserPackage[] => {
    const now = new Date();
    
    return userPackages.value
      .filter(up => 
        up.userId === userId && 
        up.status === 'active' && 
        // ===== 兼容性处理：deliveryStatus 为 undefined 时视为已发放 =====
        (up.deliveryStatus === 'delivered' || !up.deliveryStatus) && // 只包含已发放的套餐（兼容老数据）
        up.remainingCredits > 0 &&
        new Date(up.expireDate) > now
      )
      .sort((a, b) => {
        // 1. 活动版优先（priority 1 < priority 2）
        if (a.priority !== b.priority) {
          return a.priority - b.priority;
        }
        // 2. 同类型按到期时间（先到期的优先）
        if (a.expireDate !== b.expireDate) {
          return new Date(a.expireDate).getTime() - new Date(b.expireDate).getTime();
        }
        // 3. 同到期时间按购买时间（先购买的先用）
        return new Date(a.purchaseDate).getTime() - new Date(b.purchaseDate).getTime();
      });
  };
  
  // 扣减次数
  const deductCredits = (
    userId: string, 
    projectId: string, 
    projectName: string,
    creditsToDeduct: number = 1
  ): { success: boolean; message: string; record?: UsageRecord } => {
    const availablePackages = getUserAvailablePackages(userId);
    
    if (availablePackages.length === 0) {
      return { success: false, message: '没有可用的套餐次数' };
    }
    
    // 从第一个可用套餐扣减
    const targetPackage = availablePackages[0];
    
    if (targetPackage.remainingCredits < creditsToDeduct) {
      return { 
        success: false, 
        message: `当前套餐剩余次数不足（仅剩${targetPackage.remainingCredits}次）` 
      };
    }
    
    // 扣减
    targetPackage.usedCredits += creditsToDeduct;
    targetPackage.remainingCredits -= creditsToDeduct;
    
    if (targetPackage.remainingCredits === 0) {
      targetPackage.status = 'exhausted';
    }
    
    saveUserPackages();
    
    // 计算总剩余次数
    const totalRemaining = availablePackages.reduce((sum, up) => sum + up.remainingCredits, 0);
    
    // 记录使用日志
    const record: UsageRecord = {
      id: `usage_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      userPackageId: targetPackage.id,
      packageId: targetPackage.packageId,
      packageName: targetPackage.packageName,
      packageType: targetPackage.packageType,
      projectId,
      projectName,
      creditsDeducted: creditsToDeduct,
      remainingCredits: targetPackage.remainingCredits,
      totalRemainingCredits: totalRemaining,
      deductedAt: new Date().toISOString()
    };
    
    usageRecords.value.unshift(record);
    saveUsageRecords();
    
    return { 
      success: true, 
      message: `已扣减${creditsToDeduct}次，剩余${totalRemaining}次`,
      record
    };
  };
  
  // 活动/限时套餐到期后自动下架（有时间期限的套餐）
  const autoDisableExpiredPackages = () => {
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    let hasChanges = false;

    packages.value.forEach(pkg => {
      if (!pkg.isEnabled) return;
      // 仅处理有活动结束日期的套餐（活动版或任何带 activityEndDate 的套餐）
      const endDateStr = pkg.activityEndDate;
      if (!endDateStr) return;

      const endDate = new Date(endDateStr);
      endDate.setHours(23, 59, 59, 999);
      if (today > endDate) {
        pkg.isEnabled = false;
        pkg.updatedAt = new Date().toISOString();
        hasChanges = true;
      }
    });

    if (hasChanges) {
      savePackages();
    }
  };

  // 检查并处理过期套餐
  const checkAndExpirePackages = () => {
    const now = new Date();
    let hasChanges = false;
    
    userPackages.value.forEach(up => {
      if (up.status === 'active' && new Date(up.expireDate) <= now) {
        // 套餐过期
        up.status = 'expired';
        hasChanges = true;
        
        // 如果还有剩余次数，记录过期事件
        if (up.remainingCredits > 0) {
          const expRecord: ExpirationRecord = {
            id: `exp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            userId: up.userId,
            userPackageId: up.id,
            packageName: up.packageName,
            packageType: up.packageType,
            expiredCredits: up.remainingCredits,
            expireDate: up.expireDate,
            reason: 'time_expired',
            createdAt: new Date().toISOString()
          };
          
          expirationRecords.value.unshift(expRecord);
          saveExpirationRecords();
        }
      }
    });
    
    if (hasChanges) {
      saveUserPackages();
    }
  };
  
  // ===== 核心新增：综合检查任务（过期检查 + 自动发放 + 套餐到期下架） =====
  const runScheduledTasks = () => {
    autoDisableExpiredPackages(); // 有时间期限的套餐到期后自动下架
    checkAndExpirePackages();
    autoDeliverPendingBenefits();
  };
  
  // 定期检查（每小时）
  setInterval(runScheduledTasks, 60 * 60 * 1000);
  
  // 页面加载时立即执行一次
  runScheduledTasks();
  
  // ==================== 统计信息 ====================
  
  // ===== 核心新增：根据用户资格过滤可见套餐 =====
  const getAvailablePackagesForUser = (userRegisteredAt?: string): Package[] => {
    return packages.value
      .filter(pkg => {
        // 只显示启用的套餐
        if (!pkg.isEnabled) return false;
        
        // 检查活动时间
        if (pkg.type === 'activity' && pkg.activityStartDate && pkg.activityEndDate) {
          const now = new Date();
          const start = new Date(pkg.activityStartDate);
          const end = new Date(pkg.activityEndDate);
          end.setHours(23, 59, 59, 999);
          
          if (now < start || now > end) return false;
        }
        
        // 检查用户注册时间限制
        if (userRegisteredAt && pkg.userRegisterStartDate && pkg.userRegisterEndDate) {
          const eligibility = checkUserRegistrationEligibility(userRegisteredAt, pkg);
          if (!eligibility.eligible) return false;
        }
        
        return true;
      })
      .sort((a, b) => a.displayOrder - b.displayOrder);
  };
  
  // 获取用户总可用次数（只计算已发放的套餐）
  const getUserTotalCredits = (userId: string): number => {
    return getUserAvailablePackages(userId)
      .reduce((sum, up) => sum + up.remainingCredits, 0);
  };
  
  // 获取用户套餐列表（分类）
  const getUserPackagesByType = (userId: string) => {
    const userPkgs = userPackages.value.filter(up => up.userId === userId);
    
    return {
      activity: userPkgs.filter(up => up.packageType === 'activity'),
      standard: userPkgs.filter(up => up.packageType === 'standard')
    };
  };
  
  // 获取用户使用记录
  const getUserUsageRecords = (userId: string, limit?: number) => {
    const records = usageRecords.value.filter(r => r.userId === userId);
    return limit ? records.slice(0, limit) : records;
  };
  
  // 计算套餐统计
  const packageStats = computed(() => {
    const enabled = packages.value.filter(p => p.isEnabled);
    const disabled = packages.value.filter(p => !p.isEnabled);
    const standard = packages.value.filter(p => p.type === 'standard');
    const activity = packages.value.filter(p => p.type === 'activity');
    
    return {
      total: packages.value.length,
      enabled: enabled.length,
      disabled: disabled.length,
      standard: standard.length,
      activity: activity.length
    };
  });
  
  // 活动版套餐
  const activityPackages = computed(() => 
    packages.value.filter(p => p.type === 'activity')
  );
  
  // 标准版套餐
  const standardPackages = computed(() => 
    packages.value.filter(p => p.type === 'standard')
  );
  
  // 启用的套餐
  const enabledPackages = computed(() => 
    packages.value.filter(p => p.isEnabled)
  );
  
  return {
    packages,
    userPackages,
    usageRecords,
    expirationRecords,
    packageStats,
    activityPackages,
    standardPackages,
    enabledPackages,
    
    // 套餐管理
    addPackage,
    updatePackage,
    deletePackage,
    togglePackageStatus,
    
    // 套餐购买
    checkUserRegistrationEligibility, // 新增
    canUserPurchase,
    purchasePackage,
    getAvailablePackagesForUser, // 新增：根据用户过滤套餐
    
    // 套餐扣减与发放
    getUserAvailablePackages,
    deductCredits,
    checkAndExpirePackages,
    autoDeliverPendingBenefits, // 新增：自动发放
    runScheduledTasks, // 新增：综合定时任务
    
    // 统计查询
    getUserTotalCredits,
    getUserPackagesByType,
    getUserUsageRecords
  };
}
