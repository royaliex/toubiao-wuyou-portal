<template>
  <div class="max-w-5xl mx-auto">
    <div class="flex justify-between items-center mb-6">
      <div>
        <h1 class="text-2xl font-bold text-slate-900">团队管理</h1>
        <p class="text-sm text-slate-500 mt-1">企业版专属功能，统一管理成员与权益</p>
      </div>
      <Button variant="primary" @click="handleShowInviteModal" :disabled="loadingShowInvite">
        <Plus class="w-4 h-4 mr-2" /> {{ loadingShowInvite ? '加载中...' : '添加成员' }}
      </Button>
    </div>

    <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-8">
      <table class="w-full">
        <thead class="bg-slate-50 border-b border-slate-100">
          <tr>
            <th class="text-left text-xs font-semibold text-slate-500 px-6 py-4">成员信息</th>
            <th class="text-left text-xs font-semibold text-slate-500 px-6 py-4">角色</th>
            <th class="text-left text-xs font-semibold text-slate-500 px-6 py-4">分配权益</th>
            <th class="text-left text-xs font-semibold text-slate-500 px-6 py-4">最近活跃</th>
            <th class="text-right text-xs font-semibold text-slate-500 px-6 py-4">操作</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-for="member in members" :key="member.id">
            <td class="px-6 py-4">
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs" :class="member.role === 'admin' ? 'bg-brandBlue text-white' : 'bg-slate-200 text-slate-600'">
                  {{ member.name.charAt(0) }}
                </div>
                <div>
                  <div class="text-sm font-medium text-slate-900">{{ member.name }}</div>
                  <div class="text-xs text-slate-500">{{ member.phone }}</div>
                </div>
              </div>
            </td>
            <td class="px-6 py-4"><span class="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-bold">{{ member.roleLabel }}</span></td>
            <td class="px-6 py-4">
              <div class="flex items-center space-x-2 group cursor-pointer">
                <span class="text-sm text-slate-900">{{ member.quota }}</span>
                <Edit2 class="w-3 h-3 text-slate-400 group-hover:text-brandBlue" />
              </div>
            </td>
            <td class="px-6 py-4 text-sm text-slate-500">{{ member.active }}</td>
            <td class="px-6 py-4 text-right">
              <button v-if="member.role !== 'admin'" @click="removeMember(member.id)" :disabled="loadingRemove" class="text-sm text-red-500 hover:underline flex items-center justify-end ml-auto disabled:opacity-50 disabled:cursor-not-allowed"><Trash2 class="w-3 h-3 mr-1"/>{{ loadingRemove ? '移除中...' : '移除' }}</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Audit Log -->
    <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <h3 class="font-bold text-slate-900 mb-4">操作审计日志</h3>
      <div class="space-y-4">
        <div v-for="log in auditLogs" :key="log.id" class="flex justify-between items-center text-sm border-b border-slate-50 pb-2 last:border-0 last:pb-0">
           <div class="flex items-center space-x-2">
             <span class="text-slate-500">{{ log.time }}</span>
             <span class="font-bold text-slate-700">{{ log.user }}</span>
             <span class="text-slate-600">{{ log.action }}</span>
             <span class="text-brandBlue">{{ log.target }}</span>
           </div>
           <span class="text-slate-400 text-xs">IP: {{ log.ip }}</span>
        </div>
      </div>
    </div>

    <!-- Invite Modal -->
    <div v-if="showInviteModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" @click.self="showInviteModal = false">
      <div class="bg-white rounded-xl w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        <div class="p-6 border-b border-slate-100">
          <h3 class="text-lg font-bold text-slate-900">邀请成员</h3>
        </div>
        <div class="p-6 space-y-4">
          <div>
            <label class="block text-xs font-bold text-slate-500 mb-1">姓名</label>
            <input v-model="inviteForm.name" type="text" class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:border-brandBlue outline-none" placeholder="输入成员姓名" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-500 mb-1">手机号</label>
            <input v-model="inviteForm.phone" type="tel" class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:border-brandBlue outline-none" placeholder="输入手机号" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-500 mb-1">角色</label>
            <select v-model="inviteForm.role" class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:border-brandBlue outline-none">
               <option value="member">普通成员</option>
               <option value="admin">管理员</option>
            </select>
          </div>
        </div>
        <div class="p-6 bg-slate-50 border-t border-slate-100 flex gap-4">
          <Button variant="outline" class="flex-1" @click="showInviteModal = false">取消</Button>
          <Button variant="primary" class="flex-1" @click="handleInvite" :disabled="loadingInvite">
            {{ loadingInvite ? '发送中...' : '发送邀请' }}
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Plus, Edit2, Trash2 } from 'lucide-vue-next';
import Button from '../../components/ui/Button.vue';
import { useToast } from '../../composables/useToast';
import { useConfirm } from '../../composables/useConfirm';

const toast = useToast();
const { confirm } = useConfirm();
const showInviteModal = ref(false);
const loadingShowInvite = ref(false);
const loadingInvite = ref(false);
const loadingRemove = ref(false);
const inviteForm = ref({ name: '', phone: '', role: 'member' });

const members = ref([
  { id: 1, name: '王经理 (我)', phone: '138****0000', role: 'admin', roleLabel: '管理员', quota: '全员共享池', active: '刚刚' },
  { id: 2, name: '投标员小李', phone: '139****1001', role: 'member', roleLabel: '普通成员', quota: '10次/月', active: '1小时前' },
  { id: 3, name: '投标员小张', phone: '139****1002', role: 'member', roleLabel: '普通成员', quota: '全员共享池', active: '2小时前' },
]);

const auditLogs = ref([
  { id: 1, time: '2024-03-23 10:30', user: '投标员小李', action: '检查了项目', target: '某学校监控系统采购标书', ip: '192.168.1.101' },
  { id: 2, time: '2024-03-22 14:15', user: '投标员小张', action: '导出了报告', target: '某医院医疗设备采购', ip: '192.168.1.102' },
  { id: 3, time: '2024-03-21 09:45', user: '王经理', action: '充值了额度', target: '企业年卡套餐', ip: '192.168.1.100' },
]);

const handleShowInviteModal = async () => {
  if (loadingShowInvite.value) return;
  loadingShowInvite.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  showInviteModal.value = true;
  loadingShowInvite.value = false;
};

const handleInvite = async () => {
  if (loadingInvite.value) return;
  
  if (!inviteForm.value.name || !inviteForm.value.phone) {
    toast.error('请填写姓名和手机号');
    return;
  }
  
  loadingInvite.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  members.value.push({
    id: Date.now(),
    name: inviteForm.value.name,
    phone: inviteForm.value.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2'),
    role: inviteForm.value.role,
    roleLabel: inviteForm.value.role === 'admin' ? '管理员' : '普通成员',
    quota: '全员共享池',
    active: '未激活'
  });
  
  showInviteModal.value = false;
  inviteForm.value = { name: '', phone: '', role: 'member' };
  toast.success('邀请链接已发送至对方手机');
  loadingInvite.value = false;
};

const removeMember = async (id: number) => {
  if (loadingRemove.value) return;
  
  const confirmed = await confirm('确定要移除该成员吗？', {
    title: '确认移除',
    type: 'danger',
    confirmText: '确认移除',
    cancelText: '取消'
  });
  
  if (confirmed) {
    loadingRemove.value = true;
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    members.value = members.value.filter(m => m.id !== id);
    toast.success('成员已移除');
    loadingRemove.value = false;
  }
};
</script>
