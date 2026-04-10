
<template>
  <div class="max-w-7xl mx-auto space-y-6 animate-fadeIn pb-10 h-full flex flex-col text-slate-900">
    <!-- Header Actions -->
    <div class="flex justify-between items-center shrink-0">
      <h2 class="text-2xl font-bold text-slate-900 flex items-center gap-3">
        <div class="p-2 bg-tech-primary/10 rounded-lg border border-tech-primary/20 text-tech-primary shadow-sm">
           <Layers :size="24" />
        </div>
        项目风险排查清单
      </h2>
      <div class="flex gap-3">
        <div class="relative group">
           <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-tech-primary transition-colors" :size="16" />
           <input 
             type="text" 
             placeholder="搜索项目名称/编号..." 
             class="pl-9 pr-4 py-2 bg-white border border-tech-border rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-tech-primary/30 focus:border-tech-primary outline-none w-64 transition-all"
           />
        </div>
        <button class="flex items-center gap-2 px-4 py-2 bg-white border border-tech-border rounded-lg text-sm text-slate-700 hover:border-tech-primary/40 hover:text-tech-primary transition-colors shadow-sm">
           <Filter :size="16" /> 状态筛选
        </button>
        <button 
           @click="emit('navigate', { view: 'CREATE_PROJECT' })"
           class="flex items-center gap-2 px-4 py-2 bg-tech-primary hover:bg-blue-600 text-white rounded-lg text-sm font-bold shadow-[0_12px_30px_rgba(37,99,235,0.25)] transition-all"
        >
           <Plus :size="16" /> 接入新项目
        </button>
      </div>
    </div>

    <!-- Data Grid -->
    <div class="flex-1 glass-panel rounded-xl border border-tech-border overflow-hidden flex flex-col">
       <!-- Table Header -->
       <div class="grid grid-cols-12 gap-4 px-6 py-4 bg-white/80 border-b border-tech-border text-xs font-bold text-slate-500 uppercase tracking-wider items-center">
          <div class="col-span-4 flex items-center gap-2 cursor-pointer hover:text-tech-primary transition-colors">
             项目信息 <ArrowUpDown :size="12" />
          </div>
          <div class="col-span-2 text-center">健康状态</div>
          <div class="col-span-2 text-right cursor-pointer hover:text-tech-primary transition-colors">
             废标概率 <ArrowUpDown :size="12" />
          </div>
          <div class="col-span-2 text-right">预估得分</div>
          <div class="col-span-2 text-right">操作</div>
       </div>

       <!-- Table Body -->
       <div class="overflow-y-auto custom-scrollbar flex-1 p-2 space-y-1">
          <div 
            v-for="project in projects" 
            :key="project.id" 
            class="grid grid-cols-12 gap-4 px-4 py-4 hover:bg-white/80 rounded-lg transition-colors items-center group cursor-pointer border border-transparent hover:border-tech-primary/20"
            @click="emit('navigate', { view: 'PROJECT_DETAIL', projectId: project.id })"
          >
             <!-- Name & Code -->
             <div class="col-span-4 min-w-0 pr-4">
                <div class="font-bold text-slate-900 text-sm truncate group-hover:text-tech-primary transition-colors">{{ project.name }}</div>
                <div class="flex items-center gap-2 mt-1">
                   <span class="text-[10px] font-mono text-slate-500 bg-white/70 px-1.5 py-0.5 rounded border border-tech-border">{{ project.code }}</span>
                   <span class="text-[10px] text-slate-500 border border-tech-border px-1.5 py-0.5 rounded flex items-center gap-1 bg-white/70">
                      <Coins :size="10" /> {{ project.amount }}万
                   </span>
                </div>
             </div>

             <!-- Health Status -->
             <div class="col-span-2 flex justify-center">
                <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border text-xs font-medium w-28 justify-center" :class="getStatusStyle(project.status)">
                   <div class="w-1.5 h-1.5 rounded-full animate-pulse bg-current shrink-0"></div>
                   {{ getStatusLabel(project.status) }}
                </div>
             </div>

             <!-- Waste Prob -->
             <div class="col-span-2 text-right">
                <div v-if="project.status === 'ANALYZING'" class="text-slate-600 text-xs animate-pulse">计算中...</div>
                <div v-else class="text-sm font-mono font-bold" :class="project.wasteBidProb > 0 ? 'text-red-500' : 'text-slate-500'">
                   {{ project.wasteBidProb > 0 ? project.wasteBidProb + '%' : '-' }}
                </div>
             </div>

             <!-- Score -->
             <div class="col-span-2 text-right">
                <div v-if="project.status === 'ANALYZING'" class="text-slate-600 text-xs animate-pulse">计算中...</div>
                <div v-else class="text-sm font-mono font-bold" :class="getScoreColor(project.scoreEstimate)">
                   {{ project.scoreEstimate || '-' }}
                </div>
             </div>

             <!-- Actions -->
             <div class="col-span-2 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button class="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-xs font-medium" title="进入诊断">
                   诊断 <ChevronRight :size="14" />
                </button>
             </div>
          </div>
       </div>

       <!-- Pagination -->
       <div class="px-6 py-4 border-t border-white/10 flex justify-between items-center bg-white/5 shrink-0">
          <div class="text-xs text-slate-500">
             显示 1 到 {{ projects.length }} 条，共 {{ projects.length }} 条
          </div>
          <div class="flex gap-2">
             <button class="w-8 h-8 flex items-center justify-center rounded border border-white/10 text-slate-500 hover:bg-white/5 hover:text-white disabled:opacity-50"><ChevronsLeft :size="14" /></button>
             <button class="w-8 h-8 flex items-center justify-center rounded border border-white/10 text-slate-500 hover:bg-white/5 hover:text-white disabled:opacity-50"><ChevronLeft :size="14" /></button>
             <button class="w-8 h-8 flex items-center justify-center rounded bg-tech-primary text-white text-xs font-bold shadow-lg shadow-sky-500/20">1</button>
             <button class="w-8 h-8 flex items-center justify-center rounded border border-white/10 text-slate-500 hover:bg-white/5 hover:text-white">2</button>
             <button class="w-8 h-8 flex items-center justify-center rounded border border-white/10 text-slate-500 hover:bg-white/5 hover:text-white"><ChevronRight :size="14" /></button>
             <button class="w-8 h-8 flex items-center justify-center rounded border border-white/10 text-slate-500 hover:bg-white/5 hover:text-white"><ChevronsRight :size="14" /></button>
          </div>
       </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { MOCK_PROJECTS, ProjectStatus } from '../constants.js';
import { 
  Layers, Search, Filter, Plus, ArrowUpDown, MoreHorizontal, DownloadCloud,
  ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ChevronRight as ChevronRightIcon, Coins
} from '../components/Icons.js';

const emit = defineEmits(['navigate']);

const projects = computed(() => MOCK_PROJECTS);

const getStatusStyle = (status) => {
   switch(status) {
      case ProjectStatus.RISK_HIGH: return 'bg-red-500/10 text-red-400 border-red-500/20';
      case ProjectStatus.ANALYZING: return 'bg-tech-primary/10 text-tech-primary border-tech-primary/20';
      case ProjectStatus.COMPLETED: return 'bg-green-500/10 text-green-400 border-green-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
   }
};

const getStatusLabel = (status) => {
   switch(status) {
      case ProjectStatus.RISK_HIGH: return '高危预警';
      case ProjectStatus.ANALYZING: return 'AI 诊断中';
      case ProjectStatus.COMPLETED: return '健康';
      default: return '待上传';
   }
};

const getScoreColor = (score) => {
   if (!score) return 'text-slate-500';
   if (score < 60) return 'text-red-500';
   if (score < 80) return 'text-orange-400';
   return 'text-green-400';
};
</script>
