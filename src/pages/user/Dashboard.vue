<template>
  <div class="max-w-6xl mx-auto space-y-8" v-if="user">
    
    <!-- Asset Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- Membership Card -->
      <div class="bg-gradient-to-br from-[#0A1633] to-[#1e293b] rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group">
        <div class="absolute top-0 right-0 w-40 h-40 bg-brandBlue/20 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-brandBlue/30 transition-colors"></div>
        <div class="relative z-10">
          <div class="flex justify-between items-start mb-6">
            <div class="w-10 h-10 bg-white/10 rounded-xl backdrop-blur-sm flex items-center justify-center">
              <Crown class="w-6 h-6 text-winningGold" />
            </div>
            <span 
              class="px-2 py-1 border text-xs font-bold rounded"
              :class="user?.level === 'enterprise' ? 'bg-winningGold/20 text-winningGold border-winningGold/30' : (user?.level === 'personal' ? 'bg-blue-500/20 text-blue-300 border-blue-500/30' : 'bg-slate-500/20 text-slate-300 border-slate-500/30')"
            >
              {{ user?.levelLabel }}
            </span>
          </div>
          <div class="text-sm text-slate-400 mb-1">当前套餐</div>
          <div class="text-2xl font-bold mb-2">{{ user?.planName }}</div>
          <div class="text-xs text-slate-500">有效期至 {{ user?.expireDate || '长期有效' }}</div>
        </div>
      </div>

      <!-- Quota Card -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden">
        <div class="flex justify-between items-start mb-6">
          <div class="w-10 h-10 bg-brandBlue/10 rounded-xl flex items-center justify-center text-brandBlue">
            <Activity class="w-6 h-6" />
          </div>
        </div>
        <div class="text-sm text-slate-500 mb-1">剩余权益</div>
        <div class="flex items-baseline space-x-1 mb-4">
          <span class="text-4xl font-black text-slate-900">{{ (user?.quota || 0) - (user?.usedQuota || 0) }}</span>
          <span class="text-sm text-slate-400">/ {{ user?.quota }}次</span>
        </div>
        <div class="w-full bg-slate-100 rounded-full h-1.5 mb-2">
          <div class="bg-brandBlue h-1.5 rounded-full" :style="{ width: `${(((user?.quota || 0) - (user?.usedQuota || 0)) / (user?.quota || 1)) * 100}%` }"></div>
        </div>
      </div>

      <!-- Balance Card -->
      <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div class="flex justify-between items-start mb-6">
          <div class="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
            <Wallet class="w-6 h-6" />
          </div>
          <Button size="sm" variant="outline" @click="handleRecharge" :disabled="loadingRecharge">
            {{ loadingRecharge ? '加载中...' : '充值' }}
          </Button>
        </div>
        <div class="text-sm text-slate-500 mb-1">账户余额</div>
        <div class="text-4xl font-black text-slate-900 mb-2">¥ {{ (user?.balance || 0).toFixed(2) }}</div>
        <div class="text-xs text-slate-400">可用于购买单次增值服务</div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <button @click="handleNewProject" :disabled="loadingNewProject" class="bg-brandBlue hover:bg-brandBlue-dark text-white rounded-xl p-6 flex items-center justify-between transition-all duration-300 shadow-lg shadow-brandBlue/20 group disabled:opacity-50 disabled:cursor-not-allowed">
        <div class="flex items-center space-x-4">
           <div class="p-3 bg-white/20 rounded-lg backdrop-blur-sm group-hover:scale-110 transition-transform">
             <Plus class="w-6 h-6" />
           </div>
           <div class="text-left">
             <div class="font-bold text-lg">{{ loadingNewProject ? '加载中...' : '新建项目' }}</div>
             <div class="text-blue-100 text-sm">跳转至 SaaS 业务系统</div>
           </div>
        </div>
        <ChevronRight class="w-5 h-5 opacity-50 group-hover:translate-x-1 transition-transform" />
      </button>

      <button class="bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 rounded-xl p-6 flex items-center justify-between transition-all duration-300 group disabled:opacity-50 disabled:cursor-not-allowed" @click="handleBuyQuota" :disabled="loadingBuyQuota">
        <div class="flex items-center space-x-4">
           <div class="p-3 bg-slate-100 rounded-lg group-hover:scale-110 transition-transform">
             <ShoppingCart class="w-6 h-6 text-slate-600" />
           </div>
           <div class="text-left">
             <div class="font-bold text-lg">{{ loadingBuyQuota ? '加载中...' : '购买单次体检' }}</div>
             <div class="text-slate-500 text-sm">补充临时额度</div>
           </div>
        </div>
        <ChevronRight class="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>

    <!-- Profile Section -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div class="p-6 border-b border-slate-100 flex justify-between items-center">
        <h3 class="font-bold text-slate-900">个人资料</h3>
        <button 
          class="text-sm text-brandBlue hover:underline font-bold" 
          @click="showProfileEdit = !showProfileEdit"
        >
          {{ showProfileEdit ? '取消编辑' : '编辑资料' }}
        </button>
      </div>
      <div class="p-6">
        <div v-if="!showProfileEdit" class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div class="text-xs text-slate-500 mb-1">用户名</div>
            <div class="text-sm font-medium text-slate-900">{{ user?.name || '-' }}</div>
          </div>
          <div>
            <div class="text-xs text-slate-500 mb-1">昵称</div>
            <div class="text-sm font-medium text-slate-900">{{ profileForm.nickname || '-' }}</div>
          </div>
          <div>
            <div class="text-xs text-slate-500 mb-1">职位</div>
            <div class="text-sm font-medium text-slate-900">{{ profileForm.position || '-' }}</div>
          </div>
          <div>
            <div class="text-xs text-slate-500 mb-1">邮箱</div>
            <div class="text-sm font-medium text-slate-900">{{ user?.email || '-' }}</div>
          </div>
          <div>
            <div class="text-xs text-slate-500 mb-1">手机号</div>
            <div class="text-sm font-medium text-slate-900">{{ profileForm.phone || '-' }}</div>
          </div>
          <div>
            <div class="text-xs text-slate-500 mb-1">公司名称</div>
            <div class="flex items-center gap-2 flex-wrap">
              <div class="text-sm font-medium text-slate-900">{{ profileForm.company || '-' }}</div>
              <span 
                class="px-2 py-0.5 rounded text-xs font-bold"
                :class="user?.companyVerified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'"
              >
                {{ user?.companyVerified ? '已认证' : '未认证' }}
              </span>
              <button 
                v-if="!user?.companyVerified"
                @click="showVerifyModal = true"
                class="text-xs text-brandBlue hover:underline font-bold"
              >
                立即认证
              </button>
            </div>
            <div v-if="!user?.companyVerified" class="mt-1 text-xs text-brandBlue font-medium">
              认证通过后赠送5次使用额度
            </div>
          </div>
        </div>
        
        <div v-else class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">用户名</label>
              <input 
                v-model="profileForm.name" 
                type="text" 
                class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/20 outline-none"
                placeholder="请输入用户名"
              />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">昵称</label>
              <input 
                v-model="profileForm.nickname" 
                type="text" 
                class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/20 outline-none"
                placeholder="请输入昵称"
              />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">职位</label>
              <input 
                v-model="profileForm.position" 
                type="text" 
                class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/20 outline-none"
                placeholder="请输入职位"
              />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">邮箱</label>
              <input 
                v-model="profileForm.email" 
                type="email" 
                class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/20 outline-none"
                placeholder="请输入邮箱"
              />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">手机号</label>
              <div class="flex gap-2">
                <input 
                  v-model="profileForm.phone" 
                  type="tel" 
                  class="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/20 outline-none"
                  placeholder="请输入手机号"
                />
                <button 
                  @click="sendSMS"
                  :disabled="smsCountdown > 0 || loadingSMS"
                  class="px-4 py-2 text-xs font-bold rounded-lg transition-colors"
                  :class="smsCountdown > 0 || loadingSMS ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-brandBlue text-white hover:bg-brandBlue-dark'"
                >
                  {{ loadingSMS ? '发送中...' : smsCountdown > 0 ? `${smsCountdown}s` : '发送验证码' }}
                </button>
              </div>
              <div v-if="showPhoneVerify" class="mt-2 flex gap-2">
                <input 
                  v-model="phoneVerifyCode" 
                  type="text" 
                  class="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/20 outline-none"
                  placeholder="请输入验证码"
                  maxlength="6"
                />
                <button 
                  @click="verifyPhoneCode"
                  :disabled="loadingVerifyCode"
                  class="px-4 py-2 text-xs font-bold bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {{ loadingVerifyCode ? '验证中...' : '验证' }}
                </button>
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">公司名称</label>
              <input 
                :value="profileForm.company" 
                type="text" 
                disabled
                class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-slate-50 text-slate-500 cursor-not-allowed"
              />
              <div class="text-xs text-slate-400 mt-1">公司名称不可修改</div>
            </div>
          </div>
          
          <div class="pt-4 border-t border-slate-100 flex gap-3">
            <Button variant="primary" @click="saveProfile" :disabled="savingProfile">
              {{ savingProfile ? '保存中...' : '保存修改' }}
            </Button>
            <Button variant="outline" @click="showProfileEdit = false">取消</Button>
            <Button variant="outline" @click="showPasswordModal = true" class="ml-auto">
              重置密码
            </Button>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Projects -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div class="p-6 border-b border-slate-100 flex justify-between items-center">
        <h3 class="font-bold text-slate-900">最近检查记录</h3>
        <button class="text-sm text-brandBlue hover:underline">查看全部</button>
      </div>
      <table class="w-full">
        <thead class="bg-slate-50 border-b border-slate-100">
          <tr>
            <th class="text-left text-xs font-semibold text-slate-500 px-6 py-4">项目名称</th>
            <th class="text-left text-xs font-semibold text-slate-500 px-6 py-4">检查时间</th>
            <th class="text-left text-xs font-semibold text-slate-500 px-6 py-4">风险等级</th>
            <th class="text-right text-xs font-semibold text-slate-500 px-6 py-4">操作</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-for="i in 5" :key="i" class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-4">
              <div class="flex items-center space-x-3">
                <FileText class="w-5 h-5 text-slate-400" />
                <span class="text-sm font-medium text-slate-900">某智慧城市建设项目标书_V{{ i }}.docx</span>
              </div>
            </td>
            <td class="px-6 py-4 text-sm text-slate-500">2024-03-2{{ i }} 14:30</td>
            <td class="px-6 py-4">
              <span :class="['px-2 py-1 rounded text-xs font-bold', i === 1 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700']">
                {{ i === 1 ? '高风险' : '低风险' }}
              </span>
            </td>
            <td class="px-6 py-4 text-right">
              <button class="text-sm text-brandBlue hover:underline disabled:opacity-50 disabled:cursor-not-allowed" @click="handleViewReport" :disabled="loadingViewReport">
                {{ loadingViewReport ? '加载中...' : '查看报告' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 使用记录 -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div class="p-6 border-b border-slate-100">
        <h3 class="font-bold text-slate-900">最近使用记录</h3>
        <p class="text-sm text-slate-500 mt-1">查看您的套餐使用明细</p>
      </div>
      <div class="p-6">
        <div v-if="recentUsageRecords.length > 0" class="space-y-4">
          <div 
            v-for="record in recentUsageRecords" 
            :key="record.id"
            class="border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow"
          >
            <div class="flex items-start justify-between mb-3">
              <div class="flex items-center gap-3">
                <div 
                  :class="record.packageType === 'activity' ? 'bg-orange-100 text-orange-600' : 'bg-purple-100 text-purple-600'"
                  class="w-10 h-10 rounded-lg flex items-center justify-center font-bold"
                >
                  {{ record.packageType === 'activity' ? '活' : '标' }}
                </div>
                <div>
                  <div class="font-bold text-slate-900">{{ record.projectName }}</div>
                  <div class="text-xs text-slate-500 mt-1">
                    {{ formatDateTime(record.deductedAt) }}
                  </div>
                </div>
              </div>
              <div class="text-right">
                <div class="text-sm font-bold text-red-600">- {{ record.creditsDeducted }} 次</div>
              </div>
            </div>
            
            <div class="bg-slate-50 rounded-lg p-3 space-y-2">
              <div class="flex items-center justify-between text-xs">
                <span class="text-slate-600">套餐来源</span>
                <span class="font-bold text-slate-900">
                  【{{ record.packageType === 'activity' ? '活动' : '标准' }}】{{ record.packageName }}
                </span>
              </div>
              <div class="flex items-center justify-between text-xs">
                <span class="text-slate-600">该套餐剩余</span>
                <span class="font-bold text-slate-900">{{ record.remainingCredits }} 次</span>
              </div>
              <div class="flex items-center justify-between text-xs">
                <span class="text-slate-600">总剩余次数</span>
                <span class="font-bold text-green-600">{{ record.totalRemainingCredits }} 次</span>
              </div>
            </div>
          </div>
        </div>
        
        <div v-else class="text-center py-12 text-slate-500">
          <div class="w-16 h-16 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
            <Activity :size="32" class="text-slate-400" />
          </div>
          <p>暂无使用记录</p>
        </div>
      </div>
    </div>

    <!-- Company Verification Modal -->
    <div v-if="showVerifyModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" @click.self="showVerifyModal = false">
      <div class="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        <div class="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 class="text-lg font-bold text-slate-900">公司认证</h3>
          <button @click="showVerifyModal = false" class="text-slate-500 hover:text-slate-700">
            <X class="w-5 h-5" />
          </button>
        </div>
        <div class="p-6 space-y-4">
          <p class="text-sm text-slate-600 mb-4">请选择认证方式并上传相关证明材料</p>
          
          <!-- Verification Type Selection -->
          <div class="grid grid-cols-2 gap-3 mb-4">
            <button
              @click="verifyType = 'businessLicense'"
              class="p-4 border-2 rounded-lg transition-all text-left"
              :class="verifyType === 'businessLicense' ? 'border-brandBlue bg-brandBlue/5' : 'border-slate-200 hover:border-slate-300'"
            >
              <div class="font-bold text-sm text-slate-900 mb-1">营业执照</div>
              <div class="text-xs text-slate-500">上传营业执照照片</div>
            </button>
            <button
              @click="verifyType = 'dingtalk'"
              class="p-4 border-2 rounded-lg transition-all text-left"
              :class="verifyType === 'dingtalk' ? 'border-brandBlue bg-brandBlue/5' : 'border-slate-200 hover:border-slate-300'"
            >
              <div class="font-bold text-sm text-slate-900 mb-1">钉钉认证</div>
              <div class="text-xs text-slate-500">上传钉钉认证截图</div>
            </button>
          </div>

          <!-- File Upload -->
          <div v-if="verifyType" class="space-y-2">
            <label class="block text-xs font-bold text-slate-700 mb-1">
              {{ verifyType === 'businessLicense' ? '上传营业执照' : '上传钉钉认证截图' }}
            </label>
            <div class="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-brandBlue transition-colors">
              <input
                type="file"
                accept="image/*"
                @change="handleFileSelect"
                class="hidden"
                :ref="(el) => fileInput = el as HTMLInputElement"
                id="verify-file-input"
              />
              <label for="verify-file-input" class="cursor-pointer">
                <Upload class="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <div class="text-sm text-slate-600 mb-1">
                  <span class="text-brandBlue font-bold">点击上传</span> 或拖拽文件到此处
                </div>
                <div class="text-xs text-slate-400">支持 JPG、PNG 格式，大小不超过 5MB</div>
              </label>
              <div v-if="verifyFile" class="mt-3 flex items-center justify-center gap-2 text-sm text-slate-700">
                <CheckCircle class="w-4 h-4 text-green-500" />
                <span>{{ verifyFile.name }}</span>
                <button @click="verifyFile = null" class="text-red-500 hover:text-red-700">
                  <X class="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="p-6 bg-slate-50 border-t border-slate-100 flex gap-3">
          <Button variant="outline" class="flex-1" @click="showVerifyModal = false">取消</Button>
          <Button 
            variant="primary" 
            class="flex-1" 
            @click="submitVerification" 
            :disabled="!verifyType || !verifyFile || uploadingVerify"
          >
            {{ uploadingVerify ? '上传中...' : '提交认证' }}
          </Button>
        </div>
      </div>
    </div>

    <!-- Password Reset Modal -->
    <div v-if="showPasswordModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" @click.self="showPasswordModal = false">
      <div class="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        <div class="p-6 border-b border-slate-100">
          <h3 class="text-lg font-bold text-slate-900">重置密码</h3>
        </div>
        <div class="p-6 space-y-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">当前密码</label>
            <input 
              v-model="passwordForm.oldPassword" 
              type="password" 
              class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/20 outline-none"
              placeholder="请输入当前密码"
            />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">新密码</label>
            <input 
              v-model="passwordForm.newPassword" 
              type="password" 
              class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/20 outline-none"
              placeholder="请输入新密码（至少8位）"
            />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">确认新密码</label>
            <input 
              v-model="passwordForm.confirmPassword" 
              type="password" 
              class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/20 outline-none"
              placeholder="请再次输入新密码"
            />
          </div>
        </div>
        <div class="p-6 bg-slate-50 border-t border-slate-100 flex gap-3">
          <Button variant="outline" class="flex-1" @click="showPasswordModal = false">取消</Button>
          <Button variant="primary" class="flex-1" @click="resetPassword" :disabled="resettingPassword">
            {{ resettingPassword ? '重置中...' : '确认重置' }}
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue';
import { Crown, Activity, Wallet, Plus, ChevronRight, ShoppingCart, FileText, Upload, CheckCircle, X } from 'lucide-vue-next';
import Button from '../../components/ui/Button.vue';
import { useUser } from '../../composables/useUser';
import { useRouter } from 'vue-router';
import { useToast } from '../../composables/useToast';
import { usePackage } from '../../composables/usePackage';

const { user, verifyCompany } = useUser();
const router = useRouter();
const toast = useToast();
const { getUserUsageRecords } = usePackage();

// 获取最近5条使用记录
const recentUsageRecords = computed(() => {
  if (!user.value?.userId) return [];
  return getUserUsageRecords(user.value.userId, 5);
});

// 格式化日期时间
const formatDateTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const showProfileEdit = ref(false);
const showPasswordModal = ref(false);
const savingProfile = ref(false);
const resettingPassword = ref(false);
const smsCountdown = ref(0);
const showPhoneVerify = ref(false);
const phoneVerifyCode = ref('');
const loadingRecharge = ref(false);
const loadingNewProject = ref(false);
const loadingBuyQuota = ref(false);
const loadingSMS = ref(false);
const loadingVerifyCode = ref(false);
const loadingViewReport = ref(false);
const showVerifyModal = ref(false);
const verifyType = ref<'businessLicense' | 'dingtalk' | null>(null);
const verifyFile = ref<File | null>(null);
const uploadingVerify = ref(false);
const fileInput = ref<HTMLInputElement | null>(null);

const profileForm = reactive({
  name: '',
  nickname: '',
  position: '',
  email: '',
  phone: '',
  company: ''
});

const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
});

onMounted(() => {
  if (user.value) {
    profileForm.name = user.value.name || '';
    profileForm.email = user.value.email || '';
    profileForm.company = (user.value as any).company || '北京中宏安科技发展有限公司';
    // Load other fields from localStorage or API
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      Object.assign(profileForm, parsed);
    }
  }
});

const sendSMS = async () => {
  if (loadingSMS.value) return;
  
  if (!profileForm.phone || !/^1[3-9]\d{9}$/.test(profileForm.phone)) {
    toast.error('请输入正确的手机号码');
    return;
  }
  
  loadingSMS.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Simulate SMS sending
  smsCountdown.value = 60;
  showPhoneVerify.value = true;
  const timer = setInterval(() => {
    smsCountdown.value--;
    if (smsCountdown.value <= 0) {
      clearInterval(timer);
    }
  }, 1000);
  
  toast.info('验证码已发送，请查收短信（模拟：验证码为 123456）');
  loadingSMS.value = false;
};

const verifyPhoneCode = async () => {
  if (loadingVerifyCode.value) return;
  loadingVerifyCode.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (phoneVerifyCode.value === '123456') {
    toast.success('手机号验证成功');
    showPhoneVerify.value = false;
    phoneVerifyCode.value = '';
  } else {
    toast.error('验证码错误，请重新输入');
  }
  
  loadingVerifyCode.value = false;
};

const saveProfile = async () => {
  if (savingProfile.value) return;
  savingProfile.value = true;
  
  // Validate
  if (!profileForm.name || !profileForm.email) {
    toast.error('用户名和邮箱不能为空');
    savingProfile.value = false;
    return;
  }
  
  if (profileForm.phone && !showPhoneVerify && profileForm.phone !== (user.value as any)?.phone) {
    toast.warning('修改手机号需要先完成短信验证');
    savingProfile.value = false;
    return;
  }
  
  // Simulate API call with 1 second delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Save to localStorage
  localStorage.setItem('userProfile', JSON.stringify(profileForm));
  // Update user object
  if (user.value) {
    user.value.name = profileForm.name;
    user.value.email = profileForm.email;
  }
  
  savingProfile.value = false;
  showProfileEdit.value = false;
  toast.success('个人资料已更新');
};

const resetPassword = async () => {
  if (resettingPassword.value) return;
  
  if (!passwordForm.oldPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
    toast.error('请填写完整信息');
    return;
  }
  
  if (passwordForm.newPassword.length < 8) {
    toast.error('新密码至少需要8位');
    return;
  }
  
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    toast.error('两次输入的密码不一致');
    return;
  }
  
  resettingPassword.value = true;
  
  // Simulate API call with 1 second delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  resettingPassword.value = false;
  showPasswordModal.value = false;
  passwordForm.oldPassword = '';
  passwordForm.newPassword = '';
  passwordForm.confirmPassword = '';
  toast.success('密码重置成功');
};

const handleRecharge = async () => {
  if (loadingRecharge.value) return;
  loadingRecharge.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  router.push('/user/assets');
  loadingRecharge.value = false;
};

const handleNewProject = async () => {
  if (loadingNewProject.value) return;
  loadingNewProject.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Jump to Platform Create Project View
  router.push({ path: '/platform', query: { view: 'CREATE_PROJECT' } });
  loadingNewProject.value = false;
};

const handleBuyQuota = async () => {
  if (loadingBuyQuota.value) return;
  loadingBuyQuota.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  router.push('/user/assets');
  loadingBuyQuota.value = false;
};

const handleViewReport = async () => {
  if (loadingViewReport.value) return;
  loadingViewReport.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  router.push({ path: '/platform', query: { view: 'WORKBENCH' } });
  loadingViewReport.value = false;
};

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    const file = target.files[0];
    if (file.size > 5 * 1024 * 1024) {
      toast.error('文件大小不能超过 5MB');
      return;
    }
    if (!file.type.startsWith('image/')) {
      toast.error('请上传图片文件');
      return;
    }
    verifyFile.value = file;
  }
};

const submitVerification = async () => {
  if (!verifyType.value || !verifyFile.value || uploadingVerify.value) return;
  
  uploadingVerify.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const success = await verifyCompany(verifyType.value, verifyFile.value);
  
  if (success) {
    toast.success('认证申请已提交，审核中...');
    showVerifyModal.value = false;
    verifyType.value = null;
    verifyFile.value = null;
  } else {
    toast.error('认证提交失败，请重试');
  }
  
  uploadingVerify.value = false;
};
</script>
