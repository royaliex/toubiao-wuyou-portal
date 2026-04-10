
<template>
  <div class="max-w-6xl mx-auto space-y-8 animate-fadeIn pb-10 text-slate-900">
    <!-- Loading State -->
    <div v-if="!user || Object.keys(user).length === 0" class="flex items-center justify-center min-h-[400px]">
      <div class="text-center">
        <div class="w-16 h-16 border-4 border-tech-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p class="text-slate-600">加载中...</p>
      </div>
    </div>
    
    <!-- Main Content -->
    <template v-else>
    <!-- Header: User Profile -->
    <div class="flex items-center gap-6 glass-panel p-8 rounded-xl relative overflow-hidden group">
        <!-- Background Effects -->
        <div class="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-br from-tech-primary/10 to-transparent blur-[100px] rounded-full pointer-events-none"></div>
        
        <div class="relative z-10 w-24 h-24 rounded-full border-4 border-slate-200 p-1 bg-white shrink-0 shadow-lg">
            <img :src="user.avatar" class="w-full h-full rounded-full object-cover" alt="User" />
            <div class="absolute bottom-0 right-0 p-1.5 bg-tech-bg rounded-full border border-white/10" :class="user.isEnterprise ? 'text-yellow-400' : 'text-slate-400'">
                <component :is="user.isEnterprise ? Crown : User" :size="16" fill="currentColor" />
            </div>
        </div>
        
        <div class="flex-1 relative z-10">
            <div class="flex items-center gap-3 mb-1">
                <h1 class="text-2xl font-bold text-slate-900">{{ user.name }}</h1>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold border flex items-center gap-1 uppercase tracking-wider" 
                      :class="user.isEnterprise ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : (user.isPersonal ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-slate-50 text-slate-600 border-slate-200')">
                    {{ user.isEnterprise ? '企业会员' : (user.isPersonal ? '个人会员' : '普通用户') }}
                </span>
            </div>
            <div class="text-slate-600 text-sm flex items-center gap-4">
                <span class="flex items-center gap-1"><Building2 :size="14"/> {{ user.company }}</span>
                <span 
                    class="px-2 py-0.5 rounded text-[10px] font-bold"
                    :class="user.companyVerified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'"
                >
                    {{ user.companyVerified ? '已认证' : '未认证' }}
                </span>
                <span class="w-px h-3 bg-white/10"></span>
                <span class="flex items-center gap-1"><Briefcase :size="14"/> {{ user.role }}</span>
            </div>
        </div>

        <div class="relative z-10 flex gap-3">
            <button @click="handleLogout" class="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-700 text-sm flex items-center gap-2 transition-colors">
                <LogOut :size="16"/> 退出登录
            </button>
        </div>
    </div>

    <!-- Main Grid -->
    <div class="grid grid-cols-12 gap-6">
        
        <!-- Left: Membership & Credits (The Core Feature) -->
        <Card className="col-span-12 md:col-span-7 bg-white border-slate-200/80 relative overflow-hidden flex flex-col justify-between min-h-[300px] shadow-lg">
            <div class="absolute inset-0 bg-gradient-to-br from-tech-primary/5 via-white to-slate-50 pointer-events-none"></div>
            
            <div class="relative z-10">
                <div class="flex justify-between items-start mb-6">
                    <div>
                        <h3 class="text-lg font-bold text-slate-900 flex items-center gap-2">
                            <Gem :size="20" class="text-tech-primary"/> 会员权益与额度
                        </h3>
                        <p class="text-xs text-slate-600 mt-1">当前套餐有效期至: <span class="font-mono text-slate-900">{{ user.expireDate }}</span></p>
                    </div>
                    <div class="text-right">
                        <div class="text-[10px] text-slate-500 uppercase tracking-widest mb-1">当前等级</div>
                        <div class="font-bold text-xl" :class="user.isEnterprise ? 'text-yellow-600' : (user.isPersonal ? 'text-blue-600' : 'text-slate-900')">
                            {{ user.isEnterprise ? `企业尊享版 (x${user.enterprisePacks})` : (user.isPersonal ? '个人会员版' : '免费版') }}
                        </div>
                    </div>
                </div>

                <!-- Credit Progress -->
                <div class="space-y-2 mb-8">
                    <div class="flex justify-between text-sm font-medium text-slate-700">
                        <span>项目分析额度</span>
                        <span class="font-mono text-slate-900"><span class="text-lg">{{ user.totalCredits - user.usedCredits }}</span> <span class="text-slate-500">/ {{ user.totalCredits }}</span></span>
                    </div>
                    <div class="h-4 bg-slate-100 rounded-full overflow-hidden border border-slate-200 relative">
                        <div class="h-full bg-gradient-to-r from-tech-primary to-blue-500 relative transition-all duration-1000 ease-out" :style="{ width: `${(user.usedCredits / user.totalCredits) * 100}%` }">
                            <div class="absolute inset-0 bg-white/30 animate-[pulse_2s_infinite]"></div>
                        </div>
                    </div>
                    <div class="flex justify-between text-[10px] text-slate-500">
                        <span>已使用 {{ user.usedCredits }} 次</span>
                        <span>剩余 {{ user.totalCredits - user.usedCredits }} 次</span>
                    </div>
                </div>
            </div>

            <!-- Purchase Action -->
            <div class="relative z-10 mt-auto pt-6 border-t border-slate-200 flex items-center justify-between">
                <div class="text-xs text-slate-600 max-w-[40%]">
                    <p>企业会员含 50 个项目额度，支持叠加购买。购买后即时生效。</p>
                </div>
                <div class="flex gap-2">
                    <button @click="handleInvoice" class="bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-700 text-xs font-bold px-3 py-2 rounded-lg shadow-sm transition-all flex items-center gap-1.5">
                        <FileText :size="14"/> 开具发票
                    </button>
                    <button @click="handlePurchase" class="bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-700 text-xs font-bold px-3 py-2 rounded-lg shadow-sm transition-all flex items-center gap-1.5">
                        <CreditCard :size="14"/> 我的资产
                    </button>
                    <button @click="handlePurchase" class="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-black text-xs font-bold px-4 py-2 rounded-lg shadow-[0_12px_30px_rgba(234,179,8,0.28)] transition-all transform hover:scale-105 flex items-center gap-1.5 active:scale-95 ml-1">
                        <Gem :size="14"/> 购买额度
                    </button>
                </div>
            </div>
        </Card>

        <!-- Right: Settings & Security -->
        <div class="col-span-12 md:col-span-5 space-y-6">
            <!-- Profile Settings -->
            <Card className="bg-white border-slate-200 shadow-sm">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-sm font-bold text-slate-900 flex items-center gap-2"><User :size="16" class="text-tech-primary"/> 基础资料</h3>
                    <button @click="openEditModal" class="text-xs text-slate-600 hover:text-tech-primary flex items-center gap-1 transition-colors"><Edit3 :size="12"/> 编辑</button>
                </div>
                <div class="space-y-4">
                    <div class="space-y-1">
                        <label class="text-[10px] text-slate-500 uppercase">绑定手机</label>
                        <div class="flex items-center gap-3 bg-slate-50 px-3 py-2 rounded border border-slate-200">
                            <Phone :size="14" class="text-slate-500"/>
                            <span class="text-sm text-slate-800">{{ user.phone || '未设置' }}</span>
                        </div>
                    </div>
                    <div class="space-y-1">
                        <label class="text-[10px] text-slate-500 uppercase">绑定邮箱</label>
                        <div class="flex items-center gap-3 bg-slate-50 px-3 py-2 rounded border border-slate-200">
                            <Mail :size="14" class="text-slate-500"/>
                            <span class="text-sm text-slate-800">{{ user.email || '未设置' }}</span>
                        </div>
                    </div>
                </div>
            </Card>

            <!-- Company Verification -->
            <Card className="bg-white border-slate-200 shadow-sm">
                <h3 class="text-sm font-bold text-slate-900 flex items-center gap-2 mb-4"><Building2 :size="16" class="text-blue-500"/> 公司认证</h3>
                <div class="space-y-3">
                    <div class="p-3 rounded bg-slate-50 border border-slate-200">
                        <div class="flex items-center justify-between mb-2">
                            <div class="text-xs font-bold text-slate-800">认证状态</div>
                            <span 
                                class="px-2 py-0.5 rounded text-[10px] font-bold"
                                :class="user.companyVerified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'"
                            >
                                {{ user.companyVerified ? '已认证' : '未认证' }}
                            </span>
                        </div>
                        <div class="text-[10px] text-slate-500 mb-2">{{ user.company || '未设置公司名称' }}</div>
                        <div v-if="!user.companyVerified" class="text-[10px] text-tech-primary font-bold mb-3 flex items-center gap-1">
                            <span>🎁</span>
                            认证通过后赠送5次使用额度
                        </div>
                        <button 
                            v-if="!user.companyVerified"
                            @click="showVerifyModal = true"
                            class="w-full px-3 py-2 bg-tech-primary hover:bg-sky-500 text-white text-xs font-bold rounded-lg transition-colors"
                        >
                            立即认证
                        </button>
                        <div v-else class="text-[10px] text-green-600 flex items-center gap-1">
                            <component :is="CheckCircle2" :size="12"/> 公司已通过认证
                        </div>
                    </div>
                </div>
            </Card>

            <!-- Security -->
            <Card className="bg-white border-slate-200 shadow-sm">
                <h3 class="text-sm font-bold text-slate-900 flex items-center gap-2 mb-4"><Lock :size="16" class="text-green-500"/> 安全设置</h3>
                <div class="space-y-3">
                    <div @click="handleSecurityAction('PASSWORD')" class="flex items-center justify-between p-3 rounded bg-slate-50 border border-slate-200 hover:bg-white transition-colors cursor-pointer group">
                        <div class="flex items-center gap-3">
                            <div class="w-8 h-8 rounded-full bg-tech-primary/10 flex items-center justify-center text-tech-primary"><KeyRound :size="14"/></div>
                            <div>
                                <div class="text-xs font-bold text-slate-800">登录密码</div>
                                <div class="text-[10px] text-slate-500">建议定期修改密码</div>
                            </div>
                        </div>
                        <ChevronRight :size="14" class="text-slate-400 group-hover:text-tech-primary"/>
                    </div>
                </div>
            </Card>
        </div>
    </div>

    <!-- 修改密码模态框 -->
    <div v-if="showPasswordModal" class="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" @click.self="showPasswordModal = false">
        <div class="bg-white border border-slate-200 rounded-xl p-6 w-full max-w-md shadow-2xl">
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-bold text-slate-900">修改密码</h3>
                <button @click="showPasswordModal = false" class="text-slate-500 hover:text-tech-primary">
                    <X :size="20"/>
                </button>
            </div>
            <div class="space-y-4">
                <div class="space-y-1">
                    <label class="text-xs text-slate-600">旧密码</label>
                    <input v-model="passwordForm.oldPassword" type="password" placeholder="请输入旧密码" class="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-900 focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/20 outline-none" />
                </div>
                <div class="space-y-1">
                    <label class="text-xs text-slate-600">新密码</label>
                    <input v-model="passwordForm.newPassword" type="password" placeholder="请输入新密码（至少6位）" class="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-900 focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/20 outline-none" />
                </div>
                <div class="space-y-1">
                    <label class="text-xs text-slate-600">确认新密码</label>
                    <input v-model="passwordForm.confirmPassword" type="password" placeholder="请再次输入新密码" class="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-900 focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/20 outline-none" />
                </div>
            </div>
            <div class="flex gap-3 mt-6">
                <button @click="showPasswordModal = false" class="flex-1 px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-700 text-sm transition-colors">取消</button>
                <button @click="handleChangePassword" class="flex-1 px-4 py-2 bg-tech-primary hover:bg-sky-500 text-white font-bold rounded-lg transition-colors">确认修改</button>
            </div>
        </div>
    </div>

    <!-- 编辑资料模态框 -->
    <div v-if="showEditModal" class="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" @click.self="showEditModal = false">
        <div class="bg-white border border-slate-200 rounded-xl p-6 w-full max-w-md shadow-2xl">
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-bold text-slate-900">编辑资料</h3>
                <button @click="showEditModal = false" class="text-slate-500 hover:text-tech-primary">
                    <X :size="20"/>
                </button>
            </div>
            <div class="space-y-4">
                <div class="space-y-1">
                    <label class="text-xs text-slate-600">绑定手机</label>
                    <div class="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2">
                        <Phone :size="14" class="text-slate-500"/>
                        <input v-model="editForm.phone" type="text" placeholder="请输入手机号" class="bg-transparent text-sm text-slate-900 w-full focus:outline-none" />
                    </div>
                </div>
                <div class="space-y-1">
                    <label class="text-xs text-slate-600">绑定邮箱</label>
                    <div class="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2">
                        <Mail :size="14" class="text-slate-500"/>
                        <input v-model="editForm.email" type="email" placeholder="请输入邮箱地址" class="bg-transparent text-sm text-slate-900 w-full focus:outline-none" />
                    </div>
                </div>
            </div>
            <div class="flex gap-3 mt-6">
                <button @click="showEditModal = false" class="flex-1 px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-700 text-sm transition-colors">取消</button>
                <button @click="saveProfile" class="flex-1 px-4 py-2 bg-tech-primary hover:bg-sky-500 text-white font-bold rounded-lg transition-colors">保存</button>
            </div>
        </div>
    </div>

    <!-- 公司认证模态框 -->
    <div v-if="showVerifyModal" class="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" @click.self="showVerifyModal = false">
        <div class="bg-white border border-slate-200 rounded-xl p-6 w-full max-w-md shadow-2xl">
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-bold text-slate-900">公司认证</h3>
                <button @click="showVerifyModal = false" class="text-slate-500 hover:text-tech-primary">
                    <X :size="20"/>
                </button>
            </div>
            <div class="space-y-4">
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                    <p class="text-xs text-blue-700 font-bold flex items-center gap-1">
                        <span>🎁</span>
                        认证通过后赠送5次使用额度
                    </p>
                </div>
                <p class="text-sm text-slate-600 mb-4">请选择认证方式并上传相关证明材料</p>
                
                <!-- Verification Type Selection -->
                <div class="grid grid-cols-2 gap-3 mb-4">
                    <button
                        @click="verifyType = 'businessLicense'"
                        class="p-4 border-2 rounded-lg transition-all text-left"
                        :class="verifyType === 'businessLicense' ? 'border-tech-primary bg-tech-primary/5' : 'border-slate-200 hover:border-slate-300'"
                    >
                        <div class="font-bold text-sm text-slate-900 mb-1">营业执照</div>
                        <div class="text-xs text-slate-500">上传营业执照照片</div>
                    </button>
                    <button
                        @click="verifyType = 'dingtalk'"
                        class="p-4 border-2 rounded-lg transition-all text-left"
                        :class="verifyType === 'dingtalk' ? 'border-tech-primary bg-tech-primary/5' : 'border-slate-200 hover:border-slate-300'"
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
                    <div class="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-tech-primary transition-colors">
                        <input
                            type="file"
                            accept="image/*"
                            @change="handleFileSelect"
                            class="hidden"
                            id="verify-file-input"
                        />
                        <label for="verify-file-input" class="cursor-pointer">
                            <UploadCloud :size="32" class="text-slate-400 mx-auto mb-2"/>
                            <div class="text-sm text-slate-600 mb-1">
                                <span class="text-tech-primary font-bold">点击上传</span> 或拖拽文件到此处
                            </div>
                            <div class="text-xs text-slate-400">支持 JPG、PNG 格式，大小不超过 5MB</div>
                        </label>
                        <div v-if="verifyFile" class="mt-3 flex items-center justify-center gap-2 text-sm text-slate-700">
                            <CheckCircle2 :size="16" class="text-green-500"/>
                            <span>{{ verifyFile.name }}</span>
                            <button @click="verifyFile = null" class="text-red-500 hover:text-red-700">
                                <X :size="16"/>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="flex gap-3 mt-6">
                <button @click="showVerifyModal = false" class="flex-1 px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-700 text-sm transition-colors">取消</button>
                <button 
                    @click="submitVerification" 
                    :disabled="!verifyType || !verifyFile || uploadingVerify"
                    class="flex-1 px-4 py-2 bg-tech-primary hover:bg-sky-500 text-white font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {{ uploadingVerify ? '上传中...' : '提交认证' }}
                </button>
            </div>
        </div>
    </div>
    </template>
  </div>
</template>

<script setup>
import { ref, inject, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { getCurrentUser, updateUserProfile, changePassword, initUserData } from '../userManager.js';
import Card from '../components/Card.vue';
import { 
    User, 
    Crown, 
    Building2, 
    Briefcase, 
    LogOut, 
    Gem, 
    CreditCard, 
    Edit3, 
    Phone, 
    Mail, 
    Lock, 
    ChevronRight, 
    KeyRound, 
    X, 
    FileText, 
    CheckCircle2, 
    UploadCloud
} from '../components/Icons.js';

const showToast = inject('showToast');
const emit = defineEmits(['logout']);
const router = useRouter();

// ... existing state ...
const user = ref({});
const isEditing = ref(false);
const showPasswordModal = ref(false);
const showEditModal = ref(false);
const showVerifyModal = ref(false);
const verifyType = ref(null);
const verifyFile = ref(null);
const uploadingVerify = ref(false);
const editForm = ref({
    phone: '',
    email: ''
});

const passwordForm = ref({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
});

// 加载用户数据
onMounted(() => {
    // Initialize user data first
    initUserData();
    
    const currentUser = getCurrentUser();
    
    // Ensure user has required fields
    if (!currentUser || Object.keys(currentUser).length === 0) {
        // Create default user if missing
        const defaultUser = {
            username: 'admin',
            name: '管理员',
            role: '普通用户',
            avatar: 'https://picsum.photos/100/100',
            company: '北京中宏安科技发展有限公司',
            phone: '138****8888',
            email: 'admin@zhongan.com',
            isEnterprise: false,
            enterprisePacks: 0,
            singlePacks: 0,
            totalCredits: 0,
            usedCredits: 0,
            expireDate: '',
            companyVerified: false
        };
        localStorage.setItem('userData', JSON.stringify(defaultUser));
        user.value = defaultUser;
        editForm.value = {
            phone: defaultUser.phone || '',
            email: defaultUser.email || ''
        };
        return;
    }
    
    // Sync companyVerified from portal
    const portalUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (portalUser && portalUser.id) {
        if (portalUser.companyVerified !== undefined) {
            currentUser.companyVerified = portalUser.companyVerified;
        }
        if (portalUser.company) {
            currentUser.company = portalUser.company;
        }
        // Sync quota info
        if (portalUser.quota !== undefined) {
            currentUser.totalCredits = portalUser.quota;
        }
        if (portalUser.usedQuota !== undefined) {
            currentUser.usedCredits = portalUser.usedQuota;
        }
        localStorage.setItem('userData', JSON.stringify(currentUser));
    }
    
    user.value = currentUser;
    editForm.value = {
        phone: currentUser.phone || '',
        email: currentUser.email || ''
    };
});

const handlePurchase = () => {
    // Redirect to Portal Assets Page
    window.location.href = '/user/assets';
};

const handleInvoice = () => {
    // Redirect to Portal Assets Page (user can open invoice modal there)
    window.location.href = '/user/assets';
};

const saveProfile = () => {
    // 验证输入
    if (!editForm.value.phone || !editForm.value.email) {
        showToast('请填写完整信息', '', 'warning');
        return;
    }
    
    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(editForm.value.email)) {
        showToast('请输入有效的邮箱地址', '', 'warning');
        return;
    }
    
    // 更新用户资料
    const result = updateUserProfile({
        phone: editForm.value.phone,
        email: editForm.value.email
    });
    
    if (result.success) {
        user.value = result.user;
        isEditing.value = false;
        showEditModal.value = false;
        showToast('保存成功', '个人资料已更新', 'success');
    }
};

const handleLogout = () => {
    showToast('登出成功', '正在返回登录页...', 'success');
    setTimeout(() => {
        emit('logout');
    }, 800);
};

const handleSecurityAction = (type) => {
    if (type === 'PASSWORD') {
        showPasswordModal.value = true;
        passwordForm.value = {
            oldPassword: '',
            newPassword: '',
            confirmPassword: ''
        };
    }
}

const handleChangePassword = () => {
    if (!passwordForm.value.oldPassword || !passwordForm.value.newPassword || !passwordForm.value.confirmPassword) {
        showToast('请填写完整信息', '', 'warning');
        return;
    }
    
    if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
        showToast('两次输入的新密码不一致', '', 'warning');
        return;
    }
    
    if (passwordForm.value.newPassword.length < 6) {
        showToast('新密码长度至少为6位', '', 'warning');
        return;
    }
    
    const result = changePassword(passwordForm.value.oldPassword, passwordForm.value.newPassword);
    
    if (result.success) {
        showPasswordModal.value = false;
        passwordForm.value = {
            oldPassword: '',
            newPassword: '',
            confirmPassword: ''
        };
        showToast('密码修改成功', '请妥善保管新密码', 'success');
    } else {
        showToast('密码修改失败', result.message, 'error');
    }
}

const openEditModal = () => {
    showEditModal.value = true;
    editForm.value = {
        phone: user.value.phone || '',
        email: user.value.email || ''
    };
}

const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
        showToast('文件大小不能超过 5MB', '', 'warning');
        return;
    }
    if (!file.type.startsWith('image/')) {
        showToast('请上传图片文件', '', 'warning');
        return;
    }
    verifyFile.value = file;
};

const submitVerification = async () => {
    if (!verifyType.value || !verifyFile.value || uploadingVerify.value) return;
    
    uploadingVerify.value = true;
    
    // Check if already verified (to avoid duplicate rewards)
    const wasAlreadyVerified = user.value.companyVerified === true;
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Update user data in both app and portal
    const result = updateUserProfile({
        companyVerified: true
    });
    
    // Also update portal user and add credits
    const portalUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (portalUser && portalUser.id) {
        portalUser.companyVerified = true;
        
        // Add 5 credits as reward for first-time verification
        if (!wasAlreadyVerified) {
            portalUser.quota = (portalUser.quota || 0) + 5;
        }
        
        localStorage.setItem('user', JSON.stringify(portalUser));
    }
    
    // Update app user credits
    if (result.success && !wasAlreadyVerified) {
        result.user.totalCredits = (result.user.totalCredits || 0) + 5;
        localStorage.setItem('userData', JSON.stringify(result.user));
    }
    
    if (result.success) {
        user.value = result.user;
        showVerifyModal.value = false;
        verifyType.value = null;
        verifyFile.value = null;
        showToast('认证成功', '已获得5次使用额度奖励', 'success');
    } else {
        showToast('认证提交失败', '请重试', 'error');
    }
    
    uploadingVerify.value = false;
};
</script>
