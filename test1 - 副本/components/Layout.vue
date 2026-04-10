

<template>
  <div class="flex h-screen w-full overflow-hidden bg-tech-bg font-sans bg-grid-pattern text-tech-text">
    <!-- Sidebar -->
    <aside 
      class="border-r border-tech-border/80 flex flex-col shrink-0 z-20 transition-all duration-300 relative bg-white/85 backdrop-blur-xl shadow-[0_10px_40px_rgba(15,23,42,0.08)]"
      :class="isCollapsed ? 'w-20' : 'w-72'"
    >
      <!-- Background Effects -->
      <div class="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-tech-primary/10 to-transparent pointer-events-none"></div>

      <!-- Logo / Project Header -->
      <div class="flex flex-col h-28 relative shrink-0">
         <div v-if="mode === 'GLOBAL'" class="flex-1 flex items-center gap-4 px-6" :class="{ 'justify-center px-0': isCollapsed }">
            <div class="relative group cursor-pointer">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-tech-primary to-blue-500 flex items-center justify-center shrink-0 shadow-[0_10px_25px_rgba(37,99,235,0.18)] group-hover:shadow-[0_14px_30px_rgba(37,99,235,0.26)] transition-all duration-500">
                   <BrainCircuit :size="20" class="text-white" />
                </div>
                <div class="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full shadow-[0_0_0_2px_rgba(255,255,255,0.6)]"></div>
            </div>
            
            <div v-if="!isCollapsed" class="flex flex-col overflow-hidden">
               <span class="text-xl font-bold text-slate-900 whitespace-nowrap tracking-wide leading-none mb-1">
                  投标<span class="text-tech-primary">无忧</span>
               </span>
               <span class="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Intelligent Bidding v2.0</span>
            </div>
         </div>

         <div v-else class="flex-1 flex flex-col justify-center px-4 py-6 relative group bg-white/70 border-t border-b border-tech-border/70 rounded-b-[18px]">
            <!-- Project Header -->
            <div class="flex items-center gap-3" :class="{ 'justify-center': isCollapsed }">
               <div class="w-8 h-8 rounded-lg bg-tech-primary/10 border border-tech-primary/30 flex items-center justify-center text-tech-primary text-xs font-bold shrink-0">
                 <Activity :size="16"/>
               </div>
               <div v-if="!isCollapsed" class="overflow-hidden">
                  <div class="text-[10px] text-tech-primary font-bold tracking-wider mb-0.5">DIAGNOSIS MODE</div>
                  <div class="text-sm font-bold text-slate-900 line-clamp-1 leading-tight" :title="projectName">{{ projectName }}</div>
               </div>
            </div>
            
            <!-- Back Button Overlay -->
            <div @click="emit('backToGlobal')" class="absolute inset-0 bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer backdrop-blur-sm z-10 border-b border-tech-primary/30 rounded-b-[18px]">
               <div class="flex items-center gap-2 text-tech-primary font-bold text-xs tracking-wider">
                  <ArrowLeft :size="14"/> 返回监控台
               </div>
            </div>
         </div>
      </div>

      <!-- Nav Items -->
      <nav class="flex-1 overflow-y-auto px-4 py-2 custom-scrollbar overflow-x-hidden space-y-1">
        <div v-for="(item, idx) in currentNavItemsWithMeta" :key="idx">
           <!-- Section Header -->
           <div v-if="item.isHeader" class="px-4 mt-6 mb-3 flex items-center gap-2 transition-opacity duration-300" :class="{ 'opacity-0 h-0 overflow-hidden mt-0 mb-0': isCollapsed }">
             <div class="h-px bg-tech-border/80 flex-1"></div>
             <span class="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{{ item.label }}</span>
             <div class="h-px bg-tech-border/80 flex-1"></div>
           </div>
           
           <!-- Menu Item -->
           <div 
             v-else
             @click="handleNavClick(item)"
             :title="isCollapsed ? item.label : ''"
             class="relative group cursor-pointer"
           >
              <!-- Active Indicator Background -->
              <div 
                class="absolute inset-0 rounded-xl transition-all duration-300 opacity-0 group-hover:opacity-100 bg-tech-primary/5"
                :class="{ '!opacity-100 bg-gradient-to-r from-tech-primary/10 to-transparent': isItemActive(item) }"
              ></div>

              <!-- Active Border Line -->
              <div 
                class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-tech-primary shadow-[0_0_10px_#2563eb] transition-all duration-300 scale-y-0 origin-center"
                :class="{ 'scale-y-100': isItemActive(item) }"
              ></div>

              <div class="relative flex items-center gap-4 px-3 py-3.5 rounded-xl transition-all" :class="isCollapsed ? 'justify-center px-0' : ''">
                  <!-- Icon Box -->
                  <div 
                    class="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 shrink-0"
                    :class="[
                      isItemActive(item) 
                        ? 'bg-tech-primary text-white shadow-lg shadow-tech-primary/25' 
                        : 'bg-tech-border/40 text-slate-500 group-hover:bg-white group-hover:text-slate-800 border border-tech-border/60'
                    ]"
                  >
                    <component :is="item.icon" :size="20" />
                  </div>
                  
                  <!-- Text Content -->
                  <div v-if="!isCollapsed" class="flex-1 flex flex-col justify-center overflow-hidden">
                    <span 
                      class="text-sm font-medium transition-colors leading-tight"
                      :class="isItemActive(item) ? 'text-slate-900' : 'text-slate-600 group-hover:text-slate-800'"
                    >
                      {{ item.label }}
                    </span>
                    <span 
                      class="text-[10px] font-mono mt-0.5 tracking-wider uppercase transition-colors truncate"
                      :class="isItemActive(item) ? 'text-tech-primary/80' : 'text-slate-400 group-hover:text-slate-600'"
                    >
                      {{ item.enLabel }}
                    </span>
                  </div>

                  <!-- Badge -->
                  <div v-if="item.badge" class="absolute top-2 right-2 flex h-2 w-2">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span class="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                  </div>
                  
                  <!-- Chevron for active -->
                  <ChevronRight v-if="!isCollapsed && isItemActive(item)" :size="14" class="text-tech-primary opacity-70 mr-1" />
              </div>
           </div>
        </div>
      </nav>

      <!-- User Profile & Footer (The "Anchor") -->
      <div class="p-4 border-t border-tech-border/80 bg-white/80 shrink-0">
        <div 
          @click="emit('changeView', { view: 'USER_CENTER' })"
          class="flex items-center gap-3 p-2 rounded-xl transition-colors cursor-pointer hover:bg-tech-primary/5 group"
          :class="{ 'justify-center': isCollapsed }"
        >
           <div class="relative">
              <img :src="currentUser.avatar || 'https://picsum.photos/100/100'" class="w-10 h-10 rounded-lg border border-tech-border/70 group-hover:border-tech-primary/70 transition-colors" alt="User" />
              <div class="absolute -bottom-1 -right-1 w-3 h-3 bg-tech-primary rounded-full border-2 border-white"></div>
           </div>
           
           <div v-if="!isCollapsed" class="flex-1 overflow-hidden">
              <div class="text-xs font-bold text-slate-900 truncate">{{ currentUser.name || '未登录' }}</div>
              <div class="text-[10px] text-slate-500 truncate">{{ currentUser.role || '访客' }}</div>
           </div>
           
           <Settings v-if="!isCollapsed" :size="16" class="text-slate-500 hover:text-slate-800 transition-colors" />
        </div>
      </div>

      <!-- Toggle -->
      <button 
        @click="isCollapsed = !isCollapsed"
        class="absolute -right-3 top-24 w-6 h-6 bg-white border border-tech-border rounded-full flex items-center justify-center text-slate-500 hover:text-slate-800 hover:border-tech-primary transition-all z-30 shadow-lg"
      >
        <component :is="isCollapsed ? PanelLeftOpen : PanelLeftClose" :size="12" />
      </button>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col h-full min-w-0 overflow-hidden relative">
      <!-- Ambient Background -->
      <div class="absolute top-0 left-0 w-full h-full bg-tech-gradient opacity-90 pointer-events-none z-0"></div>
      <div class="absolute top-[-20%] left-[20%] w-[500px] h-[500px] bg-tech-primary/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div class="absolute bottom-[-20%] right-[10%] w-[600px] h-[600px] bg-tech-secondary/8 rounded-full blur-[140px] pointer-events-none"></div>

      <!-- Header -->
      <header class="h-16 border-b border-tech-border flex items-center justify-between px-8 shrink-0 relative z-10 glass-panel">
         <div class="flex items-center gap-2 text-sm text-slate-500">
           <span class="hover:text-tech-primary cursor-pointer transition-colors" @click="emit('backToGlobal')">监控台</span>
           <ChevronRight :size="14" />
           <span class="font-medium text-slate-900 tracking-wide">{{ headerTitle }}</span>
         </div>

         <div class="flex items-center gap-6">
            <div class="flex items-center gap-2 text-xs font-mono text-tech-primary bg-tech-primary/10 px-3 py-1 rounded-full border border-tech-primary/20">
               <span class="w-2 h-2 bg-tech-primary rounded-full animate-pulse"></span>
               AI ENGINE ACTIVE
            </div>
            <div class="h-4 w-px bg-white/10"></div>
            <button class="text-slate-500 hover:text-slate-800 transition-colors relative">
              <Bell :size="20" />
              <span class="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full shadow-[0_0_8px_rgba(248,113,113,0.5)]"></span>
            </button>
            <button v-if="mode === 'GLOBAL'"
              @click="emit('changeView', { view: 'CREATE_PROJECT' })"
              class="bg-tech-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 shadow-[0_10px_25px_rgba(37,99,235,0.2)] transition-all active:scale-95 border border-tech-primary/20"
            >
              <Plus :size="16" />
              新建分析
            </button>
         </div>
      </header>

      <!-- Scrollable Content -->
      <div class="flex-1 overflow-y-auto p-6 custom-scrollbar relative z-10">
        <slot></slot>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, inject } from 'vue';
import { 
  LayoutDashboard, FileSearch, Briefcase, History, CalendarClock, Scale,
  ShieldAlert, BarChart3, SearchCheck, Fingerprint, BrainCircuit,
  PanelLeftOpen, PanelLeftClose, ChevronRight, Bell, Plus, Monitor, ArrowLeft,
  Activity, Database, Radar, Wand2, Settings
} from './Icons.js';
import { getCurrentUser } from '../userManager.js';

const props = defineProps({
  currentView: { type: String, required: true },
  mode: { type: String, default: 'GLOBAL' }, // 'GLOBAL' | 'PROJECT'
  projectSubView: { type: String, default: 'OVERVIEW' },
  projectName: { type: String, default: 'Project Name' }
});

const emit = defineEmits(['changeView', 'backToGlobal']);

const isCollapsed = ref(false);
const currentUser = ref(getCurrentUser()); // Get synced user

// ... rest of the script ...

const navItemsGlobal = [
  { icon: Radar, label: '全域监控雷达', enLabel: 'Global Radar', view: 'WORKBENCH' },
  { icon: Activity, label: '投标效能分析', enLabel: 'Performance', view: 'DATA_DASHBOARD' },
  { isHeader: true, label: 'KNOWLEDGE' },
  { icon: Database, label: '废标案例库', enLabel: 'Waste Library', view: 'SIMILAR_WASTE_BIDS' },
  { icon: Scale, label: '企业征信查询', enLabel: 'Credit Scope', view: 'CREDIT_CHECK' },
  { isHeader: true, label: 'SYSTEM' },
  { icon: Monitor, label: '大屏模式', enLabel: 'Visualization', view: 'BIG_SCREEN' },
];

// Project Specific Workflow (Capability Oriented)
const navItemsProject = [
  { icon: Activity, label: '智能诊断报告', enLabel: 'Overview', subView: 'OVERVIEW' },
  
  { isHeader: true, label: '编标前' },
  { icon: FileSearch, label: '招标文件解析', enLabel: 'Parsing', subView: 'PARSING' },
  { icon: Wand2, label: '编制指引', enLabel: 'Guidance', subView: 'GUIDANCE' },
  { icon: Scale, label: '违法失信自筛', enLabel: 'Credit Check', subView: 'CREDIT' }, 
  { icon: History, label: '同类废标清单', enLabel: 'History', subView: 'SIMILAR_WASTE' },

  { isHeader: true, label: '编标后' },
  { icon: ShieldAlert, label: '废标排查仪', enLabel: 'Risk Scan', subView: 'RISK', badge: true },
  { icon: BarChart3, label: '控分计算器', enLabel: 'Scoring', subView: 'SCORE' },

  { isHeader: true, label: '投标前' },
  { icon: SearchCheck, label: '电子标前检查', enLabel: 'Final Check', subView: 'FINAL_CHECK' },
  { icon: Fingerprint, label: '围标探测器', enLabel: 'Anti-Collusion', subView: 'CHECK' },
];

// Merge English labels into items that might not have them (safety check)
const currentNavItemsWithMeta = computed(() => {
   const items = props.mode === 'PROJECT' ? navItemsProject : navItemsGlobal;
   return items.map(item => ({
      ...item,
      enLabel: item.enLabel || (item.view ? item.view.replace(/_/g, ' ') : 'Module')
   }));
});

const isItemActive = (item) => {
   if (props.mode === 'GLOBAL') {
      return props.currentView === item.view;
   } else {
      return props.projectSubView === item.subView;
   }
};

const handleNavClick = (item) => {
   if (props.mode === 'GLOBAL') {
      emit('changeView', { view: item.view });
   } else {
      emit('changeView', { subView: item.subView });
   }
};

const headerTitle = computed(() => {
  if (props.mode === 'PROJECT') {
     const current = navItemsProject.find(i => i.subView === props.projectSubView);
     return current ? current.label : '项目详情';
  }
  
  const map = {
    'WORKBENCH': '全域项目监控雷达',
    'CREATE_PROJECT': '新建AI分析任务',
    'DATA_DASHBOARD': '投标效能分析中心',
    'SIMILAR_WASTE_BIDS': '历史废标案例库',
    'CREDIT_CHECK': '企业征信查询',
    'PROJECT_LIST': '项目列表',
    'USER_CENTER': '个人中心'
  };
  return map[props.currentView] || '投标无忧';
});
</script>
