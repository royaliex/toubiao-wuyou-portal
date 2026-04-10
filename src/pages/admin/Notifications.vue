<template>
  <div class="space-y-6">
    <!-- 页头 -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-black text-slate-900">通知中心</h2>
        <p class="text-sm text-slate-500 mt-1">查看系统通知和待办提醒</p>
      </div>
      <div class="flex items-center gap-3">
        <button
          v-if="unreadCount > 0"
          @click="markAllAsRead"
          class="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 flex items-center gap-2"
        >
          <CheckCheck :size="16" />
          全部已读
        </button>
        <button
          @click="showSettings = true"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Settings :size="16" />
          通知设置
        </button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
      <div 
        @click="filterType = 'all'"
        class="bg-white rounded-xl p-4 border-2 cursor-pointer transition-all hover:shadow-md"
        :class="filterType === 'all' ? 'border-blue-500' : 'border-slate-200'"
      >
        <div class="text-sm text-slate-500">全部通知</div>
        <div class="text-2xl font-black text-slate-900 mt-1">{{ notifications.length }}</div>
      </div>
      <div 
        @click="filterType = 'consult'"
        class="bg-blue-50 rounded-xl p-4 border-2 cursor-pointer transition-all hover:shadow-md"
        :class="filterType === 'consult' ? 'border-blue-500' : 'border-blue-200'"
      >
        <div class="text-sm text-blue-600">咨询通知</div>
        <div class="text-2xl font-black text-blue-600 mt-1">
          {{ unreadCountByType.consult }}
          <span class="text-sm text-blue-400">/ {{ getNotificationsByType('consult').length }}</span>
        </div>
      </div>
      <div 
        @click="filterType = 'order'"
        class="bg-green-50 rounded-xl p-4 border-2 cursor-pointer transition-all hover:shadow-md"
        :class="filterType === 'order' ? 'border-green-500' : 'border-green-200'"
      >
        <div class="text-sm text-green-600">订单通知</div>
        <div class="text-2xl font-black text-green-600 mt-1">
          {{ unreadCountByType.order }}
          <span class="text-sm text-green-400">/ {{ getNotificationsByType('order').length }}</span>
        </div>
      </div>
      <div 
        @click="filterType = 'user'"
        class="bg-purple-50 rounded-xl p-4 border-2 cursor-pointer transition-all hover:shadow-md"
        :class="filterType === 'user' ? 'border-purple-500' : 'border-purple-200'"
      >
        <div class="text-sm text-purple-600">用户通知</div>
        <div class="text-2xl font-black text-purple-600 mt-1">
          {{ unreadCountByType.user }}
          <span class="text-sm text-purple-400">/ {{ getNotificationsByType('user').length }}</span>
        </div>
      </div>
      <div 
        @click="filterType = 'system'"
        class="bg-orange-50 rounded-xl p-4 border-2 cursor-pointer transition-all hover:shadow-md"
        :class="filterType === 'system' ? 'border-orange-500' : 'border-orange-200'"
      >
        <div class="text-sm text-orange-600">系统通知</div>
        <div class="text-2xl font-black text-orange-600 mt-1">
          {{ unreadCountByType.system }}
          <span class="text-sm text-orange-400">/ {{ getNotificationsByType('system').length }}</span>
        </div>
      </div>
    </div>

    <!-- 筛选栏 -->
    <div class="bg-white rounded-xl p-4 border border-slate-200 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <button
          @click="filterRead = 'all'"
          class="px-4 py-2 rounded-lg font-medium transition-all"
          :class="filterRead === 'all' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'"
        >
          全部 ({{ notifications.length }})
        </button>
        <button
          @click="filterRead = 'unread'"
          class="px-4 py-2 rounded-lg font-medium transition-all"
          :class="filterRead === 'unread' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'"
        >
          未读 ({{ unreadCount }})
        </button>
        <button
          @click="filterRead = 'read'"
          class="px-4 py-2 rounded-lg font-medium transition-all"
          :class="filterRead === 'read' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'"
        >
          已读 ({{ readNotifications.length }})
        </button>
      </div>
      <button
        v-if="readNotifications.length > 0"
        @click="clearRead"
        class="text-sm text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
      >
        <Trash2 :size="14" />
        清空已读
      </button>
    </div>

    <!-- 通知列表 -->
    <div class="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
      <div v-if="filteredNotifications.length === 0" class="text-center py-12 text-slate-500">
        <Bell :size="48" class="mx-auto mb-4 opacity-30" />
        <p>暂无通知</p>
      </div>
      
      <div 
        v-for="notif in filteredNotifications" 
        :key="notif.id"
        class="p-4 hover:bg-slate-50 transition-all cursor-pointer group"
        :class="{ 'bg-blue-50': !notif.isRead }"
        @click="handleNotificationClick(notif)"
      >
        <div class="flex items-start gap-4">
          <!-- 图标 -->
          <div 
            class="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
            :class="getTypeColor(notif.type)"
          >
            <component :is="getTypeIcon(notif.type)" :size="18" class="text-white" />
          </div>
          
          <!-- 内容 -->
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-4 mb-1">
              <div class="flex items-center gap-2">
                <h4 class="font-bold text-slate-900">{{ notif.title }}</h4>
                <span 
                  v-if="!notif.isRead"
                  class="w-2 h-2 bg-blue-600 rounded-full"
                ></span>
                <span 
                  v-if="notif.priority === 'urgent'"
                  class="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded"
                >
                  紧急
                </span>
                <span 
                  v-else-if="notif.priority === 'high'"
                  class="px-2 py-0.5 bg-orange-100 text-orange-600 text-xs font-bold rounded"
                >
                  重要
                </span>
              </div>
              <div class="flex items-center gap-2">
                <button
                  @click.stop="toggleRead(notif)"
                  class="p-1 text-slate-400 hover:text-blue-600 transition-all"
                  :title="notif.isRead ? '标记为未读' : '标记为已读'"
                >
                  <component :is="notif.isRead ? EyeOff : Eye" :size="16" />
                </button>
                <button
                  @click.stop="deleteNotification(notif.id)"
                  class="p-1 text-slate-400 hover:text-red-600 transition-all"
                  title="删除"
                >
                  <Trash2 :size="16" />
                </button>
              </div>
            </div>
            <p class="text-sm text-slate-600 mb-2">{{ notif.content }}</p>
            <div class="flex items-center gap-3 text-xs text-slate-400">
              <span>{{ formatTime(notif.createdAt) }}</span>
              <span v-if="notif.readAt">· 已读于 {{ formatTime(notif.readAt) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 通知设置模态框 -->
    <div v-if="showSettings" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl max-w-2xl w-full">
        <div class="border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <h2 class="text-xl font-bold text-slate-900">通知设置</h2>
          <button @click="showSettings = false" class="text-slate-400 hover:text-slate-600">
            <X :size="24" />
          </button>
        </div>

        <div class="p-6 space-y-6">
          <div class="space-y-4">
            <h3 class="font-bold text-slate-900">通知类型</h3>
            <div class="space-y-3">
              <label class="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 transition-all">
                <div>
                  <div class="font-medium text-slate-900">咨询通知</div>
                  <div class="text-sm text-slate-500">新的咨询表单提醒</div>
                </div>
                <input type="checkbox" checked class="w-5 h-5 text-blue-600 rounded" />
              </label>
              
              <label class="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 transition-all">
                <div>
                  <div class="font-medium text-slate-900">订单通知</div>
                  <div class="text-sm text-slate-500">订单状态变更提醒</div>
                </div>
                <input type="checkbox" checked class="w-5 h-5 text-blue-600 rounded" />
              </label>
              
              <label class="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 transition-all">
                <div>
                  <div class="font-medium text-slate-900">用户通知</div>
                  <div class="text-sm text-slate-500">新用户注册提醒</div>
                </div>
                <input type="checkbox" checked class="w-5 h-5 text-blue-600 rounded" />
              </label>
              
              <label class="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 transition-all">
                <div>
                  <div class="font-medium text-slate-900">系统通知</div>
                  <div class="text-sm text-slate-500">系统维护和更新通知</div>
                </div>
                <input type="checkbox" checked class="w-5 h-5 text-blue-600 rounded" />
              </label>
            </div>
          </div>

          <div class="space-y-4">
            <h3 class="font-bold text-slate-900">通知方式</h3>
            <div class="space-y-3">
              <label class="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 transition-all">
                <div>
                  <div class="font-medium text-slate-900">浏览器推送</div>
                  <div class="text-sm text-slate-500">桌面通知提醒</div>
                </div>
                <input type="checkbox" checked class="w-5 h-5 text-blue-600 rounded" />
              </label>
              
              <label class="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 transition-all">
                <div>
                  <div class="font-medium text-slate-900">邮件通知</div>
                  <div class="text-sm text-slate-500">重要通知发送邮件</div>
                </div>
                <input type="checkbox" class="w-5 h-5 text-blue-600 rounded" />
              </label>
            </div>
          </div>

          <div class="flex justify-end gap-3 pt-4 border-t">
            <button
              @click="showSettings = false"
              class="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50"
            >
              取消
            </button>
            <button
              @click="saveSettings"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              保存设置
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast 通知 -->
    <div
      v-if="showToast"
      class="fixed bottom-4 right-4 bg-slate-900 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2"
    >
      <CheckCircle :size="20" class="text-green-400" />
      {{ toastMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { 
  Bell, MessageSquare, ShoppingCart, User, AlertCircle, 
  FolderKanban, Eye, EyeOff, Trash2, CheckCheck, Settings,
  X, CheckCircle
} from 'lucide-vue-next';
import { useNotification } from '../../composables/useNotification';

const router = useRouter();
const {
  notifications,
  unreadCount,
  readNotifications,
  unreadCountByType,
  getNotificationsByType,
  markAsRead,
  markAsUnread,
  markAllAsRead: markAllReadFn,
  deleteNotification: deleteNotificationFn,
  clearReadNotifications
} = useNotification();

// 筛选状态
const filterType = ref<'all' | 'system' | 'order' | 'user' | 'consult' | 'project'>('all');
const filterRead = ref<'all' | 'unread' | 'read'>('all');
const showSettings = ref(false);

// Toast
const showToast = ref(false);
const toastMessage = ref('');

// 筛选后的通知
const filteredNotifications = computed(() => {
  let filtered = notifications.value;
  
  // 按类型筛选
  if (filterType.value !== 'all') {
    filtered = filtered.filter(n => n.type === filterType.value);
  }
  
  // 按已读状态筛选
  if (filterRead.value === 'unread') {
    filtered = filtered.filter(n => !n.isRead);
  } else if (filterRead.value === 'read') {
    filtered = filtered.filter(n => n.isRead);
  }
  
  return filtered;
});

// 获取类型图标
const getTypeIcon = (type: string) => {
  const icons: Record<string, any> = {
    consult: MessageSquare,
    order: ShoppingCart,
    user: User,
    system: AlertCircle,
    project: FolderKanban
  };
  return icons[type] || Bell;
};

// 获取类型颜色
const getTypeColor = (type: string) => {
  const colors: Record<string, string> = {
    consult: 'bg-blue-500',
    order: 'bg-green-500',
    user: 'bg-purple-500',
    system: 'bg-orange-500',
    project: 'bg-pink-500'
  };
  return colors[type] || 'bg-slate-500';
};

// 格式化时间
const formatTime = (dateStr: string) => {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes} 分钟前`;
  if (hours < 24) return `${hours} 小时前`;
  if (days < 7) return `${days} 天前`;
  
  return date.toLocaleDateString('zh-CN');
};

// 处理通知点击
const handleNotificationClick = (notif: any) => {
  // 标记为已读
  if (!notif.isRead) {
    markAsRead(notif.id);
  }
  
  // 跳转链接
  if (notif.link) {
    router.push(notif.link);
  }
};

// 切换已读状态
const toggleRead = (notif: any) => {
  if (notif.isRead) {
    markAsUnread(notif.id);
    toast('已标记为未读');
  } else {
    markAsRead(notif.id);
    toast('已标记为已读');
  }
};

// 删除通知
const deleteNotification = (id: string) => {
  if (confirm('确定要删除这条通知吗？')) {
    deleteNotificationFn(id);
    toast('通知已删除');
  }
};

// 全部标记为已读
const markAllAsRead = () => {
  markAllReadFn();
  toast('已全部标记为已读');
};

// 清空已读
const clearRead = () => {
  if (confirm('确定要清空所有已读通知吗？')) {
    clearReadNotifications();
    toast('已清空所有已读通知');
  }
};

// 保存设置
const saveSettings = () => {
  showSettings.value = false;
  toast('设置已保存');
};

// Toast提示
const toast = (message: string) => {
  toastMessage.value = message;
  showToast.value = true;
  setTimeout(() => {
    showToast.value = false;
  }, 3000);
};
</script>
