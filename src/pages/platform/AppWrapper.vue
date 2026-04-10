<template>
  <!-- Global Toast Container -->
  <Toast :toasts="toasts" @close="removeToast" />

  <!-- Integrated Portal: Direct access to Layout if logged in via Portal -->
  <div class="h-screen w-full bg-tech-bg text-tech-text font-sans antialiased">
    <div v-if="currentView === 'BIG_SCREEN'" class="w-full h-screen bg-black">
       <BigScreen @close="handleNavigate({ view: 'WORKBENCH' })" />
    </div>
    
    <Layout 
      v-else 
      :currentView="currentView" 
      :mode="mode"
      :projectSubView="projectSubView"
      :projectName="selectedProjectName"
      @changeView="handleNavigate"
      @backToGlobal="exitProjectMode"
    >
      <Transition name="fade" mode="out-in">
        
        <!-- Global Views -->
        <component 
          v-if="mode === 'GLOBAL'"
          :is="CurrentGlobalComponent" 
          @navigate="handleNavigate"
          @selectProject="enterProjectMode"
          @cancel="handleNavigate({ view: 'WORKBENCH' })"
          @submit="handleProjectSubmit"
          @logout="handleLogout"
        />

        <!-- Project Views (ProjectDetail acts as the container) -->
        <ProjectDetail 
          v-else
          :projectId="selectedProjectId"
          :activeSubView="projectSubView"
          @navigate="handleNavigate"
        />

      </Transition>
    </Layout>
  </div>
</template>

<script setup>
import { ref, computed, defineAsyncComponent, provide, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import Layout from '../../../test1 - 副本/components/Layout.vue';
import Toast from '../../../test1 - 副本/components/Toast.vue';
import { MOCK_PROJECTS, MOCK_PROJECT_DATA } from '../../../test1 - 副本/constants.js';
import { ProjectStatus } from '../../../test1 - 副本/types.js';
import { initUserData, consumeCredit } from '../../../test1 - 副本/userManager.js';
import { useUser } from '../../composables/useUser';

const router = useRouter();
const { user, isLoggedIn: isPortalLoggedIn, logout: portalLogout } = useUser();

// Async imports with adjusted paths
const Workbench = defineAsyncComponent(() => import('../../../test1 - 副本/views/Workbench.vue'));
const ProjectList = defineAsyncComponent(() => import('../../../test1 - 副本/views/ProjectList.vue'));
const CreateProject = defineAsyncComponent(() => import('../../../test1 - 副本/views/CreateProject.vue'));
const ProjectDetail = defineAsyncComponent(() => import('../../../test1 - 副本/views/ProjectDetail.vue'));
const ModuleDashboard = defineAsyncComponent(() => import('../../../test1 - 副本/views/ModuleDashboard.vue')); 
const DataDashboard = defineAsyncComponent(() => import('../../../test1 - 副本/views/DataDashboard.vue'));
const BigScreen = defineAsyncComponent(() => import('../../../test1 - 副本/views/BigScreen.vue'));
const UserCenter = defineAsyncComponent(() => import('../../../test1 - 副本/views/UserCenter.vue'));

// --- Authentication State ---
// We assume if they reached here, they are authorized via Portal, but we check sync.
onMounted(() => {
  // 1. Sync User Data First
  initUserData(); 
  
  // 2. Check Portal Login
  if (!isPortalLoggedIn.value) {
    showToast('未登录', '请先登录门户', 'error');
    openLogin(); // Open modal instead of redirecting
    router.push('/'); // Go back to home to show the modal over the portal
    return;
  }

  // 3. Ensure User Center has data
  if (currentView.value === 'USER_CENTER' || currentView.value === 'WORKBENCH') {
      // Force refresh user data from portal user state if needed
      // The initUserData handles default, but we want the Synced data
      const syncedData = localStorage.getItem('userData');
      if (!syncedData && user.value) {
           // Re-trigger sync manually if missing
           const targetUser = {
              username: user.value.email || 'admin',
              name: user.value.name || '管理员',
              role: user.value.levelLabel || '普通用户',
              avatar: 'https://picsum.photos/100/100',
              company: user.value.company || '北京中宏安科技发展有限公司',
              phone: '138****8888',
              email: user.value.email || 'admin@zhongan.com',
              isEnterprise: user.value.level === 'enterprise',
              isPersonal: user.value.level === 'personal',
              enterprisePacks: user.value.hasPurchasedEnterprise ? 5 : 0,
              singlePacks: user.value.hasPurchasedSingle ? 1 : 0,
              totalCredits: user.value.quota || 0,
              usedCredits: user.value.usedQuota || 0,
              expireDate: user.value.expireDate || '2024-12-31',
              companyVerified: user.value.companyVerified || false
           };
           localStorage.setItem('userData', JSON.stringify(targetUser));
           localStorage.setItem('userPassword', 'admin');
      } else if (syncedData && user.value) {
          // Sync companyVerified and other fields from portal
          const existingUser = JSON.parse(syncedData);
          if (user.value.companyVerified !== undefined) {
              existingUser.companyVerified = user.value.companyVerified;
          }
          if (user.value.company) {
              existingUser.company = user.value.company;
          }
          if (user.value.quota !== undefined) {
              existingUser.totalCredits = user.value.quota;
          }
          if (user.value.usedQuota !== undefined) {
              existingUser.usedCredits = user.value.usedQuota;
          }
          if (user.value.name) {
              existingUser.name = user.value.name;
          }
          if (user.value.email) {
              existingUser.email = user.value.email;
              existingUser.username = user.value.email;
          }
          // Sync membership status
          if (user.value.level === 'enterprise') {
              existingUser.isEnterprise = true;
              existingUser.isPersonal = false;
          } else if (user.value.level === 'personal') {
              existingUser.isEnterprise = false;
              existingUser.isPersonal = true;
          } else {
              existingUser.isEnterprise = false;
              existingUser.isPersonal = false;
          }
          localStorage.setItem('userData', JSON.stringify(existingUser));
      } else if (!syncedData && !user.value) {
          // If no data at all, initialize with defaults
          initUserData();
      }
  }
});

// --- Navigation State ---
const mode = ref('GLOBAL'); // 'GLOBAL' | 'PROJECT'
const currentView = ref('WORKBENCH');
const selectedProjectId = ref(undefined);
const projectSubView = ref('OVERVIEW');

// --- Toast System ---
const toasts = ref([]);
let toastId = 0;

const showToast = (title, message = '', type = 'success', duration = 3000) => {
  const id = toastId++;
  toasts.value.push({ id, title, message, type, duration });
  if (duration > 0) {
    setTimeout(() => removeToast(id), duration);
  }
};

const removeToast = (id) => {
  const idx = toasts.value.findIndex(t => t.id === id);
  if (idx !== -1) toasts.value.splice(idx, 1);
};

provide('showToast', showToast);

// --- Auth Handlers ---
const handleLogout = () => {
  portalLogout();
  router.push('/');
};

// --- Navigation Logic ---
const selectedProjectName = computed(() => {
   if (!selectedProjectId.value) return '';
   const p = MOCK_PROJECTS.find(x => x.id === selectedProjectId.value);
   return p ? p.name : '未知项目';
});

// Resolving Global Components
const CurrentGlobalComponent = computed(() => {
  switch (currentView.value) {
    case 'WORKBENCH': return Workbench;
    case 'PROJECT_LIST': return ProjectList;
    case 'CREATE_PROJECT': return CreateProject;
    case 'DATA_DASHBOARD': return DataDashboard;
    case 'USER_CENTER': return UserCenter;
    case 'SIMILAR_WASTE_BIDS': 
    case 'CREDIT_CHECK':
    case 'RISK_ANALYSIS':      
    case 'SCORE_DIAGNOSIS':
    case 'TENDER_PARSING':
    case 'BID_GUIDANCE':
    case 'BID_PLANNING':
    case 'FINAL_CHECK':
    case 'COLLUSION_WARNING':
      return ModuleDashboard; 
    default: return Workbench;
  }
});

const moduleInfoMap = {
  'SIMILAR_WASTE_BIDS': { title: '历史废标案例库', desc: '基于全网招投标大数据，智能匹配与当前项目相似的废标案例。', type: 'SIMILAR_WASTE' },
  'CREDIT_CHECK': { title: '企业征信查询', desc: '自动监测投标主体及关联企业的信用状况，包括工商异常、行政处罚等信息。', type: 'CREDIT' },
  'RISK_ANALYSIS': { title: '废标排查仪', desc: 'AI 全文扫描投标文件，自动识别资格条件缺失、格式错误等致命废标项。', type: 'RISK' },
  'SCORE_DIAGNOSIS': { title: '控分计算器', desc: '基于评分标准模拟打分，挖掘潜在丢分点，提供数据支撑的优化策略。', type: 'SCORE' },
  'TENDER_PARSING': { title: '招标文件解析', desc: '查看所有项目的招标文件解析进度。', type: 'PARSING' },
  'BID_GUIDANCE': { title: 'AI 写作助手', desc: '提供高分标书模板与段落生成，辅助标书快速编制。', type: 'GUIDANCE' },
  'FINAL_CHECK': { title: '封标质检', desc: '封标前的最后一道防线，确保文件完整性。', type: 'CHECK' },
  'COLLUSION_WARNING': { title: '围标探测器', desc: '深度扫描潜在的围标风险，包括机器码雷同及IP异常。', type: 'CHECK' },
  'USER_CENTER': { title: '个人中心', desc: '管理账户权益、充值记录及安全设置。', type: 'DEFAULT' }
};

provide('currentModuleType', computed(() => moduleInfoMap[currentView.value]?.type || 'DEFAULT'));
provide('currentModuleInfo', computed(() => moduleInfoMap[currentView.value] || { title: '模块', desc: '' }));

const handleNavigate = (payload) => {
  if (typeof payload === 'string') {
    if (payload === 'PROJECT_DETAIL') {
      return; 
    }
    if (Object.keys(moduleInfoMap).includes(payload) || ['WORKBENCH','PROJECT_LIST','DATA_DASHBOARD','CREATE_PROJECT','BIG_SCREEN','USER_CENTER'].includes(payload)) {
      exitProjectMode();
      currentView.value = payload;
      return;
    }
    return;
  }

  const { view, subView, projectId, id } = payload;
  const targetId = projectId || id;

  if (targetId) {
    enterProjectMode(targetId);
    if (subView) {
      projectSubView.value = subView;
    }
    return;
  }

  if (mode.value === 'PROJECT') {
     if (subView) {
       projectSubView.value = subView;
     } else if (view && view !== 'PROJECT_DETAIL') {
       exitProjectMode();
       currentView.value = view;
     }
     return;
  }

  if (view) {
    currentView.value = view;
  }
};

const enterProjectMode = (projectId) => {
   selectedProjectId.value = projectId;
   mode.value = 'PROJECT';
   projectSubView.value = 'OVERVIEW'; 
   window.scrollTo({ top: 0, behavior: 'smooth' });
};

const exitProjectMode = () => {
   mode.value = 'GLOBAL';
   selectedProjectId.value = undefined;
   currentView.value = 'WORKBENCH'; 
   window.scrollTo({ top: 0, behavior: 'smooth' });
};

const handleProjectSubmit = (formData) => {
  if (!formData.name || !formData.code || !formData.amount) {
    showToast('创建失败', '请填写完整的项目信息', 'error');
    return;
  }

  // Check remaining credits before creating project
  const userData = JSON.parse(localStorage.getItem('userData') || '{}');
  const remainingCredits = (userData.totalCredits || 0) - (userData.usedCredits || 0);
  
  if (remainingCredits <= 0) {
    showToast('账号审查额度用尽', '请前往个人中心充值审查额度', 'error');
    setTimeout(() => {
      router.push('/user/assets');
    }, 1500);
    return;
  }

  const timestamp = Date.now();
  const projectId = `P-${timestamp}`;
  
  const newProject = {
    id: projectId,
    name: formData.name,
    code: formData.code,
    amount: parseFloat(formData.amount) || 0,
    region: formData.name.includes('北京') ? '北京市' : formData.name.includes('上海') ? '上海市' : '其他地区',
    uploadDate: new Date().toISOString().split('T')[0],
    status: ProjectStatus.ANALYZING,
    scoreEstimate: 0,
    riskCount: 0,
    tags: ['新项目', '待分析']
  };
  
  MOCK_PROJECTS.push(newProject);
  
  const templateData = MOCK_PROJECT_DATA['P-2023002'] || MOCK_PROJECT_DATA['P-2023001'];
  const newProjectData = JSON.parse(JSON.stringify(templateData));
  newProjectData.tenderInfo.projectName = formData.name;
  newProjectData.tenderInfo.maxPrice = `${formData.amount} 万元`;
  
  const hasBidFile = !!formData.bidFile;
  newProjectData.moduleProgress = {
    TENDER_OCR: { progress: 0, status: 'processing', name: '招标文件OCR解析' },
    ...(hasBidFile ? {
      BID_OCR: { progress: 0, status: 'pending', name: '投标文件OCR解析' }
    } : {}),
    PARSING: { progress: 0, status: 'pending', name: '招标文件解析' },
    GUIDANCE: { progress: 0, status: 'pending', name: '编制指引' },
    CREDIT: { progress: 0, status: 'pending', name: '违法失信自筛' },
    SIMILAR_WASTE: { progress: 0, status: 'pending', name: '同类废标清单' },
    ...(hasBidFile ? {
      RISK: { progress: 0, status: 'pending', name: '废标排查仪' },
      SCORE: { progress: 0, status: 'pending', name: '控分计算器' },
      FINAL_CHECK: { progress: 0, status: 'pending', name: '电子标前检查' },
      CHECK: { progress: 0, status: 'pending', name: '围标探测器' }
    } : {})
  };
  
  newProjectData.isAnalysisComplete = false;
  
  if (formData.bidFile) {
    newProjectData.bidFile = {
      name: formData.bidFile.name,
      size: formData.bidFile.size,
      uploadTime: new Date().toISOString()
    };
  } else {
    newProjectData.bidFile = null;
  }
  
  MOCK_PROJECT_DATA[projectId] = newProjectData;
  
  showToast('项目创建成功', 'AI 正在后台进行解析...', 'success');
  
  startModuleProgress(projectId, hasBidFile, showToast);
  
  setTimeout(() => {
    enterProjectMode(projectId);
  }, 1000);
};

const startModuleProgress = (projectId, hasBidFile, toastFn) => {
  const updateProgress = (module, progress) => {
    if (MOCK_PROJECT_DATA[projectId]?.moduleProgress?.[module]) {
      MOCK_PROJECT_DATA[projectId].moduleProgress[module].progress = progress;
      if (progress >= 100) {
        MOCK_PROJECT_DATA[projectId].moduleProgress[module].status = 'completed';
        const moduleName = MOCK_PROJECT_DATA[projectId].moduleProgress[module].name;
        toastFn('模块完成', `${moduleName}已完成分析`, 'success', 2000);
        
        if (module === 'TENDER_OCR') {
          startPreBidModules(projectId, toastFn);
        } else if (module === 'BID_OCR') {
          startPostBidModules(projectId, toastFn);
        }
      }
    }
  };
  
  const tenderOcrSteps = 20;
  const tenderOcrDuration = 3000;
  const tenderOcrStepDuration = tenderOcrDuration / tenderOcrSteps;
  for (let i = 0; i <= tenderOcrSteps; i++) {
    setTimeout(() => {
      const progress = Math.min((i / tenderOcrSteps) * 100, 100);
      updateProgress('TENDER_OCR', progress);
    }, i * tenderOcrStepDuration);
  }
  
  if (hasBidFile) {
    setTimeout(() => {
      if (MOCK_PROJECT_DATA[projectId]?.moduleProgress?.BID_OCR) {
        MOCK_PROJECT_DATA[projectId].moduleProgress.BID_OCR.status = 'processing';
      }
      const bidOcrSteps = 20;
      const bidOcrDuration = 3000;
      const bidOcrStepDuration = bidOcrDuration / bidOcrSteps;
      for (let i = 0; i <= bidOcrSteps; i++) {
        setTimeout(() => {
          const progress = Math.min((i / bidOcrSteps) * 100, 100);
          updateProgress('BID_OCR', progress);
        }, i * bidOcrStepDuration);
      }
    }, tenderOcrDuration);
  }
  
  const totalDuration = hasBidFile ? 25000 : 12000;
  setTimeout(() => {
    if (MOCK_PROJECT_DATA[projectId]) {
      MOCK_PROJECT_DATA[projectId].isAnalysisComplete = true;
      const project = MOCK_PROJECTS.find(p => p.id === projectId);
      if (project) {
        project.status = ProjectStatus.COMPLETED;
      }
      toastFn('分析完成', '所有模块已完成分析，可以查看完整报告', 'success', 3000);
    }
  }, totalDuration);
};

const startPreBidModules = (projectId, toastFn) => {
  const updateProgress = (module, progress) => {
    if (MOCK_PROJECT_DATA[projectId]?.moduleProgress?.[module]) {
      MOCK_PROJECT_DATA[projectId].moduleProgress[module].progress = progress;
      if (progress >= 100) {
        MOCK_PROJECT_DATA[projectId].moduleProgress[module].status = 'completed';
        const moduleName = MOCK_PROJECT_DATA[projectId].moduleProgress[module].name;
        toastFn('模块完成', `${moduleName}已完成分析`, 'success', 2000);
      }
    }
  };
  
  const preBidModules = {
    PARSING: { duration: 5000 },
    GUIDANCE: { duration: 5000 },
    CREDIT: { duration: 3000 },
    SIMILAR_WASTE: { duration: 3000 },
  };
  
  Object.keys(preBidModules).forEach(module => {
    const { duration } = preBidModules[module];
    const steps = 20;
    const stepDuration = duration / steps;
    
    if (MOCK_PROJECT_DATA[projectId]?.moduleProgress?.[module]) {
      MOCK_PROJECT_DATA[projectId].moduleProgress[module].status = 'processing';
    }
    
    for (let i = 0; i <= steps; i++) {
      setTimeout(() => {
        const progress = Math.min((i / steps) * 100, 100);
        updateProgress(module, progress);
      }, i * stepDuration);
    }
  });
};

const startPostBidModules = (projectId, toastFn) => {
  const updateProgress = (module, progress) => {
    if (MOCK_PROJECT_DATA[projectId]?.moduleProgress?.[module]) {
      MOCK_PROJECT_DATA[projectId].moduleProgress[module].progress = progress;
      if (progress >= 100) {
        MOCK_PROJECT_DATA[projectId].moduleProgress[module].status = 'completed';
        const moduleName = MOCK_PROJECT_DATA[projectId].moduleProgress[module].name;
        toastFn('模块完成', `${moduleName}已完成分析`, 'success', 2000);
      }
    }
  };
  
  const postBidModules = {
    RISK: { duration: 5000 },
    SCORE: { duration: 5000 },
    FINAL_CHECK: { duration: 3000 },
    CHECK: { duration: 4000 },
  };
  
  Object.keys(postBidModules).forEach(module => {
    const { duration } = postBidModules[module];
    const steps = 20;
    const stepDuration = duration / steps;
    
    if (MOCK_PROJECT_DATA[projectId]?.moduleProgress?.[module]) {
      MOCK_PROJECT_DATA[projectId].moduleProgress[module].status = 'processing';
    }
    
    for (let i = 0; i <= steps; i++) {
      setTimeout(() => {
        const progress = Math.min((i / steps) * 100, 100);
        updateProgress(module, progress);
      }, i * stepDuration);
    }
  });
};
</script>

<style scoped>
/* Inherit global styles if needed */
</style>

