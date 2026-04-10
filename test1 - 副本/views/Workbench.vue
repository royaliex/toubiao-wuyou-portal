
<template>
  <div class="max-w-7xl mx-auto space-y-8 animate-fadeIn pb-10 text-slate-900">
    
    <!-- 1. Monitor Header -->
    <div class="flex justify-between items-end mb-4">
       <div>
          <h2 class="text-2xl font-bold text-slate-900 flex items-center gap-3">
             <Radar :size="28" class="text-tech-primary" />
             全域风险监控台
          </h2>
          <p class="text-slate-500 text-sm mt-1">AI 实时监护中，当前覆盖 <span class="text-slate-900 font-bold">{{ projects.length }}</span> 个投标项目</p>
       </div>
       <div class="flex gap-3">
          <div class="bg-white px-3 py-1.5 rounded border border-tech-border flex items-center gap-2 text-xs text-slate-600 shadow-sm">
             <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> 引擎状态: 正常
          </div>
       </div>
    </div>

    <!-- 2. Risk Overview Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
       <Card className="bg-red-500/5 border-red-500/20 group hover:border-red-500/50">
          <div class="flex justify-between items-start mb-2">
             <div class="text-xs font-bold text-red-400 uppercase tracking-wider">高危预警</div>
             <ShieldAlert :size="20" class="text-red-500" />
          </div>
          <div class="text-3xl font-bold text-slate-900 font-mono">1 <span class="text-sm text-slate-500 font-sans">个</span></div>
          <div class="text-[10px] text-slate-500 mt-1">存在致命废标项，建议立即处理</div>
       </Card>

       <Card className="bg-orange-500/5 border-orange-500/20 group hover:border-orange-500/50">
          <div class="flex justify-between items-start mb-2">
             <div class="text-xs font-bold text-orange-400 uppercase tracking-wider">扣分风险</div>
             <AlertTriangle :size="20" class="text-orange-500" />
          </div>
          <div class="text-3xl font-bold text-slate-900 font-mono">3 <span class="text-sm text-slate-500 font-sans">个</span></div>
          <div class="text-[10px] text-slate-500 mt-1">预估失分超过 5 分</div>
       </Card>

       <Card className="bg-blue-500/5 border-blue-500/20 group hover:border-blue-500/50">
          <div class="flex justify-between items-start mb-2">
             <div class="text-xs font-bold text-blue-400 uppercase tracking-wider">临近截标</div>
             <Timer :size="20" class="text-blue-500" />
          </div>
          <div class="text-3xl font-bold text-slate-900 font-mono">2 <span class="text-sm text-slate-500 font-sans">个</span></div>
          <div class="text-[10px] text-slate-500 mt-1">3 天内截止投标</div>
       </Card>

       <Card className="bg-green-500/5 border-green-500/20 group hover:border-green-500/50">
          <div class="flex justify-between items-start mb-2">
             <div class="text-xs font-bold text-green-400 uppercase tracking-wider">健康项目</div>
             <Activity :size="20" class="text-green-500" />
          </div>
          <div class="text-3xl font-bold text-slate-900 font-mono">115 <span class="text-sm text-slate-500 font-sans">个</span></div>
          <div class="text-[10px] text-slate-500 mt-1">各项指标正常</div>
       </Card>
    </div>

    <!-- 3. Project Monitor Grid -->
    <div>
       <div class="flex justify-between items-center mb-4">
          <div class="flex gap-2 bg-white p-1 rounded-lg border border-tech-border shadow-sm">
             <button @click="sortMode = 'RISK'" class="px-3 py-1 text-xs rounded transition-all" :class="sortMode === 'RISK' ? 'bg-red-500/15 text-red-500 font-bold' : 'text-slate-500 hover:text-slate-800'">按风险等级</button>
             <button @click="sortMode = 'TIME'" class="px-3 py-1 text-xs rounded transition-all" :class="sortMode === 'TIME' ? 'bg-blue-500/15 text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-800'">按截标时间</button>
             <button @click="sortMode = 'SCORE'" class="px-3 py-1 text-xs rounded transition-all" :class="sortMode === 'SCORE' ? 'bg-tech-primary/15 text-tech-primary font-bold' : 'text-slate-500 hover:text-slate-800'">按预估得分</button>
          </div>
          
          <div class="relative">
             <Search :size="14" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"/>
             <input type="text" placeholder="检索项目监控..." class="bg-white border border-tech-border rounded-full pl-9 pr-4 py-1.5 text-xs text-slate-900 focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/20 outline-none w-64"/>
          </div>
       </div>

       <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
             v-for="project in sortedProjects" 
             :key="project.id"
             @click="emit('navigate', { projectId: project.id })"
             class="glass-panel p-0 rounded-xl overflow-hidden cursor-pointer group transition-all hover:translate-y-[-4px] hover:shadow-[0_12px_30px_rgba(15,23,42,0.12)] border border-tech-border hover:border-tech-primary/50"
          >
             <!-- Header Status Strip -->
             <div class="h-1 w-full" :class="getHealthColor(project)"></div>
             
             <div class="p-5">
                <div class="flex justify-between items-start mb-3">
                   <div class="flex flex-col">
                      <span class="text-[10px] font-mono text-slate-500 mb-1">{{ project.code.split('-').slice(0,3).join('-') }}</span>
                      <h3 class="font-bold text-slate-900 text-sm line-clamp-1 group-hover:text-tech-primary">{{ project.name }}</h3>
                   </div>
                   <div class="px-2 py-0.5 rounded text-[10px] font-bold border whitespace-nowrap" :class="getHealthBadge(project)">
                      {{ getHealthLabel(project) }}
                   </div>
                </div>

                <!-- Core Metrics Grid -->
                <div class="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-tech-border">
                   <div class="flex flex-col items-center border-r border-tech-border pr-2">
                      <div class="text-[10px] text-slate-500 uppercase">预估得分</div>
                      <div class="font-mono font-bold text-lg" :class="getScoreColor(project.scoreEstimate)">
                         {{ project.scoreEstimate || '-' }}
                      </div>
                   </div>
                   <div class="flex flex-col items-center border-r border-white/5 px-2">
                      <div class="text-[10px] text-slate-500 uppercase">废标风险</div>
                      <!-- UPDATED: Show count of risks instead of probability -->
                      <div class="font-mono font-bold text-lg" :class="project.riskCount > 0 ? 'text-red-500' : 'text-green-500'">
                         {{ project.riskCount > 0 ? project.riskCount + ' 项' : '无' }}
                      </div>
                   </div>
                   <div class="flex flex-col items-center pl-2">
                      <div class="text-[10px] text-slate-500 uppercase">截标倒计时</div>
                      <div class="font-mono font-bold text-lg text-slate-900">
                         12<span class="text-xs text-slate-500 font-sans font-normal">天</span>
                      </div>
                   </div>
                </div>
                
                <!-- AI Status Footer -->
                <div class="mt-4 flex items-center gap-2 text-[10px] text-slate-600 bg-white/70 p-2 rounded border border-tech-border">
                   <BrainCircuit :size="12" class="text-tech-primary" />
                   <span v-if="project.status === 'COMPLETED'">AI 诊断完成，点击查看报告</span>
                   <span v-else-if="project.status === 'ANALYZING'">
                      AI 最新诊断：正在全量扫描中... 
                      <span v-if="getProjectProgress(project.id)" class="text-tech-primary font-bold">
                         {{ getProjectProgress(project.id) }}
                      </span>
                   </span>
                   <span v-else>发现 3 个商务扣分项</span>
                </div>
             </div>
          </div>

          <!-- New Project Card -->
          <div 
             @click="emit('navigate', 'CREATE_PROJECT')"
             class="border border-dashed border-tech-border rounded-xl flex flex-col items-center justify-center text-slate-500 hover:text-tech-primary hover:border-tech-primary/40 transition-all cursor-pointer min-h-[180px] group bg-white"
          >
             <div class="w-12 h-12 rounded-full bg-white flex items-center justify-center group-hover:scale-110 transition-transform mb-3 border border-tech-border group-hover:bg-tech-primary/10 group-hover:border-tech-primary/40">
                <Plus :size="24"/>
             </div>
             <div class="text-sm font-bold">接入新项目</div>
             <div class="text-xs text-slate-500 mt-1">上传招标文件开始诊断</div>
          </div>
       </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { MOCK_PROJECTS, MOCK_PROJECT_DATA } from '../constants.js'; // Updated path
import { ProjectStatus } from '../types.js'; // Updated path
import Card from '../components/Card.vue';
import { 
  Radar, ShieldAlert, AlertTriangle, Timer, Activity, Search, BrainCircuit, Plus
} from '../components/Icons.js';

const emit = defineEmits(['navigate']);

const sortMode = ref('RISK'); // RISK, TIME, SCORE

const projects = MOCK_PROJECTS;

// 获取项目进度文本
const getProjectProgress = (projectId) => {
  const projectData = MOCK_PROJECT_DATA[projectId];
  if (!projectData?.moduleProgress) return null;
  
  const progress = projectData.moduleProgress;
  // 优先显示OCR进度
  if (progress.TENDER_OCR && progress.TENDER_OCR.status === 'processing') {
    return `招标文件OCR解析 ${Math.round(progress.TENDER_OCR.progress)}%`;
  }
  if (progress.BID_OCR && progress.BID_OCR.status === 'processing') {
    return `投标文件OCR解析 ${Math.round(progress.BID_OCR.progress)}%`;
  }
  // 找到正在处理的其他模块
  const processingModule = Object.keys(progress).find(key => 
    key !== 'TENDER_OCR' && key !== 'BID_OCR' && progress[key].status === 'processing'
  );
  if (processingModule) {
    const moduleInfo = progress[processingModule];
    return `${moduleInfo.name} ${Math.round(moduleInfo.progress)}%`;
  }
  
  // 如果没有正在处理的，返回第一个未完成的
  const pendingModule = Object.keys(progress).find(key => progress[key].status === 'pending');
  if (pendingModule) {
    return `等待开始：${progress[pendingModule].name}`;
  }
  
  return null;
};

const sortedProjects = computed(() => {
   const list = [...projects]; 
   
   if (sortMode.value === 'RISK') {
      // Sort by risk count desc
      return list.sort((a, b) => (b.riskCount || 0) - (a.riskCount || 0));
   }
   if (sortMode.value === 'SCORE') {
      return list.sort((a, b) => (a.scoreEstimate || 0) - (b.scoreEstimate || 0));
   }
   // Time mock sort
   return list;
});

const getHealthColor = (p) => {
   if (p.status === ProjectStatus.COMPLETED) return 'bg-tech-secondary shadow-[0_0_10px_#8b5cf6]';
   if (p.riskCount > 0 || p.status === ProjectStatus.RISK_HIGH) return 'bg-red-500 shadow-[0_0_10px_#ef4444]';
   if (!p.scoreEstimate || p.scoreEstimate < 60) return 'bg-orange-500';
   return 'bg-green-500';
};

const getHealthBadge = (p) => {
   if (p.status === ProjectStatus.COMPLETED) return 'bg-tech-secondary/10 text-tech-secondary border-tech-secondary/20';
   if (p.riskCount > 0 || p.status === ProjectStatus.RISK_HIGH) return 'bg-red-500/10 text-red-400 border-red-500/20';
   if (p.status === ProjectStatus.ANALYZING) return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
   return 'bg-green-500/10 text-green-400 border-green-500/20';
};

const getHealthLabel = (p) => {
   if (p.status === ProjectStatus.COMPLETED) return '已完结';
   if (p.riskCount > 0) return '高危预警';
   if (p.status === ProjectStatus.ANALYZING) return '诊断中';
   return '健康';
};

const getScoreColor = (score) => {
   if (!score) return 'text-slate-500';
   if (score < 60) return 'text-red-500';
   if (score < 80) return 'text-orange-400';
   return 'text-green-400';
};
</script>
