import { ref, computed } from 'vue';
import type { Notification } from '../types/admin';

const notifications = ref<Notification[]>([]);

// 初始化模拟通知
const initMockNotifications = () => {
  const now = new Date();
  
  const mockNotifications: Notification[] = [
    {
      id: 'notif_001',
      type: 'consult',
      title: '新的咨询表单',
      content: '用户 王经理 提交了一条新的咨询表单，请及时处理',
      link: '/admin/consults',
      priority: 'high',
      isRead: false,
      createdAt: new Date(now.getTime() - 5 * 60 * 1000).toISOString() // 5分钟前
    },
    {
      id: 'notif_002',
      type: 'order',
      title: '新订单支付成功',
      content: '订单 ORD001 已支付完成，金额 ¥25000',
      link: '/admin/orders',
      priority: 'normal',
      isRead: false,
      createdAt: new Date(now.getTime() - 15 * 60 * 1000).toISOString() // 15分钟前
    },
    {
      id: 'notif_003',
      type: 'user',
      title: '新用户注册',
      content: '用户 张总监 完成注册，来自 某建筑设计院',
      link: '/admin/users',
      priority: 'low',
      isRead: true,
      createdAt: new Date(now.getTime() - 30 * 60 * 1000).toISOString(), // 30分钟前
      readAt: new Date(now.getTime() - 20 * 60 * 1000).toISOString()
    },
    {
      id: 'notif_004',
      type: 'consult',
      title: '超时咨询提醒',
      content: '有 3 条咨询表单超过4小时未处理，请尽快处理',
      link: '/admin/consults',
      priority: 'urgent',
      isRead: false,
      createdAt: new Date(now.getTime() - 60 * 60 * 1000).toISOString() // 1小时前
    },
    {
      id: 'notif_005',
      type: 'project',
      title: '项目分析完成',
      content: '项目 "某市政道路建设项目" 分析已完成',
      link: '/admin/projects',
      priority: 'normal',
      isRead: true,
      createdAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(), // 2小时前
      readAt: new Date(now.getTime() - 90 * 60 * 1000).toISOString()
    },
    {
      id: 'notif_006',
      type: 'system',
      title: '系统维护通知',
      content: '系统将于今晚 22:00-23:00 进行维护升级，请提前做好准备',
      priority: 'high',
      isRead: false,
      createdAt: new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString() // 3小时前
    },
    {
      id: 'notif_007',
      type: 'order',
      title: '订单待支付提醒',
      content: '有 2 个订单已创建超过24小时仍未支付',
      link: '/admin/orders',
      priority: 'normal',
      isRead: true,
      createdAt: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(), // 1天前
      readAt: new Date(now.getTime() - 20 * 60 * 60 * 1000).toISOString()
    }
  ];
  
  notifications.value = mockNotifications;
  saveNotifications();
};

// 数据持久化
const saveNotifications = () => {
  localStorage.setItem('admin_notifications', JSON.stringify(notifications.value));
};

const loadNotifications = () => {
  const saved = localStorage.getItem('admin_notifications');
  if (saved) {
    try {
      notifications.value = JSON.parse(saved);
    } catch (e) {
      initMockNotifications();
    }
  } else {
    initMockNotifications();
  }
};

// 初始加载
if (notifications.value.length === 0) {
  loadNotifications();
}

export function useNotification() {
  // 未读通知数量
  const unreadCount = computed(() => 
    notifications.value.filter(n => !n.isRead).length
  );
  
  // 按类型筛选
  const getNotificationsByType = (type?: string) => {
    if (!type || type === 'all') {
      return notifications.value;
    }
    return notifications.value.filter(n => n.type === type);
  };
  
  // 按优先级筛选
  const getNotificationsByPriority = (priority: string) => {
    return notifications.value.filter(n => n.priority === priority);
  };
  
  // 未读通知
  const unreadNotifications = computed(() => 
    notifications.value.filter(n => !n.isRead)
  );
  
  // 已读通知
  const readNotifications = computed(() => 
    notifications.value.filter(n => n.isRead)
  );
  
  // 按类型统计未读数
  const unreadCountByType = computed(() => {
    const counts: Record<string, number> = {
      system: 0,
      order: 0,
      user: 0,
      consult: 0,
      project: 0
    };
    
    notifications.value.forEach(n => {
      if (!n.isRead) {
        counts[n.type]++;
      }
    });
    
    return counts;
  });
  
  // 标记为已读
  const markAsRead = (id: string) => {
    const notification = notifications.value.find(n => n.id === id);
    if (notification && !notification.isRead) {
      notification.isRead = true;
      notification.readAt = new Date().toISOString();
      saveNotifications();
    }
  };
  
  // 标记为未读
  const markAsUnread = (id: string) => {
    const notification = notifications.value.find(n => n.id === id);
    if (notification && notification.isRead) {
      notification.isRead = false;
      notification.readAt = undefined;
      saveNotifications();
    }
  };
  
  // 标记全部为已读
  const markAllAsRead = () => {
    const now = new Date().toISOString();
    notifications.value.forEach(n => {
      if (!n.isRead) {
        n.isRead = true;
        n.readAt = now;
      }
    });
    saveNotifications();
  };
  
  // 删除通知
  const deleteNotification = (id: string) => {
    const index = notifications.value.findIndex(n => n.id === id);
    if (index > -1) {
      notifications.value.splice(index, 1);
      saveNotifications();
    }
  };
  
  // 批量删除
  const deleteNotifications = (ids: string[]) => {
    notifications.value = notifications.value.filter(n => !ids.includes(n.id));
    saveNotifications();
  };
  
  // 清空已读通知
  const clearReadNotifications = () => {
    notifications.value = notifications.value.filter(n => !n.isRead);
    saveNotifications();
  };
  
  // 清空所有通知
  const clearAllNotifications = () => {
    notifications.value = [];
    saveNotifications();
  };
  
  // 添加新通知
  const addNotification = (notification: Omit<Notification, 'id' | 'isRead' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    
    notifications.value.unshift(newNotification);
    saveNotifications();
    
    return newNotification.id;
  };
  
  // 根据ID获取通知
  const getNotificationById = (id: string) => {
    return notifications.value.find(n => n.id === id);
  };
  
  return {
    notifications,
    unreadCount,
    unreadNotifications,
    readNotifications,
    unreadCountByType,
    getNotificationsByType,
    getNotificationsByPriority,
    getNotificationById,
    markAsRead,
    markAsUnread,
    markAllAsRead,
    deleteNotification,
    deleteNotifications,
    clearReadNotifications,
    clearAllNotifications,
    addNotification
  };
}
