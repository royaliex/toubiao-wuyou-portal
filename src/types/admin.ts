// 后台管理系统类型定义

export interface Admin {
  id: string;
  username: string;
  name: string;
  email: string;
  role: 'super_admin' | 'admin' | 'operator';
  roleLabel: string;
  avatar?: string;
  createdAt: string;
}

export interface ConsultForm {
  id: string;
  source: 'home' | 'pricing' | 'private_deployment' | 'partner';
  sourceLabel: string;
  company: string;
  name: string;
  phone: string;
  ip: string;
  userEmail?: string;
  userId?: string;
  email?: string;
  cooperationType?: string;
  message?: string;
  submittedAt: string;
  isProcessed: boolean;
  processedAt?: string;
  processedBy?: string;
  note?: string;
  isOverdue: boolean;
  assignedTo?: string;
  assignedToName?: string;
  assignedAt?: string;
}

// 客服人员信息
export interface CustomerService {
  id: string;
  name: string;
  wechatId: string; // 企业微信ID
  department: string; // 部门
  phone: string;
  email: string;
  status: 'online' | 'offline' | 'busy'; // 在线状态
  workload: number; // 当前工作负载（未处理的表单数）
  avatar?: string;
}

// 套餐管理
export interface Package {
  id: string;
  name: string; // 套餐名称
  type: 'standard' | 'activity'; // 套餐类型：标准版/活动版
  category: string; // 套餐分类（单次/月度/年度/季度）
  credits: number; // 权益次数
  duration: number; // 有效期（天数）
  originalPrice: number; // 原价
  discountPrice?: number; // 折扣价
  salePrice: number; // 最终销售价
  activityStartDate?: string; // 活动开始时间（活动版必填）
  activityEndDate?: string; // 活动结束时间（活动版必填）
  displayOrder: number; // 显示顺序（数字越小越靠前）
  isEnabled: boolean; // 是否启用
  purchaseLimit?: number; // 购买限制次数（null=不限制）
  description: string; // 套餐描述
  features: string[]; // 权益列表
  badge?: string; // 标签（如：热销、推荐）
  
  // ===== 用户注册时间限制（用于限定特定时间注册的用户才能购买） =====
  userRegisterStartDate?: string; // 可购买用户的注册开始日期（如：2026-02-16）
  userRegisterEndDate?: string; // 可购买用户的注册结束日期（如：2026-02-22）
  
  // ===== 权益延迟发放控制（用于购买后延迟发放权益的场景） =====
  immediateDelivery?: boolean; // 是否立即发放（true=购买即生效，false=延迟到benefitDeliveryDate，默认true）
  benefitDeliveryDate?: string; // 权益生效日期（如：2026-02-25），仅当immediateDelivery=false时生效
  
  createdAt: string;
  updatedAt: string;
}

// 用户套餐
export interface UserPackage {
  id: string;
  userId: string;
  packageId: string;
  packageName: string;
  packageType: 'standard' | 'activity';
  totalCredits: number; // 总次数
  usedCredits: number; // 已用次数
  remainingCredits: number; // 剩余次数
  purchaseDate: string; // 购买日期
  expireDate: string; // 到期日期
  status: 'active' | 'expired' | 'exhausted' | 'pending'; // 使用中/已过期/已用完/待发放
  priority: number; // 扣减优先级（数字越小越优先）
  purchasePrice: number; // 购买价格
  purchaseCount: number; // 该套餐购买次数（同一套餐多次购买的累计）
  
  // ===== 权益发放状态控制 =====
  deliveryStatus: 'pending' | 'delivered'; // pending=等待发放，delivered=已发放可用
  scheduledDeliveryDate?: string; // 计划发放日期（从套餐配置复制）
}

// 使用记录
export interface UsageRecord {
  id: string;
  userId: string;
  userPackageId: string;
  packageId: string;
  packageName: string;
  packageType: 'standard' | 'activity';
  projectId: string; // 使用的项目ID
  projectName: string; // 项目名称
  creditsDeducted: number; // 扣减次数
  remainingCredits: number; // 该套餐剩余次数
  totalRemainingCredits: number; // 所有套餐总剩余次数
  deductedAt: string;
  note?: string;
}

// 过期记录
export interface ExpirationRecord {
  id: string;
  userId: string;
  userPackageId: string;
  packageName: string;
  packageType: 'standard' | 'activity';
  expiredCredits: number; // 过期时剩余的次数
  expireDate: string;
  reason: 'time_expired' | 'activity_ended'; // 过期原因
  createdAt: string;
}

// 通知系统
export interface Notification {
  id: string;
  type: 'system' | 'order' | 'user' | 'consult' | 'project'; // 通知类型
  title: string; // 通知标题
  content: string; // 通知内容
  link?: string; // 跳转链接
  priority: 'low' | 'normal' | 'high' | 'urgent'; // 优先级
  isRead: boolean; // 是否已读
  createdAt: string; // 创建时间
  readAt?: string; // 阅读时间
}

export interface ProjectInfo {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  projectName: string;
  fileName: string;
  fileSize: number;
  status: 'processing' | 'completed' | 'failed';
  createdAt: string;
  completedAt?: string;
  analysisResult?: {
    riskLevel: 'low' | 'medium' | 'high';
    riskCount: number;
    complianceScore: number;
    suggestions: string[];
  };
}

export interface UserInfo {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  companyVerified: boolean;
  level: 'free' | 'personal' | 'enterprise' | 'private';
  levelLabel: string;
  quota: number;
  usedQuota: number;
  balance: number;
  totalSpent: number; // 累计消费
  lastLoginAt?: string;
  registeredAt: string;
  projectCount: number; // 项目数量
  orderCount: number; // 订单数量
}

export interface OrderInfo {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  title: string;
  planType: 'single' | 'enterprise' | 'discount' | 'private';
  amount: string;
  status: 'pending' | 'paid' | 'cancelled' | 'refunded';
  statusLabel: string;
  payMethod?: 'wechat' | 'alipay' | 'bank_transfer';
  createdAt: string;
  paidAt?: string;
  validity?: string;
  expireAt?: string;
  invoiceStatus?: 'none' | 'requested' | 'issued';
}

export interface AdminStats {
  // 今日数据
  todayConsults: number;
  todayUsers: number;
  todayOrders: number;
  todayRevenue: number;
  
  // 总计数据
  totalUsers: number;
  totalOrders: number;
  totalRevenue: number;
  totalProjects: number;
  
  // 待处理
  pendingConsults: number;
  overdueConsults: number;
  pendingOrders: number;
  
  // 趋势数据
  consultTrend: Array<{ date: string; count: number }>;
  revenueTrend: Array<{ date: string; amount: number }>;
  userGrowth: Array<{ date: string; count: number }>;
}

export interface AdminMessage {
  id: string;
  type: 'system' | 'user' | 'order';
  title: string;
  content: string;
  link?: string;
  isRead: boolean;
  createdAt: string;
}
