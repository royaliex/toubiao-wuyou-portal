

<template>
  <!-- Global Toast Container -->
  <Toast :toasts="toasts" @close="removeToast" />

  <!-- 1. LOGIN SCREEN -->
  <Login v-if="!isLoggedIn" @login="handleLoginSuccess" />

  <!-- 2. MAIN APP -->
  <template v-else>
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
  </template>
</template>

<script setup>
import { ref, computed, defineAsyncComponent, provide, onMounted } from 'vue';
import Layout from './components/Layout.vue';
import Toast from './components/Toast.vue';
import Login from './views/Login.vue';
import { MOCK_PROJECTS, MOCK_PROJECT_DATA } from './constants.js'; // Updated path
import { ProjectStatus } from './types.js';
import { initUserData } from './userManager.js';

// 初始化用户数据
onMounted(() => {
  initUserData();
});

// Async imports
const Workbench = defineAsyncComponent(() => import('./views/Workbench.vue'));
const ProjectList = defineAsyncComponent(() => import('./views/ProjectList.vue'));
const CreateProject = defineAsyncComponent(() => import('./views/CreateProject.vue'));
const ProjectDetail = defineAsyncComponent(() => import('./views/ProjectDetail.vue'));
const ModuleDashboard = defineAsyncComponent(() => import('./views/ModuleDashboard.vue')); 
const DataDashboard = defineAsyncComponent(() => import('./views/DataDashboard.vue'));
const BigScreen = defineAsyncComponent(() => import('./views/BigScreen.vue'));
const UserCenter = defineAsyncComponent(() => import('./views/UserCenter.vue'));

// --- Authentication State ---
const isLoggedIn = ref(false); // Default to false to show Login first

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

// Provide toast to all children
provide('showToast', showToast);

// --- Auth Handlers ---
const handleLoginSuccess = () => {
  isLoggedIn.value = true;
  showToast('欢迎回来', '登录成功', 'success');
};

const handleLogout = () => {
  isLoggedIn.value = false;
  // Reset view state
  mode.value = 'GLOBAL';
  currentView.value = 'WORKBENCH';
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
    case 'RISK_ANALYSIS':      // Allow direct access to module dashboard in global mode
    case 'SCORE_DIAGNOSIS':
    // case 'AI_OPTIMIZATION': // REMOVED
    case 'TENDER_PARSING':
    case 'BID_GUIDANCE':
    case 'BID_PLANNING':
    case 'FINAL_CHECK':
    case 'COLLUSION_WARNING':
      return ModuleDashboard; 
    default: return Workbench;
  }
});

// Provide module context - Updated descriptions for Capability Platform
const moduleInfoMap = {
  'SIMILAR_WASTE_BIDS': { title: '历史废标案例库', desc: '基于全网招投标大数据，智能匹配与当前项目相似的废标案例。', type: 'SIMILAR_WASTE' },
  'CREDIT_CHECK': { title: '企业征信查询', desc: '自动监测投标主体及关联企业的信用状况，包括工商异常、行政处罚等信息。', type: 'CREDIT' },
  'RISK_ANALYSIS': { title: '废标排查仪', desc: 'AI 全文扫描投标文件，自动识别资格条件缺失、格式错误等致命废标项。', type: 'RISK' },
  'SCORE_DIAGNOSIS': { title: '控分计算器', desc: '基于评分标准模拟打分，挖掘潜在丢分点，提供数据支撑的优化策略。', type: 'SCORE' },
  // 'AI_OPTIMIZATION': { title: '标书内容润色', desc: '基于语义分析，为标书内容提供润色和增强建议。', type: 'DEFAULT' }, // REMOVED
  'TENDER_PARSING': { title: '招标文件解析', desc: '查看所有项目的招标文件解析进度。', type: 'PARSING' },
  'BID_GUIDANCE': { title: 'AI 写作助手', desc: '提供高分标书模板与段落生成，辅助标书快速编制。', type: 'GUIDANCE' },
  'FINAL_CHECK': { title: '封标质检', desc: '封标前的最后一道防线，确保文件完整性。', type: 'CHECK' },
  'COLLUSION_WARNING': { title: '围标探测器', desc: '深度扫描潜在的围标风险，包括机器码雷同及IP异常。', type: 'CHECK' },
  'USER_CENTER': { title: '个人中心', desc: '管理账户权益、充值记录及安全设置。', type: 'DEFAULT' }
};

provide('currentModuleType', computed(() => moduleInfoMap[currentView.value]?.type || 'DEFAULT'));
provide('currentModuleInfo', computed(() => moduleInfoMap[currentView.value] || { title: '模块', desc: '' }));

// Robust Navigation Handler
const handleNavigate = (payload) => {
  // 1. Normalize String Input
  if (typeof payload === 'string') {
    if (payload === 'PROJECT_DETAIL') {
      console.warn("Call handleNavigate with object {view:'PROJECT_DETAIL', id: '...'}");
      return; 
    }
    // Check if it's a global view
    if (Object.keys(moduleInfoMap).includes(payload) || ['WORKBENCH','PROJECT_LIST','DATA_DASHBOARD','CREATE_PROJECT','BIG_SCREEN','USER_CENTER'].includes(payload)) {
      exitProjectMode();
      currentView.value = payload;
      return;
    }
    return;
  }

  // 2. Handle Object Input
  const { view, subView, projectId, id } = payload;
  const targetId = projectId || id;

  // Case A: Enter Project Mode
  if (targetId) {
    enterProjectMode(targetId);
    if (subView) {
      projectSubView.value = subView;
    }
    return;
  }

  // Case B: Navigation within Project Mode
  if (mode.value === 'PROJECT') {
     if (subView) {
       projectSubView.value = subView;
     } else if (view && view !== 'PROJECT_DETAIL') {
       // Requesting a global view from inside a project -> Exit project mode
       exitProjectMode();
       currentView.value = view;
     }
     return;
  }

  // Case C: Navigation within Global Mode
  if (view) {
    currentView.value = view;
  }
};

const enterProjectMode = (projectId) => {
   selectedProjectId.value = projectId;
   mode.value = 'PROJECT';
   projectSubView.value = 'OVERVIEW'; // Reset to overview
   window.scrollTo({ top: 0, behavior: 'smooth' });
};

const exitProjectMode = () => {
   mode.value = 'GLOBAL';
   selectedProjectId.value = undefined;
   currentView.value = 'WORKBENCH'; // Or keep previous global view? Workbench is safer.
   window.scrollTo({ top: 0, behavior: 'smooth' });
};

const handleProjectSubmit = (formData) => {
  // formData 包含 name, code, amount, bidFile (可选)
  if (!formData.name || !formData.code || !formData.amount) {
    showToast('创建失败', '请填写完整的项目信息', 'error');
    return;
  }

  // 生成新的项目ID（基于时间戳）
  const timestamp = Date.now();
  const projectId = `P-${timestamp}`;
  
  // 创建新项目（使用上海项目数据作为模板）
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
  
  // 添加到项目列表
  MOCK_PROJECTS.push(newProject);
  
  // 创建项目详情数据（基于上海项目数据）
  const templateData = MOCK_PROJECT_DATA['P-2023002'] || MOCK_PROJECT_DATA['P-2023001'];
  const newProjectData = JSON.parse(JSON.stringify(templateData));
  // 更新项目信息
  newProjectData.tenderInfo.projectName = formData.name;
  newProjectData.tenderInfo.maxPrice = `${formData.amount} 万元`;
  
  // 初始化各模块进度状态
  const hasBidFile = !!formData.bidFile;
  newProjectData.moduleProgress = {
    // OCR阶段
    TENDER_OCR: { progress: 0, status: 'processing', name: '招标文件OCR解析' },
    ...(hasBidFile ? {
      BID_OCR: { progress: 0, status: 'pending', name: '投标文件OCR解析' }
    } : {}),
    // 编标前模块（等待招标文件OCR完成后启动）
    PARSING: { progress: 0, status: 'pending', name: '招标文件解析' },
    GUIDANCE: { progress: 0, status: 'pending', name: '编制指引' },
    CREDIT: { progress: 0, status: 'pending', name: '违法失信自筛' },
    SIMILAR_WASTE: { progress: 0, status: 'pending', name: '同类废标清单' },
    // 编标后模块（等待投标文件OCR完成后启动，如果有投标文件）
    ...(hasBidFile ? {
      RISK: { progress: 0, status: 'pending', name: '废标排查仪' },
      SCORE: { progress: 0, status: 'pending', name: '控分计算器' },
      FINAL_CHECK: { progress: 0, status: 'pending', name: '电子标前检查' },
      CHECK: { progress: 0, status: 'pending', name: '围标探测器' }
    } : {})
  };
  
  // 标记为未完成审查
  newProjectData.isAnalysisComplete = false;
  
  // 如果有投标文件，保存它
  if (formData.bidFile) {
    newProjectData.bidFile = {
      name: formData.bidFile.name,
      size: formData.bidFile.size,
      uploadTime: new Date().toISOString()
    };
  } else {
    // 如果没有投标文件，确保 bidFile 为 null
    newProjectData.bidFile = null;
  }
  
  // 添加到项目数据
  MOCK_PROJECT_DATA[projectId] = newProjectData;
  
  showToast('项目创建成功', 'AI 正在后台进行解析...', 'success');
  
  // 启动进度更新
  startModuleProgress(projectId, hasBidFile, showToast);
  
  // 导航到新项目
  setTimeout(() => {
    enterProjectMode(projectId);
  }, 1000);
};

// 启动模块进度更新（总时长约25秒）
const startModuleProgress = (projectId, hasBidFile, toastFn) => {
  const updateProgress = (module, progress) => {
    if (MOCK_PROJECT_DATA[projectId]?.moduleProgress?.[module]) {
      MOCK_PROJECT_DATA[projectId].moduleProgress[module].progress = progress;
      if (progress >= 100) {
        MOCK_PROJECT_DATA[projectId].moduleProgress[module].status = 'completed';
        const moduleName = MOCK_PROJECT_DATA[projectId].moduleProgress[module].name;
        toastFn('模块完成', `${moduleName}已完成分析`, 'success', 2000);
        
        // OCR完成后启动后续模块
        if (module === 'TENDER_OCR') {
          // 招标文件OCR完成后，启动编标前模块（并行）
          startPreBidModules(projectId, toastFn);
        } else if (module === 'BID_OCR') {
          // 投标文件OCR完成后，启动编标后模块（并行）
          startPostBidModules(projectId, toastFn);
        }
      }
    }
  };
  
  // 1. 先启动招标文件OCR（3秒）
  const tenderOcrSteps = 20;
  const tenderOcrDuration = 3000;
  const tenderOcrStepDuration = tenderOcrDuration / tenderOcrSteps;
  for (let i = 0; i <= tenderOcrSteps; i++) {
    setTimeout(() => {
      const progress = Math.min((i / tenderOcrSteps) * 100, 100);
      updateProgress('TENDER_OCR', progress);
    }, i * tenderOcrStepDuration);
  }
  
  // 2. 如果有投标文件，启动投标文件OCR（在招标文件OCR完成后立即开始，3秒）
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
  
  // 计算总时长：OCR(3s) + 编标前模块(9s) + 投标文件OCR(3s) + 编标后模块(10s) = 25s
  // 如果没有投标文件：OCR(3s) + 编标前模块(9s) = 12s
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

// 启动编标前模块（并行执行）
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
  
  // 编标前模块并行执行（9秒内完成）
  const preBidModules = {
    PARSING: { duration: 5000 },      // 5秒
    GUIDANCE: { duration: 5000 },     // 5秒
    CREDIT: { duration: 3000 },       // 3秒
    SIMILAR_WASTE: { duration: 3000 }, // 3秒
  };
  
  Object.keys(preBidModules).forEach(module => {
    const { duration } = preBidModules[module];
    const steps = 20;
    const stepDuration = duration / steps;
    
    // 设置状态为处理中
    if (MOCK_PROJECT_DATA[projectId]?.moduleProgress?.[module]) {
      MOCK_PROJECT_DATA[projectId].moduleProgress[module].status = 'processing';
    }
    
    // 更新进度（并行执行，都从0开始）
    for (let i = 0; i <= steps; i++) {
      setTimeout(() => {
        const progress = Math.min((i / steps) * 100, 100);
        updateProgress(module, progress);
      }, i * stepDuration);
    }
  });
};

// 启动编标后模块（并行执行）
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
  
  // 编标后模块并行执行（10秒内完成）
  const postBidModules = {
    RISK: { duration: 5000 },      // 5秒
    SCORE: { duration: 5000 },     // 5秒
    FINAL_CHECK: { duration: 3000 }, // 3秒
    CHECK: { duration: 4000 },     // 4秒
  };
  
  Object.keys(postBidModules).forEach(module => {
    const { duration } = postBidModules[module];
    const steps = 20;
    const stepDuration = duration / steps;
    
    // 设置状态为处理中
    if (MOCK_PROJECT_DATA[projectId]?.moduleProgress?.[module]) {
      MOCK_PROJECT_DATA[projectId].moduleProgress[module].status = 'processing';
    }
    
    // 更新进度（并行执行，都从0开始）
    for (let i = 0; i <= steps; i++) {
      setTimeout(() => {
        const progress = Math.min((i / steps) * 100, 100);
        updateProgress(module, progress);
      }, i * stepDuration);
    }
  });
};
</script>
