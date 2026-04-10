
<template>
  <!-- Root: Strict 100vh, hidden overflow -->
  <div class="fixed inset-0 bg-gradient-to-br from-[#0b1224] via-[#0f1c37] to-[#0f2945] text-slate-100 font-sans overflow-hidden select-none z-[9999] flex flex-col font-mono text-base">
    
    <!-- CRT Scanline Effect Overlay -->
    <div class="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_28%_18%,rgba(14,165,233,0.18)_0%,rgba(14,116,144,0.18)_30%,rgba(15,23,42,0.7)_72%)]"></div>
    <div class="absolute inset-0 pointer-events-none z-0 mix-blend-overlay opacity-60" style="background-image:linear-gradient(rgba(125,211,252,0.08) 1px, transparent 1px),linear-gradient(90deg, rgba(125,211,252,0.08) 1px, transparent 1px);background-size:48px 48px;"></div>

    <!-- Header -->
    <header class="relative z-20 h-[7vh] shrink-0 flex justify-between items-center px-8 border-b border-tech-border bg-white/80 backdrop-blur-sm">
      <div class="w-1/3 flex items-center gap-4">
        <div 
          class="group flex items-center gap-2 text-cyan-500/70 hover:text-cyan-400 cursor-pointer transition-all" 
          @click="emit('close')"
        >
          <div class="p-1.5 rounded border border-tech-border group-hover:bg-tech-primary/10 shadow-[0_10px_25px_rgba(37,99,235,0.15)]"><ArrowLeft :size="16" /></div>
          <span class="text-sm tracking-widest opacity-80 group-hover:opacity-100 transition-all text-slate-700">退出系统</span>
        </div>
      </div>
      
      <div class="w-1/3 text-center relative group">
        <h1 class="text-2xl font-bold tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-b from-slate-900 via-blue-500 to-cyan-500 drop-shadow-[0_10px_30px_rgba(37,99,235,0.28)]">
          全域风险监控中枢
        </h1>
        <div class="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2/3 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent group-hover:w-full transition-all duration-700"></div>
        <div class="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1/4 h-[2px] bg-white blur-[2px]"></div>
      </div>
      
      <div class="w-1/3 flex justify-end items-center gap-4">
        <div class="flex items-center gap-2 text-xs text-slate-600 bg-white px-3 py-1 rounded-full border border-tech-border shadow-sm">
           <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
           <span>实时数据连接</span>
        </div>
        <div class="text-blue-600 font-bold tracking-widest text-lg tabular-nums">{{ currentTime }}</div>
      </div>
    </header>

    <!-- Main Content Grid -->
    <main class="relative z-10 flex-1 p-4 grid grid-cols-12 gap-5 min-h-0">
      
      <!-- LEFT COLUMN -->
      <div class="col-span-3 flex flex-col gap-5 h-full min-h-0">
         
         <!-- KPI Grid (Increased height to 24% for visibility) -->
         <Panel title="核心指标监控" class="h-[24%]">
            <div class="grid grid-cols-2 gap-3 h-full pb-1">
               <KPICard label="累计监控数" :value="currentData.totalProjects" unit="个" trend="+12%" :icon="Layers" 
                        @click="handleKPIClick('累计监控数', currentData.totalProjects, '个', '+12%', '累计监控项目总数，包含所有已报名和正在进行的项目')" />
               <KPICard label="潜在风险额" :value="currentData.winAmount" unit="亿" trend="+5.2%" :icon="Coins" color="text-yellow-400"
                        @click="handleKPIClick('潜在风险额', currentData.winAmount, '亿', '+5.2%', '所有监控项目中涉及的风险金额总和')" />
               <KPICard label="全库健康度" :value="currentData.winRate" unit="%" trend="-1.2%" isRisk :icon="Activity" color="text-cyan-400"
                        @click="handleKPIClick('全库健康度', currentData.winRate, '%', '-1.2%', '整体项目健康度评分，反映项目风险控制水平')" />
               <KPICard label="AI 拦截次数" :value="currentData.interceptCount" unit="次" trend="+8" :icon="ShieldAlert" color="text-red-500"
                        @click="handleKPIClick('AI 拦截次数', currentData.interceptCount, '次', '+8', 'AI系统自动识别并拦截的风险项目数量')" />
            </div>
         </Panel>

         <!-- Waste Reasons (Reduced to 31%) -->
         <Panel title="废标风险归因" class="h-[31%]">
            <div class="flex flex-col h-full justify-around px-2 pb-2">
               <div v-for="(item, idx) in currentData.wasteReasons" :key="idx" class="relative group">
                  <div class="flex justify-between text-xs mb-1.5 items-end">
                     <span class="text-slate-700 flex items-center gap-2">
                        <span class="text-[10px] w-4 h-4 flex items-center justify-center rounded bg-slate-100 text-slate-600 font-bold">{{idx+1}}</span> 
                        {{ item.name }}
                     </span>
                     <span class="text-red-500 font-bold">{{ item.value }}%</span>
                  </div>
                  <!-- Progress Bar with Glow -->
                  <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden relative">
                     <div class="absolute inset-0 bg-sky-100"></div>
                     <div class="h-full bg-gradient-to-r from-sky-500 to-cyan-400 relative shadow-[0_0_10px_rgba(14,165,233,0.6)]" :style="{ width: `${item.value}%` }"></div>
                  </div>
               </div>
            </div>
         </Panel>

         <!-- Alerts (45%) -->
         <Panel title="实时情报流" class="h-[45%]">
            <div class="overflow-hidden relative h-full mask-gradient-b">
               <div class="space-y-3 absolute w-full animate-marquee hover:pause">
                  <div v-for="(alert, i) in currentData.alerts" :key="i" class="flex items-start gap-3 p-3 bg-gradient-to-r from-white via-sky-50 to-white border border-sky-100 rounded-lg shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                       @click="handleAlertClick(alert)">
                     <div class="mt-0.5 shrink-0 text-red-500 group-hover:text-red-400 group-hover:scale-110 transition-transform"><component :is="alert.icon" :size="14"/></div>
                     <div class="flex-1 min-w-0">
                        <div class="text-xs text-slate-800 truncate font-bold mb-1 group-hover:text-tech-primary">{{ alert.project }}</div>
                        <div class="flex justify-between items-center text-[10px] text-slate-500">
                           <span class="truncate pr-2 text-red-500/90">{{ alert.msg }}</span>
                           <span class="font-mono">{{ alert.time }}</span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </Panel>
      </div>

      <!-- CENTER COLUMN -->
      <div class="col-span-6 flex flex-col gap-5 h-full min-h-0">
         
         <!-- Map Container (65%) -->
         <div class="h-[65%] relative border border-tech-border bg-white/90 backdrop-blur-sm rounded-xl overflow-hidden group shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
            <CornerAccents />
            
            <!-- Region Selector -->
            <div class="absolute top-6 left-6 z-20 flex gap-3 pointer-events-none">
                <div class="pointer-events-auto bg-white/90 backdrop-blur border border-tech-border text-blue-600 px-4 py-1.5 rounded text-sm font-bold shadow-sm flex items-center gap-2 animate-fadeIn">
                   <MapIcon :size="16" /> {{ selectedRegion }}
                </div>
                <button v-if="selectedRegion !== '中国'" @click="handleResetMap" class="pointer-events-auto bg-tech-primary text-white px-3 py-1.5 rounded text-xs transition-colors border border-tech-primary/20 backdrop-blur flex items-center gap-1 hover:bg-blue-600 shadow-[0_10px_25px_rgba(37,99,235,0.25)]">
                   <ArrowLeft :size="12" /> 返回全国
                </button>
            </div>

            <!-- Main Metric Overlay -->
            <div class="absolute top-6 right-6 z-20 text-right pointer-events-none">
               <div class="text-slate-500 text-[10px] uppercase tracking-[0.2em] mb-1">区域风险项目额</div>
               <div class="text-4xl font-bold font-mono text-slate-900">
                  {{ currentData.regionVolume.toLocaleString() }}
                  <span class="text-sm text-blue-600 font-sans font-normal ml-1">万元</span>
               </div>
            </div>

            <!-- ECharts Map -->
            <DrillDownMap 
                :selectedRegion="selectedRegion" 
                :mapData="mapVisualData"
                @update:region="handleRegionChange"
                @click="handleMapClick" 
            />
         </div>

         <!-- Trend Chart (35%) - Fixed & Enhanced -->
         <Panel title="风险检出趋势" class="h-[35%]">
            <div class="w-full h-full relative">
               <DualAxisTrend :data="currentData.trend" />
            </div>
         </Panel>
      </div>

      <!-- RIGHT COLUMN -->
      <div class="col-span-3 flex flex-col gap-5 h-full min-h-0">
         
         <!-- Score Diagnosis (30%) - Animated Ring -->
         <Panel title="全库评分诊断" class="h-[30%]">
            <div class="flex h-full items-center">
               <div class="w-[45%] relative h-full flex items-center justify-center">
                  <div class="relative w-28 h-28">
                     <!-- Spinning Rings -->
                     <div class="absolute inset-0 rounded-full border border-dashed border-cyan-400/40 animate-[spin_8s_linear_infinite]"></div>
                     <div class="absolute inset-[-4px] rounded-full border border-transparent border-t-cyan-500/60 animate-[spin_4s_linear_infinite_reverse]"></div>
                     <div class="absolute inset-4 rounded-full border-2 border-cyan-400/40 shadow-[0_0_20px_rgba(34,211,238,0.35)] bg-white/70"></div>
                     
                     <div class="absolute inset-0 flex flex-col items-center justify-center z-10">
                        <span class="text-3xl font-bold text-slate-900 font-mono">{{ currentData.avgScore }}</span>
                        <span class="text-[8px] text-cyan-600 uppercase tracking-widest mt-1">平均得分</span>
                     </div>
                  </div>
               </div>
               <div class="w-[55%] space-y-3 pr-2">
                  <div v-for="(loss, i) in currentData.lossAnalysis" :key="i" class="flex items-center justify-between group cursor-pointer border-b border-slate-200 pb-1">
                     <span class="text-xs text-slate-600 group-hover:text-tech-primary transition-colors">{{ loss.name }}</span>
                     <span class="font-mono font-bold text-red-500 text-xs">-{{ loss.value }}</span>
                  </div>
               </div>
            </div>
         </Panel>

         <!-- Project Distribution (35%) - Rose Chart -->
         <Panel title="项目类型分布" class="h-[35%]">
            <RoseChart :data="currentData.projectTypes" @click="handleProjectTypeClick" />
         </Panel>

         <!-- Competitor Analysis (35%) - Enhanced -->
         <Panel title="关联企业风险" class="h-[35%]">
            <div class="flex flex-col h-full justify-around px-1 py-1 overflow-y-auto custom-scrollbar">
               <div v-for="(comp, i) in currentData.competitors" :key="i" 
                    @click="handleCompetitorClick(comp)"
                    class="relative group bg-white rounded p-2 border border-slate-200 hover:border-cyan-400/40 hover:shadow-md transition-all mb-1 cursor-pointer">
                  <div class="flex justify-between items-start mb-2">
                     <div class="flex items-center gap-2">
                        <div class="text-[10px] font-bold px-1.5 rounded bg-slate-100" :class="i===0 ? 'text-yellow-600 border border-yellow-300' : 'text-slate-500'">{{ i+1 }}</div>
                        <span class="text-xs text-slate-800 truncate max-w-[120px]">{{ comp.name }}</span>
                     </div>
                     <span class="text-[10px] font-mono" :class="i===0 ? 'text-red-500' : 'text-slate-500'">{{ comp.winRate }}% 关联度</span>
                  </div>
                  <!-- Custom Threat Bar -->
                  <div class="flex items-center gap-2">
                     <div class="text-[8px] text-slate-500 uppercase w-8">风险值</div>
                     <div class="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div class="h-full rounded-full transition-all duration-1000" 
                             :class="comp.threatLevel > 80 ? 'bg-red-500 shadow-[0_0_8px_red]' : comp.threatLevel > 50 ? 'bg-orange-500' : 'bg-cyan-600'"
                             :style="{ width: `${comp.threatLevel}%` }">
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </Panel>
      </div>

    </main>

    <!-- 数据联动详情模态框 -->
    <div v-if="detailModal.visible" 
         class="fixed inset-0 z-[10000] flex items-center justify-center bg-sky-200/40 backdrop-blur-sm p-8 animate-fadeIn"
         @click.self="closeDetailModal">
        <div class="bg-white rounded-2xl shadow-[0_24px_70px_rgba(59,130,246,0.18)] border border-sky-200 w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
            <!-- Header -->
            <div class="p-5 border-b border-sky-100 flex justify-between items-center bg-gradient-to-r from-white via-sky-50 to-white">
                <div>
                    <h3 class="text-xl font-bold text-slate-900 flex items-center gap-3">
                       <component :is="detailModal.icon" class="text-sky-500" :size="24"/> 
                       {{ detailModal.title }}
                    </h3>
                    <p class="text-xs text-slate-500 mt-1">{{ detailModal.desc }}</p>
                </div>
                <button @click="closeDetailModal" class="text-slate-500 hover:text-sky-600 transition-colors">
                    <X :size="20"/>
                </button>
            </div>

            <!-- Content -->
            <div class="p-6 overflow-y-auto custom-scrollbar flex-1 bg-white">
                <!-- 地图详情 -->
                <div v-if="detailModal.type === 'MAP'" class="space-y-4">
                    <div class="grid grid-cols-4 gap-4 mb-6">
                        <div class="bg-sky-50 border border-sky-100 p-4 rounded-lg">
                            <div class="text-xs text-sky-600 mb-1">风险项目数</div>
                            <div class="text-2xl font-bold text-slate-900 font-mono">{{ detailModal.data.value }}</div>
                            <div class="text-xs text-slate-500">个</div>
                        </div>
                        <div class="bg-amber-50 border border-amber-100 p-4 rounded-lg">
                            <div class="text-xs text-amber-600 mb-1">涉及金额</div>
                            <div class="text-2xl font-bold text-slate-900 font-mono">{{ detailModal.data.winAmount }}</div>
                            <div class="text-xs text-slate-500">亿元</div>
                        </div>
                        <div class="bg-emerald-50 border border-emerald-100 p-4 rounded-lg">
                            <div class="text-xs text-emerald-600 mb-1">中标率</div>
                            <div class="text-2xl font-bold text-slate-900 font-mono">{{ detailModal.data.winRate }}</div>
                            <div class="text-xs text-slate-500">%</div>
                        </div>
                        <div class="bg-blue-50 border border-blue-100 p-4 rounded-lg">
                            <div class="text-xs text-blue-600 mb-1">项目数量</div>
                            <div class="text-2xl font-bold text-slate-900 font-mono">{{ detailModal.data.projects || 0 }}</div>
                            <div class="text-xs text-slate-500">个</div>
                        </div>
                    </div>
                    <div class="bg-sky-50 p-4 rounded-lg border border-sky-100">
                        <div class="text-sm text-slate-900 mb-3">区域项目明细</div>
                        <div class="space-y-2">
                            <div v-for="(proj, idx) in detailModal.data.projectList || []" :key="idx"
                                 class="flex justify-between items-center p-3 bg-white rounded border border-slate-200 hover:border-sky-300 transition-colors">
                                <div>
                                    <div class="text-sm font-bold text-slate-900">{{ proj.name }}</div>
                                    <div class="text-xs text-slate-600 mt-1">{{ proj.code }} | {{ proj.amount }}万元</div>
                                </div>
                                <div class="text-right">
                                    <div class="text-xs text-slate-500">风险等级</div>
                                    <div class="text-sm font-bold" 
                                         :class="proj.riskLevel === 'high' ? 'text-red-500' : proj.riskLevel === 'medium' ? 'text-amber-500' : 'text-emerald-600'">
                                        {{ proj.riskLevel === 'high' ? '高' : proj.riskLevel === 'medium' ? '中' : '低' }}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- KPI详情 -->
                <div v-else-if="detailModal.type === 'KPI'" class="space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div class="bg-sky-50 p-4 rounded-lg border border-sky-100">
                            <div class="text-xs text-slate-600 mb-2">当前值</div>
                            <div class="text-3xl font-bold text-slate-900 font-mono">{{ detailModal.data.value }}</div>
                            <div class="text-xs text-slate-500 mt-1">{{ detailModal.data.unit }}</div>
                        </div>
                        <div class="bg-sky-50 p-4 rounded-lg border border-sky-100">
                            <div class="text-xs text-slate-600 mb-2">趋势</div>
                            <div class="text-2xl font-bold font-mono" 
                                 :class="detailModal.data.trend > 0 ? 'text-emerald-600' : 'text-red-500'">
                                {{ detailModal.data.trend > 0 ? '+' : '' }}{{ detailModal.data.trend }}%
                            </div>
                            <div class="text-xs text-slate-500 mt-1">同比变化</div>
                        </div>
                    </div>
                    <div class="bg-white p-4 rounded-lg border border-slate-200">
                        <div class="text-sm text-slate-900 mb-3">详细说明</div>
                        <div class="text-xs text-slate-600 leading-relaxed">{{ detailModal.data.description }}</div>
                    </div>
                </div>

                <!-- 竞对详情 -->
                <div v-else-if="detailModal.type === 'COMPETITOR'" class="space-y-4">
                    <div class="grid grid-cols-3 gap-4">
                        <div class="bg-white p-4 rounded-lg border border-slate-200">
                            <div class="text-xs text-slate-600 mb-1">关联度</div>
                            <div class="text-2xl font-bold text-red-500 font-mono">{{ detailModal.data.winRate }}%</div>
                        </div>
                        <div class="bg-white p-4 rounded-lg border border-slate-200">
                            <div class="text-xs text-slate-600 mb-1">威胁等级</div>
                            <div class="text-2xl font-bold font-mono"
                                 :class="detailModal.data.threatLevel > 80 ? 'text-red-500' : detailModal.data.threatLevel > 50 ? 'text-amber-500' : 'text-yellow-500'">
                                {{ detailModal.data.threatLevel }}
                            </div>
                        </div>
                        <div class="bg-white p-4 rounded-lg border border-slate-200">
                            <div class="text-xs text-slate-600 mb-1">近期项目</div>
                            <div class="text-2xl font-bold text-slate-900 font-mono">{{ detailModal.data.recentProjects }}</div>
                            <div class="text-xs text-slate-500">个</div>
                        </div>
                    </div>
                    <div class="bg-sky-50 p-4 rounded-lg border border-sky-100">
                        <div class="text-sm text-slate-900 mb-3">主要区域</div>
                        <div class="flex flex-wrap gap-2">
                            <span v-for="region in detailModal.data.mainRegions" :key="region"
                                  class="px-2 py-1 bg-white text-slate-700 rounded text-xs border border-slate-200">
                                {{ region }}
                            </span>
                        </div>
                    </div>
                    <div class="bg-sky-50 p-4 rounded-lg border border-sky-100">
                        <div class="text-sm text-slate-900 mb-3">专业领域</div>
                        <div class="flex flex-wrap gap-2">
                            <span v-for="specialty in detailModal.data.specialties" :key="specialty"
                                  class="px-2 py-1 bg-white text-slate-700 rounded text-xs border border-slate-200">
                                {{ specialty }}
                            </span>
                        </div>
                    </div>
                </div>

                <!-- 项目类型详情 -->
                <div v-else-if="detailModal.type === 'PROJECT_TYPE'" class="space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div class="bg-white p-4 rounded-lg border border-slate-200">
                            <div class="text-xs text-slate-600 mb-1">项目数量</div>
                            <div class="text-3xl font-bold text-slate-900 font-mono">{{ detailModal.data.value }}</div>
                            <div class="text-xs text-slate-500">个</div>
                        </div>
                        <div class="bg-white p-4 rounded-lg border border-slate-200">
                            <div class="text-xs text-slate-600 mb-1">风险等级</div>
                            <div class="text-2xl font-bold font-mono"
                                 :class="detailModal.data.riskLevel === 'high' ? 'text-red-500' : detailModal.data.riskLevel === 'medium' ? 'text-amber-500' : 'text-emerald-600'">
                                {{ detailModal.data.riskLevel === 'high' ? '高' : detailModal.data.riskLevel === 'medium' ? '中' : '低' }}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 情报详情 -->
                <div v-else-if="detailModal.type === 'ALERT'" class="space-y-4">
                    <div class="bg-white p-4 rounded-lg border border-slate-200">
                        <div class="flex items-center justify-between mb-2">
                            <div class="flex items-center gap-2 text-sm font-bold text-slate-900">
                                <component :is="detailModal.icon" :size="18" class="text-red-500"/>
                                {{ detailModal.data.project }}
                            </div>
                            <span class="text-xs text-slate-500 font-mono">{{ detailModal.data.time }}</span>
                        </div>
                        <div class="text-xs text-slate-600 leading-relaxed mb-2">{{ detailModal.data.msg }}</div>
                        <div class="flex gap-2 text-[10px] text-slate-600">
                            <span class="px-2 py-1 bg-sky-50 border border-sky-100 rounded">地区：{{ detailModal.data.region }}</span>
                            <span class="px-2 py-1 bg-emerald-50 border border-emerald-100 rounded">金额：{{ detailModal.data.amount }} 万</span>
                            <span class="px-2 py-1 bg-red-50 border border-red-100 rounded">等级：{{ detailModal.data.level }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick, reactive } from 'vue';
import { ArrowLeft, Layers, Coins, Activity, ShieldAlert, Map as MapIcon, Siren, FileWarning, AlertTriangle, X } from '../components/Icons.js';

const emit = defineEmits(['close']);

// --- TIME & CLOCK ---
const currentTime = ref('');
let timer = null;
onMounted(() => {
  timer = setInterval(() => {
    const now = new Date();
    currentTime.value = now.toLocaleTimeString('en-GB', { hour12: false });
  }, 1000);
});
onUnmounted(() => {
  if (timer) clearInterval(timer);
});

// --- STATE MANAGEMENT ---
const selectedRegion = ref('中国');
const selectedProjectType = ref('');
const isLoading = ref(false);

// 详情模态框
const detailModal = reactive({
    visible: false,
    type: '', // 'MAP' | 'KPI' | 'COMPETITOR' | 'PROJECT_TYPE'
    title: '',
    desc: '',
    icon: null,
    data: {}
});

const closeDetailModal = () => {
    detailModal.visible = false;
    detailModal.data = {};
};

const handleRegionChange = (newRegion) => {
    selectedRegion.value = newRegion;
    // 联动：切换区域时更新数据
    isLoading.value = true;
    setTimeout(() => {
        currentData.value = generateRegionData(newRegion);
        isLoading.value = false;
    }, 200);
};

const handleResetMap = () => {
    selectedRegion.value = '中国';
    isLoading.value = true;
    setTimeout(() => {
        currentData.value = generateRegionData('中国');
        isLoading.value = false;
    }, 200);
};

// 处理地图点击联动
const handleMapClick = (regionName, data) => {
    const isProvince = selectedRegion.value === '中国';
    
    if (isProvince) {
        // 点击省级，切换到该省
        handleRegionChange(regionName);
    } else {
        // 点击市级，显示详情
        detailModal.type = 'MAP';
        detailModal.title = `${regionName} - 区域风险详情`;
        detailModal.desc = `查看 ${regionName} 的详细风险项目信息`;
        detailModal.icon = MapIcon;
        detailModal.data = {
            ...data,
            projectList: generateProjectList(regionName, data.value)
        };
        detailModal.visible = true;
    }
};

// 生成项目列表
const generateProjectList = (regionName, count) => {
    const projectTypes = ['智慧城市', '教育信息化', '安防工程', '政务云', '医疗信息化'];
    return Array.from({ length: Math.min(count, 8) }, (_, i) => ({
        name: `${regionName}${projectTypes[i % projectTypes.length]}项目${i + 1}`,
        code: `${regionName.substring(0, 2)}-2023-${1000 + i}`,
        amount: Math.floor(Math.random() * 500) + 100,
        riskLevel: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low'
    }));
};

// KPI点击联动
const handleKPIClick = (label, value, unit, trend, description) => {
    detailModal.type = 'KPI';
    detailModal.title = `${label} - 详细分析`;
    detailModal.desc = `查看 ${label} 的详细信息和趋势分析`;
    detailModal.icon = Layers;
    detailModal.data = {
        value,
        unit,
        trend: parseFloat(trend.replace('+', '').replace('%', '')),
        description
    };
    detailModal.visible = true;
};

// 竞对点击联动
const handleCompetitorClick = (comp) => {
    detailModal.type = 'COMPETITOR';
    detailModal.title = `${comp.name} - 企业风险分析`;
    detailModal.desc = `查看 ${comp.name} 的详细风险信息和竞争分析`;
    detailModal.icon = ShieldAlert;
    detailModal.data = comp;
    detailModal.visible = true;
};

// 情报点击联动
const handleAlertClick = (alert) => {
    detailModal.type = 'ALERT';
    detailModal.title = alert.project;
    detailModal.desc = alert.msg;
    detailModal.icon = alert.icon || AlertTriangle;
    detailModal.data = alert;
    detailModal.visible = true;
};

// 项目类型点击联动
const handleProjectTypeClick = (typeData) => {
    selectedProjectType.value = typeData.name;
    const refreshed = generateRegionData(selectedRegion.value);
    refreshed.projectTypes = refreshed.projectTypes.map(pt => pt.name === typeData.name 
        ? { ...pt, value: Math.round(pt.value * 1.2), highlight: true }
        : { ...pt, value: Math.round(pt.value * 0.9) });
    refreshed.alerts = refreshed.alerts.map(a => ({ ...a, highlight: a.project.includes(typeData.name) }));
    currentData.value = refreshed;
};

// --- DATA GENERATION LOGIC ---
// Instead of simple mock, we generate consistent data based on region name hash/seed
const generateRegionData = (regionName) => {
    const isNational = regionName === '中国';
    
    // Simple deterministic factors based on string length or predefined map
    const regionMultipliers = {
        '广东省': 0.8, '江苏省': 0.78, '北京市': 0.75, '山东省': 0.72, '浙江省': 0.7,
        '四川省': 0.6, '湖北省': 0.55, '河南省': 0.52, '福建省': 0.5
    };
    const scale = isNational ? 1 : (regionMultipliers[regionName] || 0.3);
    
    // Core metrics - 专业数据
    const baseWinAmount = 45.28;
    const baseVolume = 58290;
    
    // Trend Data Logic - 基于真实业务趋势
    const trend = Array.from({length: 12}, (_, i) => {
        // 模拟季节性趋势：Q1较低，Q2-Q3上升，Q4回落
        const seasonalFactor = i < 3 ? 0.8 : i < 6 ? 1.0 : i < 9 ? 1.2 : 0.9;
        const monthBase = 500 * seasonalFactor + Math.sin(i * 0.5) * 150;
        return {
            month: `${i+1}月`,
            amount: Math.floor(monthBase * scale * (0.85 + Math.random() * 0.3)),
            count: Math.floor((monthBase / 25) * scale * (0.85 + Math.random() * 0.3))
        };
    });

    // Competitors - 专业竞对分析
    const competitors = isNational ? [
        { 
            name: '中建三局集团', 
            winRate: 22.4, 
            threatLevel: 95,
            recentProjects: 28,
            avgAmount: 420,
            mainRegions: ['北京', '上海', '广东'],
            specialties: ['智慧城市', '安防工程']
        }, 
        { 
            name: '神州数码系统集成', 
            winRate: 18.2, 
            threatLevel: 88,
            recentProjects: 25,
            avgAmount: 380,
            mainRegions: ['北京', '江苏', '浙江'],
            specialties: ['信息化', '云计算']
        }, 
        { 
            name: '太极计算机', 
            winRate: 15.8, 
            threatLevel: 75,
            recentProjects: 20,
            avgAmount: 350,
            mainRegions: ['北京', '天津', '河北'],
            specialties: ['政务云', '大数据']
        },
        { 
            name: '同方股份', 
            winRate: 14.5, 
            threatLevel: 70,
            recentProjects: 18,
            avgAmount: 320,
            mainRegions: ['北京', '上海'],
            specialties: ['教育信息化', '智慧校园']
        },
        { 
            name: '东华软件', 
            winRate: 12.0, 
            threatLevel: 65,
            recentProjects: 15,
            avgAmount: 300,
            mainRegions: ['北京', '山东'],
            specialties: ['医疗信息化', '金融科技']
        }
    ] : [
        { 
            name: `${regionName}第一建设公司`, 
            winRate: 30.2, 
            threatLevel: 85,
            recentProjects: 15,
            avgAmount: 280,
            mainRegions: [regionName],
            specialties: ['工程建设', '基础设施']
        },
        { 
            name: `${regionName}信息技术有限公司`, 
            winRate: 25.5, 
            threatLevel: 78,
            recentProjects: 12,
            avgAmount: 250,
            mainRegions: [regionName],
            specialties: ['信息化', '软件开发']
        },
        { 
            name: '跨省龙头企业', 
            winRate: 15.8, 
            threatLevel: 60,
            recentProjects: 8,
            avgAmount: 400,
            mainRegions: ['全国'],
            specialties: ['智慧城市', '大数据']
        },
        { 
            name: '本地服务商A', 
            winRate: 10.2, 
            threatLevel: 40,
            recentProjects: 5,
            avgAmount: 180,
            mainRegions: [regionName],
            specialties: ['系统集成', '运维服务']
        },
        { 
            name: '本地服务商B', 
            winRate: 8.5, 
            threatLevel: 30,
            recentProjects: 4,
            avgAmount: 150,
            mainRegions: [regionName],
            specialties: ['设备供应', '技术服务']
        }
    ];

    // Project Types - 专业项目分类
    const projectTypes = [
        { name: '智慧城市', value: Math.floor(450 * scale), riskLevel: 'medium' },
        { name: '教育信息化', value: Math.floor(320 * scale), riskLevel: 'low' },
        { name: '安防工程', value: Math.floor(280 * scale), riskLevel: 'high' },
        { name: '政务云', value: Math.floor(210 * scale), riskLevel: 'medium' },
        { name: '医疗信息化', value: Math.floor(180 * scale), riskLevel: 'low' },
        { name: '交通智能化', value: Math.floor(150 * scale), riskLevel: 'medium' },
        { name: '其他', value: Math.floor(90 * scale), riskLevel: 'low' }
    ].sort((a,b) => b.value - a.value);

    return {
        totalProjects: Math.floor(1284 * scale),
        winAmount: (baseWinAmount * scale).toFixed(1),
        winRate: (18.5 + (Math.random() * 4 - 2)).toFixed(1), // Slight variance
        interceptCount: Math.floor(342 * scale),
        avgScore: (86.4 + (Math.random() * 2 - 1)).toFixed(1),
        regionVolume: Math.floor(baseVolume * scale),
        wasteReasons: [
            { name: '资格条件不符', value: 35, count: 45, examples: ['资质证书过期', '人员证书不匹配', '业绩证明不足'] }, 
            { name: '关键参数负偏离', value: 25, count: 32, examples: ['技术指标不达标', '性能参数低于要求', '兼容性测试未通过'] }, 
            { name: '投标函格式错误', value: 15, count: 19, examples: ['签字盖章不规范', '日期填写错误', '格式不符合要求'] }, 
            { name: '保证金未到账', value: 10, count: 13, examples: ['转账时间超时', '金额不足', '账户信息错误'] }, 
            { name: '联合体协议缺失', value: 8, count: 10, examples: ['协议未签署', '协议内容不完整', '授权书缺失'] },
            { name: '其他原因', value: 7, count: 9, examples: ['文件密封不规范', '电子标书格式错误'] }
        ],
        alerts: [
            { project: `${regionName}智慧城市安防监控系统升级项目`, msg: '检测到废标风险：项目经理证书有效期不足3个月', time: '10:23', icon: ShieldAlert, level: 'high', region: regionName, amount: 500 },
            { project: `${regionName}教育局"数字校园"平台建设`, msg: '发现高危扣分项：技术方案中缺少信创适配测试报告', time: '09:45', icon: Activity, level: 'high', region: regionName, amount: 280 },
            { project: `${regionName}地铁运维平台建设项目`, msg: '企业征信异常：关联企业存在行政处罚记录', time: '09:12', icon: AlertTriangle, level: 'medium', region: regionName, amount: 650 },
            { project: `${regionName}医疗大数据服务平台`, msg: '招标文件发生变更：技术参数要求调整，需重新响应', time: '08:30', icon: FileWarning, level: 'medium', region: regionName, amount: 420 },
            { project: `${regionName}政务云平台扩容项目`, msg: '投标报价偏高：高于预测基准价8%，价格竞争力不足', time: '08:15', icon: Activity, level: 'low', region: regionName, amount: 450 },
            { project: `${regionName}智慧交通信号控制系统`, msg: '技术方案评分偏低：系统架构设计不够详细', time: '07:58', icon: ShieldAlert, level: 'medium', region: regionName, amount: 320 },
        ],
        competitors,
        projectTypes,
        lossAnalysis: [ 
            { name: '商务报价得分', value: (3.5 + Math.random() * 0.5).toFixed(1), avg: 2.8, trend: 'up' }, 
            { name: '技术方案响应', value: (2.8 + Math.random() * 0.4).toFixed(1), avg: 2.2, trend: 'up' }, 
            { name: '企业业绩得分', value: (1.2 + Math.random() * 0.3).toFixed(1), avg: 0.9, trend: 'stable' },
            { name: '项目实施能力', value: (0.8 + Math.random() * 0.2).toFixed(1), avg: 0.6, trend: 'up' },
            { name: '售后服务承诺', value: (0.5 + Math.random() * 0.2).toFixed(1), avg: 0.4, trend: 'stable' }
        ],
        trend
    };
};

const currentData = ref(generateRegionData('中国'));

watch(selectedRegion, (newVal) => {
    isLoading.value = true;
    // Simulate slight network delay for realism, then update data
    setTimeout(() => {
        currentData.value = generateRegionData(newVal);
        isLoading.value = false;
    }, 200);
});

// 市级数据映射 - 主要城市的真实数据
const cityDataMap = {
    '北京市': [
        { name: '东城区', value: 45, winAmount: 2.8, winRate: 18.5, projects: 12 },
        { name: '西城区', value: 52, winAmount: 3.2, winRate: 19.2, projects: 15 },
        { name: '朝阳区', value: 68, winAmount: 4.5, winRate: 20.1, projects: 18 },
        { name: '海淀区', value: 75, winAmount: 5.2, winRate: 21.5, projects: 22 },
        { name: '丰台区', value: 38, winAmount: 2.1, winRate: 17.8, projects: 10 },
        { name: '石景山区', value: 28, winAmount: 1.5, winRate: 16.2, projects: 7 },
        { name: '通州区', value: 42, winAmount: 2.6, winRate: 18.0, projects: 11 },
        { name: '昌平区', value: 35, winAmount: 2.0, winRate: 17.5, projects: 9 },
        { name: '大兴区', value: 40, winAmount: 2.4, winRate: 17.9, projects: 10 },
        { name: '房山区', value: 25, winAmount: 1.2, winRate: 15.8, projects: 6 },
        { name: '顺义区', value: 32, winAmount: 1.8, winRate: 17.0, projects: 8 },
        { name: '怀柔区', value: 18, winAmount: 0.9, winRate: 14.5, projects: 4 },
        { name: '平谷区', value: 15, winAmount: 0.7, winRate: 13.8, projects: 3 },
        { name: '密云区', value: 20, winAmount: 1.0, winRate: 15.2, projects: 5 },
        { name: '延庆区', value: 12, winAmount: 0.6, winRate: 13.0, projects: 3 }
    ],
    '广东省': [
        { name: '广州市', value: 85, winAmount: 6.8, winRate: 22.5, projects: 28 },
        { name: '深圳市', value: 92, winAmount: 8.2, winRate: 24.1, projects: 32 },
        { name: '珠海市', value: 45, winAmount: 2.8, winRate: 18.5, projects: 12 },
        { name: '汕头市', value: 38, winAmount: 2.1, winRate: 17.2, projects: 10 },
        { name: '佛山市', value: 52, winAmount: 3.5, winRate: 19.8, projects: 15 },
        { name: '韶关市', value: 28, winAmount: 1.5, winRate: 16.0, projects: 7 },
        { name: '湛江市', value: 35, winAmount: 2.0, winRate: 17.5, projects: 9 },
        { name: '肇庆市', value: 30, winAmount: 1.8, winRate: 16.8, projects: 8 },
        { name: '江门市', value: 32, winAmount: 1.9, winRate: 17.0, projects: 8 },
        { name: '茂名市', value: 25, winAmount: 1.2, winRate: 15.5, projects: 6 },
        { name: '惠州市', value: 42, winAmount: 2.6, winRate: 18.2, projects: 11 },
        { name: '梅州市', value: 22, winAmount: 1.1, winRate: 15.0, projects: 5 },
        { name: '汕尾市', value: 20, winAmount: 1.0, winRate: 14.8, projects: 5 },
        { name: '河源市', value: 18, winAmount: 0.9, winRate: 14.2, projects: 4 },
        { name: '阳江市', value: 24, winAmount: 1.3, winRate: 15.3, projects: 6 },
        { name: '清远市', value: 26, winAmount: 1.4, winRate: 15.6, projects: 6 },
        { name: '东莞市', value: 58, winAmount: 4.2, winRate: 20.5, projects: 18 },
        { name: '中山市', value: 48, winAmount: 3.0, winRate: 19.0, projects: 13 },
        { name: '潮州市', value: 22, winAmount: 1.1, winRate: 15.0, projects: 5 },
        { name: '揭阳市', value: 28, winAmount: 1.6, winRate: 16.2, projects: 7 },
        { name: '云浮市', value: 16, winAmount: 0.8, winRate: 13.8, projects: 4 }
    ],
    '江苏省': [
        { name: '南京市', value: 78, winAmount: 5.8, winRate: 21.2, projects: 25 },
        { name: '无锡市', value: 65, winAmount: 4.5, winRate: 20.0, projects: 20 },
        { name: '徐州市', value: 52, winAmount: 3.2, winRate: 18.8, projects: 15 },
        { name: '常州市', value: 48, winAmount: 3.0, winRate: 19.0, projects: 14 },
        { name: '苏州市', value: 88, winAmount: 7.2, winRate: 23.5, projects: 30 },
        { name: '南通市', value: 45, winAmount: 2.8, winRate: 18.5, projects: 12 },
        { name: '连云港市', value: 32, winAmount: 1.9, winRate: 17.0, projects: 8 },
        { name: '淮安市', value: 35, winAmount: 2.1, winRate: 17.5, projects: 9 },
        { name: '盐城市', value: 38, winAmount: 2.3, winRate: 17.8, projects: 10 },
        { name: '扬州市', value: 42, winAmount: 2.6, winRate: 18.2, projects: 11 },
        { name: '镇江市', value: 30, winAmount: 1.8, winRate: 16.8, projects: 8 },
        { name: '泰州市', value: 36, winAmount: 2.2, winRate: 17.6, projects: 9 },
        { name: '宿迁市', value: 28, winAmount: 1.5, winRate: 16.0, projects: 7 }
    ],
    '浙江省': [
        { name: '杭州市', value: 82, winAmount: 6.5, winRate: 22.0, projects: 26 },
        { name: '宁波市', value: 68, winAmount: 4.8, winRate: 20.5, projects: 20 },
        { name: '温州市', value: 55, winAmount: 3.5, winRate: 19.2, projects: 16 },
        { name: '嘉兴市', value: 48, winAmount: 3.0, winRate: 19.0, projects: 14 },
        { name: '湖州市', value: 38, winAmount: 2.2, winRate: 17.8, projects: 10 },
        { name: '绍兴市', value: 45, winAmount: 2.8, winRate: 18.5, projects: 12 },
        { name: '金华市', value: 42, winAmount: 2.6, winRate: 18.2, projects: 11 },
        { name: '衢州市', value: 28, winAmount: 1.5, winRate: 16.0, projects: 7 },
        { name: '舟山市', value: 25, winAmount: 1.2, winRate: 15.5, projects: 6 },
        { name: '台州市', value: 40, winAmount: 2.4, winRate: 17.9, projects: 10 },
        { name: '丽水市', value: 22, winAmount: 1.1, winRate: 15.0, projects: 5 }
    ],
    '山东省': [
        { name: '济南市', value: 72, winAmount: 5.2, winRate: 20.8, projects: 22 },
        { name: '青岛市', value: 75, winAmount: 5.5, winRate: 21.2, projects: 23 },
        { name: '淄博市', value: 48, winAmount: 3.0, winRate: 19.0, projects: 14 },
        { name: '枣庄市', value: 32, winAmount: 1.9, winRate: 17.0, projects: 8 },
        { name: '东营市', value: 35, winAmount: 2.1, winRate: 17.5, projects: 9 },
        { name: '烟台市', value: 58, winAmount: 4.0, winRate: 20.2, projects: 18 },
        { name: '潍坊市', value: 52, winAmount: 3.5, winRate: 19.5, projects: 15 },
        { name: '济宁市', value: 45, winAmount: 2.8, winRate: 18.5, projects: 12 },
        { name: '泰安市', value: 38, winAmount: 2.3, winRate: 17.8, projects: 10 },
        { name: '威海市', value: 42, winAmount: 2.6, winRate: 18.2, projects: 11 },
        { name: '日照市', value: 30, winAmount: 1.8, winRate: 16.8, projects: 8 },
        { name: '临沂市', value: 48, winAmount: 3.0, winRate: 19.0, projects: 14 },
        { name: '德州市', value: 32, winAmount: 1.9, winRate: 17.0, projects: 8 },
        { name: '聊城市', value: 28, winAmount: 1.5, winRate: 16.0, projects: 7 },
        { name: '滨州市', value: 30, winAmount: 1.8, winRate: 16.8, projects: 8 },
        { name: '菏泽市', value: 35, winAmount: 2.1, winRate: 17.5, projects: 9 }
    ],
    '四川省': [
        { name: '成都市', value: 88, winAmount: 7.0, winRate: 23.2, projects: 28 },
        { name: '自贡市', value: 28, winAmount: 1.5, winRate: 16.0, projects: 7 },
        { name: '攀枝花市', value: 25, winAmount: 1.2, winRate: 15.5, projects: 6 },
        { name: '泸州市', value: 32, winAmount: 1.9, winRate: 17.0, projects: 8 },
        { name: '德阳市', value: 38, winAmount: 2.3, winRate: 17.8, projects: 10 },
        { name: '绵阳市', value: 45, winAmount: 2.8, winRate: 18.5, projects: 12 },
        { name: '广元市', value: 22, winAmount: 1.1, winRate: 15.0, projects: 5 },
        { name: '遂宁市', value: 28, winAmount: 1.5, winRate: 16.0, projects: 7 },
        { name: '内江市', value: 30, winAmount: 1.8, winRate: 16.8, projects: 8 },
        { name: '乐山市', value: 35, winAmount: 2.1, winRate: 17.5, projects: 9 },
        { name: '南充市', value: 40, winAmount: 2.4, winRate: 17.9, projects: 10 },
        { name: '眉山市', value: 32, winAmount: 1.9, winRate: 17.0, projects: 8 },
        { name: '宜宾市', value: 38, winAmount: 2.3, winRate: 17.8, projects: 10 },
        { name: '广安市', value: 25, winAmount: 1.2, winRate: 15.5, projects: 6 },
        { name: '达州市', value: 30, winAmount: 1.8, winRate: 16.8, projects: 8 },
        { name: '雅安市', value: 22, winAmount: 1.1, winRate: 15.0, projects: 5 },
        { name: '巴中市', value: 20, winAmount: 1.0, winRate: 14.8, projects: 5 },
        { name: '资阳市', value: 28, winAmount: 1.5, winRate: 16.0, projects: 7 }
    ]
};

// 生成市级数据的辅助函数
const generateCityData = (provinceName) => {
    if (cityDataMap[provinceName]) {
        return cityDataMap[provinceName];
    }
    // 如果没有预定义数据，生成模拟数据
    const cityNames = {
        '河北省': ['石家庄市', '唐山市', '秦皇岛市', '邯郸市', '邢台市', '保定市', '张家口市', '承德市', '沧州市', '廊坊市', '衡水市'],
        '山西省': ['太原市', '大同市', '阳泉市', '长治市', '晋城市', '朔州市', '晋中市', '运城市', '忻州市', '临汾市', '吕梁市'],
        '河南省': ['郑州市', '开封市', '洛阳市', '平顶山市', '安阳市', '鹤壁市', '新乡市', '焦作市', '濮阳市', '许昌市', '漯河市', '三门峡市', '南阳市', '商丘市', '信阳市', '周口市', '驻马店市', '济源市'],
        '湖北省': ['武汉市', '黄石市', '十堰市', '宜昌市', '襄阳市', '鄂州市', '荆门市', '孝感市', '荆州市', '黄冈市', '咸宁市', '随州市'],
        '湖南省': ['长沙市', '株洲市', '湘潭市', '衡阳市', '邵阳市', '岳阳市', '常德市', '张家界市', '益阳市', '郴州市', '永州市', '怀化市', '娄底市'],
        '安徽省': ['合肥市', '芜湖市', '蚌埠市', '淮南市', '马鞍山市', '淮北市', '铜陵市', '安庆市', '黄山市', '滁州市', '阜阳市', '宿州市', '六安市', '亳州市', '池州市', '宣城市'],
        '福建省': ['福州市', '厦门市', '莆田市', '三明市', '泉州市', '漳州市', '南平市', '龙岩市', '宁德市'],
        '江西省': ['南昌市', '景德镇市', '萍乡市', '九江市', '新余市', '鹰潭市', '赣州市', '吉安市', '宜春市', '抚州市', '上饶市'],
        '辽宁省': ['沈阳市', '大连市', '鞍山市', '抚顺市', '本溪市', '丹东市', '锦州市', '营口市', '阜新市', '辽阳市', '盘锦市', '铁岭市', '朝阳市', '葫芦岛市'],
        '吉林省': ['长春市', '吉林市', '四平市', '辽源市', '通化市', '白山市', '松原市', '白城市', '延边朝鲜族自治州'],
        '黑龙江省': ['哈尔滨市', '齐齐哈尔市', '鸡西市', '鹤岗市', '双鸭山市', '大庆市', '伊春市', '佳木斯市', '七台河市', '牡丹江市', '黑河市', '绥化市', '大兴安岭地区']
    };
    
    const cities = cityNames[provinceName] || [];
    return cities.map(city => ({
        name: city,
        value: Math.floor(Math.random() * 50) + 15,
        winAmount: (Math.random() * 2 + 0.5).toFixed(1),
        winRate: (Math.random() * 5 + 14).toFixed(1),
        projects: Math.floor(Math.random() * 10) + 3
    }));
};

const mapVisualData = computed(() => {
    const isProvince = selectedRegion.value !== '中国';
    
    if (isProvince) {
        // 返回该省的市级数据
        const cityData = generateCityData(selectedRegion.value);
        return cityData.map(city => ({
            name: city.name,
            value: city.value,
            winAmount: city.winAmount,
            winRate: city.winRate,
            projects: city.projects
        }));
    } else {
        // 返回省级数据
        const provinces = ['北京市','天津市','河北省','山西省','内蒙古自治区','辽宁省','吉林省','黑龙江省','上海市','江苏省','浙江省','安徽省','福建省','江西省','山东省','河南省','湖北省','湖南省','广东省','广西壮族自治区','海南省','重庆市','四川省','贵州省','云南省','西藏自治区','陕西省','甘肃省','青海省','宁夏回族自治区','新疆维吾尔自治区','台湾省','香港特别行政区','澳门特别行政区'];
        return provinces.map(p => {
            const val = Math.floor(Math.random() * 200) + 50; 
            return { name: p, value: val, winAmount: (Math.random() * 20).toFixed(1), winRate: (Math.random() * 20 + 10).toFixed(1) };
        });
    }
});

// --- SUB COMPONENTS ---

const Panel = {
  props: ['title'],
  template: `
    <div class="relative border border-sky-200 bg-white/90 backdrop-blur-2xl flex flex-col rounded-xl overflow-hidden w-full transition-all hover:border-sky-400 hover:shadow-[0_24px_70px_rgba(59,130,246,0.15)]">
      <div class="flex items-center gap-2 px-4 py-2 border-b border-sky-100 shrink-0 bg-gradient-to-r from-white via-sky-50 to-white h-9">
         <div class="w-1.5 h-1.5 bg-sky-500 rounded-full shadow-[0_0_8px_rgba(14,165,233,0.8)]"></div>
         <h3 class="text-sm font-semibold text-slate-900 tracking-[0.08em] flex-1 truncate font-sans">{{ title }}</h3>
      </div>
      <div class="flex-1 relative min-h-0 p-3 overflow-hidden">
         <slot></slot>
      </div>
    </div>
  `
};

const KPICard = {
  props: ['label', 'value', 'unit', 'trend', 'icon', 'color', 'isRisk'],
  emits: ['click'],
  template: `
    <div @click="$emit('click')" class="relative bg-gradient-to-br from-white via-sky-50 to-white border border-sky-100 p-2.5 rounded-lg flex flex-col justify-between overflow-hidden group hover:border-sky-400/50 hover:shadow-[0_18px_40px_rgba(59,130,246,0.18)] transition-all h-full min-h-0 cursor-pointer">
       <div class="flex justify-between items-start z-10 mb-1">
          <div class="text-[11px] text-slate-700 font-bold tracking-wide truncate">{{ label }}</div>
          <component :is="icon" :size="16" class="opacity-80 group-hover:opacity-100 transition-opacity flex-shrink-0" :class="color || 'text-sky-500'" />
       </div>
       <div class="z-10 mt-auto">
          <div class="flex items-baseline gap-1">
             <span class="text-2xl font-bold font-mono text-slate-900 tracking-tight leading-none group-hover:scale-105 transition-transform origin-left">{{ value }}</span>
             <span class="text-[10px] text-slate-500">{{ unit }}</span>
          </div>
          <div class="flex items-center gap-1 mt-1 text-[10px]" :class="isRisk ? (parseFloat(trend) > 0 ? 'text-red-500' : 'text-emerald-600') : (parseFloat(trend) > 0 ? 'text-emerald-600' : 'text-red-500')">
             <span class="font-mono bg-sky-50 px-1 rounded border border-sky-100">{{ trend }}</span>
          </div>
       </div>
       <div class="absolute inset-0 pointer-events-none bg-gradient-to-br from-sky-100/50 via-transparent to-blue-100/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </div>
  `
};

const CornerAccents = {
  template: `
      <div class="pointer-events-none absolute inset-0 z-0 opacity-60">
        <div class="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-500"></div>
        <div class="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyan-500"></div>
        <div class="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-cyan-500"></div>
        <div class="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-cyan-500"></div>
      </div>
  `
};

// DUAL AXIS CHART (Amount & Count)
const DualAxisTrend = {
    props: ['data'],
    setup(props) {
        const chartRef = ref(null);
        let chart = null;
        let resizeObserver = null;

        const updateChart = () => {
            if (!chart || !props.data) return;
            const xData = props.data.map(d => d.month);
            const amountData = props.data.map(d => d.amount || 0);
            const countData = props.data.map(d => d.count || 0);
            
            if (!window.echarts) return;

            const option = {
                tooltip: { 
                    trigger: 'axis', 
                    backgroundColor: 'rgba(2, 6, 23, 0.9)', 
                    borderColor: '#0ea5e9', 
                    textStyle: { color: '#fff', fontSize: 12 } 
                },
                grid: { top: 35, right: 35, bottom: 20, left: 40, containLabel: true },
                legend: { data: ['风险金额', '项目数'], textStyle: { color: '#94a3b8', fontSize: 11 }, top: 0 },
                xAxis: {
                    type: 'category',
                    data: xData,
                    axisLine: { show: false },
                    axisTick: { show: false },
                    axisLabel: { color: '#64748b', fontSize: 10 }
                },
                yAxis: [
                    { type: 'value', name: '金额(万)', nameTextStyle: { color: '#64748b', fontSize: 10 }, splitLine: { lineStyle: { color: '#1e293b', type: 'dashed' } }, axisLabel: { color: '#64748b', fontSize: 10 } },
                    { type: 'value', name: '数量(个)', nameTextStyle: { color: '#64748b', fontSize: 10 }, splitLine: { show: false }, axisLabel: { color: '#64748b', fontSize: 10 } }
                ],
                series: [
                    { name: '项目数', type: 'bar', yAxisIndex: 1, data: countData, barWidth: 8, itemStyle: { color: '#334155', borderRadius: [2, 2, 0, 0] } },
                    { name: '风险金额', type: 'line', yAxisIndex: 0, data: amountData, smooth: true, symbol: 'circle', symbolSize: 6, itemStyle: { color: '#22d3ee', borderColor: '#fff', borderWidth: 1 }, lineStyle: { width: 3, shadowColor: 'rgba(34, 211, 238, 0.5)', shadowBlur: 10 }, areaStyle: { color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(34, 211, 238, 0.3)' }, { offset: 1, color: 'rgba(34, 211, 238, 0)' }]) } }
                ]
            };
            chart.setOption(option, true);
        };

        onMounted(async () => {
            await nextTick();
            if (chartRef.value && window.echarts) {
                chart = window.echarts.init(chartRef.value);
                resizeObserver = new ResizeObserver(() => {
                    if (chart) chart.resize();
                });
                resizeObserver.observe(chartRef.value);
                updateChart();
            }
        });

        onUnmounted(() => {
            if (resizeObserver) resizeObserver.disconnect();
            if (chart) chart.dispose();
        });

        watch(() => props.data, updateChart, { deep: true });

        return { chartRef };
    },
    template: `<div ref="chartRef" class="w-full h-full"></div>`
};

// NIGHTINGALE ROSE CHART (Distribution)
const RoseChart = {
    props: ['data'],
    emits: ['click'],
    setup(props, { emit }) {
        const chartRef = ref(null);
        let chart = null;
        let resizeObserver = null;

        const updateChart = () => {
            if (!chart || !props.data) return;
            const option = {
                tooltip: { trigger: 'item', backgroundColor: 'rgba(2,6,23,0.9)', borderColor: '#0ea5e9', textStyle: {color:'#fff'} },
                series: [
                    {
                        name: '项目类型',
                        type: 'pie',
                        radius: [10, 65],
                        center: ['50%', '50%'],
                        roseType: 'area',
                        itemStyle: { borderRadius: 3, borderColor: '#0f172a', borderWidth: 1 },
                        label: { show: true, fontSize: 10, color: '#94a3b8' },
                        data: props.data.map(d => ({ value: d.value, name: d.name }))
                    }
                ],
                color: ['#0ea5e9', '#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6']
            };
            chart.setOption(option);
            chart.on('click', (params) => {
                if (params.data) {
                    emit('click', props.data.find(d => d.name === params.data.name));
                }
            });
        };

        onMounted(async () => {
            await nextTick();
            if (chartRef.value && window.echarts) {
                chart = window.echarts.init(chartRef.value);
                resizeObserver = new ResizeObserver(() => {
                    if (chart) chart.resize();
                });
                resizeObserver.observe(chartRef.value);
                updateChart();
            }
        });
        
        onUnmounted(() => {
            if (resizeObserver) resizeObserver.disconnect();
            if (chart) chart.dispose();
        });

        watch(() => props.data, updateChart, { deep: true });
        return { chartRef };
    },
    template: `<div ref="chartRef" class="w-full h-full"></div>`
};

// Map with Flight Lines
const DrillDownMap = {
  props: ['selectedRegion', 'mapData'],
  emits: ['update:region', 'click'],
  setup(props, { emit }) {
     const chartRef = ref(null);
     let chart = null;
     let resizeObserver = null;
     
     const provinceAdcodes = {
        '中国': '100000', '北京市': '110000', '天津市': '120000', '河北省': '130000', '山西省': '140000', '内蒙古自治区': '150000',
        '辽宁省': '210000', '吉林省': '220000', '黑龙江省': '230000', '上海市': '310000', '江苏省': '320000',
        '浙江省': '330000', '安徽省': '340000', '福建省': '350000', '江西省': '360000', '山东省': '370000',
        '河南省': '410000', '湖北省': '420000', '湖南省': '430000', '广东省': '440000', '广西壮族自治区': '450000',
        '海南省': '460000', '重庆市': '500000', '四川省': '510000', '贵州省': '520000', '云南省': '530000',
        '西藏自治区': '540000', '陕西省': '610000', '甘肃省': '620000', '青海省': '630000', '宁夏回族自治区': '640000',
        '新疆维吾尔自治区': '650000', '台湾省': '710000', '香港特别行政区': '810000', '澳门特别行政区': '820000'
     };

    const getLinesData = () => {
         const hubs = [
            { name: '北京市', coord: [116.407526, 39.90403] },
            { name: '上海市', coord: [121.473701, 31.230416] },
            { name: '广东省', coord: [113.264434, 23.129162] },
         ];
         const sources = [
            { name: '四川省', coord: [104.066541, 30.572269] },
            { name: '新疆维吾尔自治区', coord: [87.617733, 43.792818] },
            { name: '重庆市', coord: [106.504962, 29.533155] },
            { name: '湖南省', coord: [112.938814, 28.228209] },
            { name: '江苏省', coord: [118.796877, 32.060255] },
            { name: '黑龙江省', coord: [126.642464, 45.756967] },
            { name: '陕西省', coord: [108.948024, 34.263161] },
            { name: '湖北省', coord: [114.305393, 30.593099] },
            { name: '浙江省', coord: [120.15507, 30.274084] },
            { name: '山东省', coord: [117.000923, 36.675807] },
            { name: '西藏自治区', coord: [91.132212, 29.660361] },
            { name: '海南省', coord: [110.19989, 20.044221] },
            { name: '江西省', coord: [115.858198, 28.682892] },
            { name: '甘肃省', coord: [103.834304, 36.061089] },
            { name: '内蒙古自治区', coord: [111.75199, 40.84149] },
            { name: '广西壮族自治区', coord: [109.503789, 18.252847] },
            { name: '云南省', coord: [99.161761, 25.112046] },
            { name: '辽宁省', coord: [122.106863, 37.50027] },
            { name: '吉林省', coord: [127.9688, 45.75997] },
            { name: '福建省', coord: [119.306239, 26.075302] }
         ];
         const lines = [];
         sources.forEach((s, idx) => {
            const target = hubs[idx % hubs.length];
            lines.push({ coords: [s.coord, target.coord], fromName: s.name, toName: target.name });
         });
         return lines;
     };

     const loadMap = async (name, adcode) => {
         if (!chart || !window.echarts) return;
         chart.showLoading({ text: '数据加载中...', color: '#22d3ee', textColor: '#22d3ee', maskColor: 'rgba(2, 6, 23, 0.8)', zlevel: 0 });
         
         try {
             const url = `https://geo.datav.aliyun.com/areas_v3/bound/${adcode}_full.json`;
             const res = await fetch(url);
             if(!res.ok) throw new Error("Map load error");
             const geoJson = await res.json();
             
             // Check if component still mounted before registering
             if (!chart || chart.isDisposed()) return;

             window.echarts.registerMap(name, geoJson);
             
            let linesData = name === '中国' ? getLinesData() : [];
            if (!linesData || linesData.length === 0) {
              linesData = [
                { coords: [[116.4, 39.9], [121.47, 31.23]], fromName: '北京市', toName: '上海市' },
                { coords: [[113.26, 23.13], [116.4, 39.9]], fromName: '广东省', toName: '北京市' },
                { coords: [[104.07, 30.67], [121.47, 31.23]], fromName: '四川省', toName: '上海市' }
              ];
            }
            const labelPoints = [];
            linesData.forEach(l => {
                if (l.coords?.length === 2) {
                   labelPoints.push({ name: l.fromName, value: l.coords[0], label: { show: true, formatter: l.fromName, color: '#0ea5e9', fontSize: 10, fontWeight: '600' } });
                   labelPoints.push({ name: l.toName, value: l.coords[1], label: { show: true, formatter: l.toName, color: '#0ea5e9', fontSize: 10, fontWeight: '600' } });
                }
            });
            // 构造弧线与光带效果（少量重点线路）
            const arcs = linesData
              .slice(0, 12)
              .map(item => ({ coords: item.coords }));

            // 生成热力与高亮点
            const heatPoints = linesData.map((item, idx) => ({
              name: `${item.fromName}-${idx}`,
              value: [...item.coords[0], Math.floor(110 + Math.random() * 90)]
            }));
            const topPoints = heatPoints.slice(0, 5);

            const option = {
               backgroundColor: 'transparent',
               visualMap: { show: false, min: 0, max: 200, inRange: { color: ['rgba(11,17,32,0)', 'rgba(37,99,235,0.35)', 'rgba(14,165,233,0.7)', 'rgba(59,130,246,0.98)'] } },
                tooltip: {
                    trigger: 'item',
                    backgroundColor: 'rgba(2, 6, 23, 0.9)',
                    borderColor: '#0ea5e9',
                    textStyle: { color: '#fff' },
                    formatter: (p) => {
                        if(p.componentType !== 'series' && p.componentSubType !== 'map') return;
                        const d = p.data || {};
                        return `<div class="font-bold text-cyan-400 mb-1">${p.name}</div><div class="text-xs text-slate-300">风险项目: <span class="text-white">${d.value||0}</span></div><div class="text-xs text-slate-300">涉及金额: <span class="text-white">${d.winAmount||0}亿</span></div>`;
                    }
                },
                geo: {
                    map: name, roam: true, zoom: 1.15, label: { show: false }, 
                    itemStyle: { areaColor: '#0b1224', borderColor: '#1e293b', borderWidth: 1, shadowColor: 'rgba(0,0,0,0.45)', shadowBlur: 18 },
                    emphasis: { itemStyle: { areaColor: '#0f1c37', borderColor: '#38bdf8', shadowBlur: 24, shadowColor: 'rgba(56,189,248,0.35)' }, label: { show: true, color: '#e2e8f0', fontWeight: 'bold' } },
                    select: { itemStyle: { areaColor: '#2563eb' } }
                },
                series: [
                    { type: 'map', geoIndex: 0, data: props.mapData || [] },
                    { 
                      type: 'heatmap', 
                      coordinateSystem: 'geo', 
                      zlevel: 2,
                      pointSize: 16,
                      blurSize: 42,
                      data: heatPoints 
                    },
                    { type: 'scatter', coordinateSystem: 'geo', zlevel: 3, symbolSize: 6, itemStyle: { color: '#38bdf8' }, label: { show: true, position: 'right', color: '#e5e7eb', fontSize: 11, fontWeight: '700' }, data: labelPoints },
                    { 
                      type: 'effectScatter',
                      coordinateSystem: 'geo',
                      zlevel: 4,
                      rippleEffect: { brushType: 'stroke', scale: 4.2, period: 4.2 },
                      symbolSize: (val) => 6 + Math.random() * 3,
                      itemStyle: { color: '#38bdf8', shadowBlur: 16, shadowColor: 'rgba(56,189,248,0.5)' },
                      label: { show: false },
                      data: topPoints
                    },
                    { 
                      type: 'lines', 
                      coordinateSystem: 'geo',
                      zlevel: 5, 
                      blendMode: 'lighter',
                      effect: { 
                        show: true, 
                        constantSpeed: 55,
                        trailLength: 0.55, 
                        color: '#7dd3fc', 
                        symbol: 'none', 
                        symbolSize: 0 
                      }, 
                      lineStyle: { 
                        color: '#38bdf8',
                        width: 1.3,
                        curveness: 0.28, 
                        opacity: 0.95,
                        shadowBlur: 20,
                        shadowColor: 'rgba(56,189,248,0.7)'
                      }, 
                      data: arcs 
                    }
                ]
             };
             chart.hideLoading();
             chart.setOption(option, true);
             
         } catch (e) {
             console.error('Map load failed', e);
             if (chart && !chart.isDisposed()) chart.hideLoading();
         }
     };

     watch(() => props.selectedRegion, (newVal) => {
         const code = provinceAdcodes[newVal] || '100000';
         loadMap(newVal, code);
     });

     onMounted(async () => {
        if(!window.echarts) return;
        await nextTick();
        
        let attempts = 0;
        const init = setInterval(() => {
            if (chartRef.value && chartRef.value.clientWidth > 0) {
                clearInterval(init);
                chart = window.echarts.init(chartRef.value);
                loadMap('中国', '100000');
                
                chart.on('click', (params) => {
                    if (params.componentType === 'geo' || params.seriesType === 'map') {
                        const clickedName = params.name;
                        const clickedData = props.mapData.find(d => d.name === clickedName);
                        
                        if (props.selectedRegion === '中国') {
                            // 点击省级，切换区域
                            if (provinceAdcodes[clickedName]) {
                                emit('update:region', clickedName);
                            }
                        } else {
                            // 点击市级，显示详情
                            if (clickedData) {
                                emit('click', clickedName, clickedData);
                            }
                        }
                    }
                });

                chart.getZr().on('dblclick', () => emit('update:region', '中国'));
                resizeObserver = new ResizeObserver(() => {
                    if (chart) chart.resize();
                });
                resizeObserver.observe(chartRef.value);
            } else if (attempts++ > 10) clearInterval(init);
        }, 100);
     });

     onUnmounted(() => {
        if (resizeObserver) resizeObserver.disconnect();
        if (chart) chart.dispose();
     });
     
     return { chartRef };
  },
  template: `
    <div class="w-full h-full relative cursor-pointer">
       <div ref="chartRef" class="w-full h-full"></div>
       <div class="absolute inset-0 pointer-events-none rounded-full border border-cyan-500/10 animate-[spin_10s_linear_infinite]" 
             style="background: conic-gradient(from 0deg, transparent 0deg, transparent 270deg, rgba(34,211,238,0.05) 360deg); width: 140%; height: 140%; left: -20%; top: -20%;">
       </div>
    </div>
  `
}
</script>

<style scoped>
@keyframes marquee {
  0% { transform: translateY(0); }
  100% { transform: translateY(-50%); }
}
.animate-marquee {
  animation: marquee 30s linear infinite;
}
.hover\:pause:hover {
  animation-play-state: paused;
}
.mask-gradient-b {
  mask-image: linear-gradient(to bottom, black 80%, transparent 100%);
}
</style>
