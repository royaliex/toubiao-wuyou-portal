
<template>
  <div class="space-y-6 animate-fadeIn pb-10 min-h-[800px] relative bg-slate-50 p-6">
    <!-- Top Stats Row -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div v-for="(stat, i) in stats" :key="i" 
            @click="handleStatClick(stat, i)"
            class="relative overflow-hidden group border-l-2 cursor-pointer hover:scale-[1.02] transition-transform bg-white rounded-xl shadow-sm border-slate-200 p-6" 
            :class="stat.borderColor">
        <div class="flex justify-between items-start z-10 relative">
           <div class="flex-1">
             <div class="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">{{ stat.label }}</div>
             <div class="flex items-baseline gap-2">
                <span class="text-3xl font-mono font-bold" :class="stat.color">{{ stat.value }}</span>
                <span class="text-xs text-slate-500">{{ stat.unit }}</span>
             </div>
             <div class="mt-2 text-[10px] flex items-center gap-1">
                <span class="text-slate-500">同比上年</span>
                <span :class="stat.isPositive ? 'text-green-500' : 'text-red-500'" class="font-bold flex items-center">
                   {{ stat.trend }}% <component :is="stat.isPositive ? TrendingUp : TrendingDown" :size="10" class="ml-0.5"/>
                </span>
             </div>
           </div>
           <div class="p-3 rounded-lg bg-slate-50 border border-slate-100 group-hover:bg-slate-100 transition-colors" :class="stat.color">
             <component :is="stat.icon" :size="24" />
           </div>
        </div>
        <div class="absolute bottom-2 right-2 text-[8px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
          点击查看详情
        </div>
      </div>
    </div>

    <!-- Main Analysis Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[500px]">
       
       <!-- 1. Win Rate Funnel (Left) -->
       <div class="lg:col-span-5 flex flex-col h-full bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div class="flex justify-between items-center mb-4">
             <h3 class="text-slate-900 font-bold flex items-center gap-2"><Filter :size="18" class="text-tech-primary"/> 中标转化漏斗</h3>
             <div class="flex gap-2 text-xs">
                <span class="text-slate-500">统计周期:</span>
                <span class="text-slate-900 font-mono">2023年度</span>
             </div>
          </div>
          <div class="flex-1 w-full relative group">
             <FunnelChart :data="funnelData" @click="handleFunnelClick" />
             <div class="absolute bottom-2 right-2 text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                <MousePointerClick :size="12"/> 点击图表查看明细
             </div>
          </div>
          <div class="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-100">
             <div class="text-center">
                <div class="text-[10px] text-slate-500">项目报名率</div>
                <div class="text-slate-900 font-bold font-mono">92%</div>
             </div>
             <div class="text-center border-x border-slate-100">
                <div class="text-[10px] text-slate-500">入围转化率</div>
                <div class="text-slate-900 font-bold font-mono">45%</div>
             </div>
             <div class="text-center">
                <div class="text-[10px] text-slate-500">最终中标率</div>
                <div class="text-tech-primary font-bold font-mono">18.5%</div>
             </div>
          </div>
       </div>

       <!-- 2. Loss Analysis Radar (Right Top) -->
       <div class="lg:col-span-4 flex flex-col h-full bg-white rounded-xl shadow-sm border border-slate-200 p-6">
           <div class="flex justify-between items-center mb-4">
             <h3 class="text-slate-900 font-bold flex items-center gap-2"><Radar :size="18" class="text-red-500"/> 失分归因分析</h3>
           </div>
           <div class="flex-1 w-full relative group">
               <RadarChart :data="radarData" @click="handleRadarClick" />
               <div class="absolute bottom-2 right-2 text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  <MousePointerClick :size="12"/> 点击维度穿透数据
               </div>
           </div>
           <div class="text-xs text-slate-500 text-center mt-2">
              <span class="inline-block w-2 h-2 rounded-full bg-tech-primary mr-1"></span>我方能力
              <span class="inline-block w-2 h-2 rounded-full bg-slate-300 mr-1 ml-3"></span>行业均值
           </div>
       </div>

       <!-- 3. Competitor Win Rate (Right Bottom / Side) -->
       <div class="lg:col-span-3 flex flex-col h-full overflow-y-auto custom-scrollbar bg-white rounded-xl shadow-sm border border-slate-200 p-6">
           <h3 class="text-slate-900 font-bold flex items-center gap-2 mb-4"><Users2 :size="18" class="text-orange-500"/> 核心竞对胜率 (vs 我方)</h3>
           <div class="flex-1 space-y-5">
              <div v-for="(comp, i) in competitorData" :key="i" class="space-y-1">
                 <div class="flex justify-between text-xs mb-1">
                    <span class="text-slate-700 font-bold truncate max-w-[120px]">{{ comp.name }}</span>
                    <span class="text-slate-500 font-mono">{{ comp.winRate }}%</span>
                 </div>
                 <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden flex">
                    <div class="h-full bg-orange-500" :style="{ width: `${comp.winRate}%` }"></div>
                    <div class="h-full bg-tech-primary" :style="{ width: `${myWinRate}%` }"></div>
                 </div>
                 <div class="flex justify-between text-[10px] text-slate-500">
                    <span>竞对</span>
                    <span class="text-tech-primary">我方 ({{ myWinRate }}%)</span>
                 </div>
              </div>
           </div>
       </div>
    </div>

    <!-- Bottom Trend Chart -->
    <div class="h-[300px] flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 p-6">
       <div class="flex justify-between items-center mb-4">
          <h3 class="text-slate-900 font-bold flex items-center gap-2"><TrendingUp :size="18" class="text-green-600"/> 年度中标金额趋势</h3>
          <div class="flex gap-2">
             <span class="flex items-center gap-1 text-xs text-slate-500"><span class="w-2 h-2 rounded-full bg-tech-primary"></span> 中标金额</span>
             <span class="flex items-center gap-1 text-xs text-slate-500"><span class="w-2 h-2 rounded-full bg-slate-400"></span> 目标金额</span>
          </div>
       </div>
       <div class="flex-1 w-full relative">
          <AnnualTrendChart :data="trendData" />
       </div>
    </div>


    <!-- DRILL DOWN MODAL (Generic) -->
    <div v-if="modal.visible" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-sm p-8 animate-fadeIn">
        <div class="bg-white rounded-2xl shadow-[0_24px_70px_rgba(59,130,246,0.18)] border border-slate-200 w-full max-w-4xl max-h-full flex flex-col overflow-hidden">
            <!-- Header -->
            <div class="p-5 border-b border-slate-200 flex justify-between items-center bg-gradient-to-r from-white via-slate-50 to-white">
                <div>
                    <h3 class="text-lg font-bold text-slate-900 flex items-center gap-2">
                       <component :is="modal.icon" class="text-tech-primary" :size="20"/> {{ modal.title }}
                    </h3>
                    <p class="text-xs text-slate-600 mt-1">{{ modal.desc }}</p>
                </div>
                <button @click="closeModal" class="text-slate-500 hover:text-slate-800 transition-colors"><X :size="20"/></button>
            </div>

            <!-- Content -->
            <div class="p-0 overflow-y-auto custom-scrollbar flex-1 min-h-[400px] bg-white">
                
                    <!-- RADAR DRILLDOWN -->
                <div v-if="modal.type === 'RADAR'" class="p-6">
                    <div v-if="!modal.subDetail" class="grid grid-cols-1 gap-4">
                       <div v-for="(item, idx) in modal.data" :key="idx" 
                            @click="openSubDetail(item)"
                            class="bg-white border border-slate-200 hover:border-tech-primary/50 hover:shadow-lg p-5 rounded-lg cursor-pointer transition-all group">
                          <div class="flex items-start justify-between mb-3">
                             <div class="flex items-center gap-4 flex-1">
                                <div class="w-12 h-12 rounded-full bg-gradient-to-br from-red-100 to-red-200 text-red-600 flex items-center justify-center font-bold text-base border border-red-300">
                                   {{ idx + 1 }}
                                </div>
                                <div class="flex-1">
                                   <div class="text-base font-bold text-slate-900 group-hover:text-tech-primary transition-colors mb-1">{{ item.project }}</div>
                                   <div class="flex items-center gap-4 text-xs text-slate-600">
                                      <span class="flex items-center gap-1">
                                         <span class="w-1 h-1 rounded-full bg-slate-300"></span>
                                         {{ item.date }}
                                      </span>
                                      <span class="flex items-center gap-1">
                                         <span class="w-1 h-1 rounded-full bg-slate-300"></span>
                                         {{ item.expert }}
                                      </span>
                                      <span class="flex items-center gap-1">
                                         <span class="w-1 h-1 rounded-full bg-slate-300"></span>
                                         项目金额: <span class="text-amber-600 font-mono">{{ item.amount }}万元</span>
                                      </span>
                                   </div>
                                </div>
                             </div>
                             <div class="text-right ml-4">
                                <div class="text-xs text-slate-500 mb-1">本项得分</div>
                                <div class="text-xl font-bold text-slate-900 font-mono">
                                   {{ item.score }} 
                                   <span class="text-sm text-slate-500">/ {{ item.maxScore }}</span>
                                </div>
                                <div class="text-xs text-red-600 mt-1">
                                   失分: -{{ (item.maxScore - item.score).toFixed(1) }}
                                </div>
                             </div>
                          </div>
                          <div class="flex items-center justify-between pt-3 border-t border-slate-200">
                             <div class="flex items-center gap-2">
                                <span class="text-xs text-slate-600">项目编号:</span>
                                <span class="text-xs font-mono text-tech-primary">{{ item.projectCode }}</span>
                             </div>
                             <div class="flex items-center gap-2 text-xs text-slate-500">
                                <span>扣分项: {{ item.deductions.length }} 项</span>
                                <ChevronRight :size="14" class="text-slate-400 group-hover:text-tech-primary transition-colors"/>
                             </div>
                          </div>
                       </div>
                    </div>
                    <!-- Secondary Penetration -->
                    <div v-else class="animate-fadeIn">
                       <button @click="modal.subDetail = null" class="mb-4 text-xs text-slate-500 hover:text-tech-primary flex items-center gap-2 transition-colors group">
                          <ArrowLeft :size="14" class="group-hover:-translate-x-1 transition-transform"/> 
                          <span>返回项目列表</span>
                       </button>
                       <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-xl">
                          <div class="flex justify-between items-start mb-6 border-b border-slate-200 pb-4">
                             <div class="flex-1">
                                <h4 class="font-bold text-slate-900 text-xl mb-2">{{ modal.subDetail.project }}</h4>
                                <div class="flex items-center gap-4 text-xs text-slate-600">
                                   <span>项目编号: <span class="text-tech-primary font-mono">{{ modal.subDetail.projectCode }}</span></span>
                                   <span>项目金额: <span class="text-amber-600 font-mono">{{ modal.subDetail.amount }}万元</span></span>
                                   <span>评审日期: {{ modal.subDetail.date }}</span>
                                </div>
                             </div>
                             <div class="ml-4 text-right">
                                <div class="px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg text-sm font-bold flex flex-col items-end gap-1">
                                   <span class="text-xs text-slate-500">总扣分</span>
                                   <span>-{{ (modal.subDetail.maxScore - modal.subDetail.score).toFixed(1) }} 分</span>
                                </div>
                                <div class="mt-2 px-4 py-2 bg-sky-50 text-sky-700 border border-sky-200 rounded-lg text-sm font-bold flex flex-col items-end gap-1">
                                   <span class="text-xs text-slate-500">得分率</span>
                                   <span>{{ (modal.subDetail.score / modal.subDetail.maxScore * 100).toFixed(1) }}%</span>
                                </div>
                             </div>
                          </div>
                          
                          <!-- Strengths -->
                          <div v-if="modal.subDetail.strengths && modal.subDetail.strengths.length > 0" class="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                             <div class="text-xs text-emerald-700 font-bold mb-2 flex items-center gap-2">
                                <CheckCircle2 :size="14"/> 优势分析
                             </div>
                             <div class="flex flex-wrap gap-2">
                                <span v-for="(strength, sIdx) in modal.subDetail.strengths" :key="sIdx" 
                                      class="px-2 py-1 bg-white text-emerald-700 rounded text-xs border border-emerald-200">
                                   {{ strength }}
                                </span>
                             </div>
                          </div>

                          <!-- Deductions -->
                          <div class="space-y-4 mb-6">
                             <div class="text-sm text-slate-900 font-bold mb-3 flex items-center gap-2">
                                <AlertTriangle :size="16" class="text-red-500"/> 扣分明细 (共 {{ modal.subDetail.deductions.length }} 项)
                             </div>
                             <div v-for="(reason, rIdx) in modal.subDetail.deductions" :key="rIdx" 
                                  class="bg-white border border-slate-200 hover:border-red-300 p-4 rounded-lg transition-all">
                                <div class="flex items-start justify-between mb-2">
                                   <div class="flex items-center gap-3">
                                      <div class="w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs"
                                           :class="reason.severity === 'high' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                                                   reason.severity === 'medium' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                                                   'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'">
                                         {{ rIdx + 1 }}
                                      </div>
                                      <div class="text-sm text-slate-900 font-bold">{{ reason.point }}</div>
                                   </div>
                                   <div class="px-2 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded text-xs font-mono">
                                      扣分: -{{ reason.lostScore }}
                                   </div>
                                </div>
                                <div class="text-xs text-slate-600 leading-relaxed mb-2 ml-9">{{ reason.desc }}</div>
                                <div class="ml-9 p-3 bg-slate-50 rounded border-l-2 border-orange-300">
                                   <div class="text-[10px] text-slate-500 mb-1">评审专家意见:</div>
                                   <div class="text-xs text-slate-800 font-mono italic">"{{ reason.comment }}"</div>
                                </div>
                             </div>
                          </div>

                          <!-- Suggestions -->
                          <div v-if="modal.subDetail.suggestions && modal.subDetail.suggestions.length > 0" class="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                             <div class="text-xs text-blue-400 font-bold mb-2 flex items-center gap-2">
                                <Lightbulb :size="14"/> 改进建议
                             </div>
                             <ul class="space-y-1">
                                <li v-for="(suggestion, sugIdx) in modal.subDetail.suggestions" :key="sugIdx" 
                                    class="text-xs text-slate-300 flex items-start gap-2">
                                   <span class="text-blue-400 mt-1">•</span>
                                   <span>{{ suggestion }}</span>
                                </li>
                             </ul>
                          </div>
                       </div>
                    </div>
                </div>

                <!-- STAT DRILLDOWN -->
                <div v-if="modal.type === 'STAT'" class="p-6">
                    <div v-if="modal.data.type === 'amount'" class="space-y-6">
                        <div class="grid grid-cols-4 gap-4">
                            <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                                <div class="text-xs text-slate-400 mb-1">总项目数</div>
                                <div class="text-2xl font-bold text-white font-mono">{{ modal.data.totalProjects }}</div>
                                <div class="text-xs text-slate-500">个</div>
                            </div>
                            <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                                <div class="text-xs text-slate-400 mb-1">平均金额</div>
                                <div class="text-2xl font-bold text-yellow-400 font-mono">{{ modal.data.avgAmount }}</div>
                                <div class="text-xs text-slate-500">万元</div>
                            </div>
                            <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                                <div class="text-xs text-slate-400 mb-1">最高金额</div>
                                <div class="text-2xl font-bold text-green-400 font-mono">{{ modal.data.maxAmount }}</div>
                                <div class="text-xs text-slate-500">万元</div>
                            </div>
                            <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                                <div class="text-xs text-slate-400 mb-1">最低金额</div>
                                <div class="text-2xl font-bold text-blue-400 font-mono">{{ modal.data.minAmount }}</div>
                                <div class="text-xs text-slate-500">万元</div>
                            </div>
                        </div>
                        <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                            <div class="text-sm text-slate-300 mb-3">Q4季度项目明细</div>
                            <div class="space-y-2">
                                <div v-for="(proj, idx) in modal.data.projects" :key="idx" 
                                     class="flex justify-between items-center p-2 bg-black/20 rounded">
                                    <span class="text-xs text-slate-400">{{ proj.month }}</span>
                                    <span class="text-sm font-mono text-white">{{ proj.amount }}万元</span>
                                    <span class="text-xs text-slate-500">{{ proj.projects }}个项目</span>
                                    <span class="text-xs text-slate-500">均{{ proj.avgAmount }}万</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-else-if="modal.data.type === 'rate'" class="space-y-6">
                        <div class="grid grid-cols-4 gap-4">
                            <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                                <div class="text-xs text-slate-400 mb-1">项目报名</div>
                                <div class="text-2xl font-bold text-white font-mono">{{ modal.data.participated }}</div>
                                <div class="text-xs text-slate-500">个</div>
                            </div>
                            <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                                <div class="text-xs text-slate-400 mb-1">提交投标</div>
                                <div class="text-2xl font-bold text-blue-400 font-mono">{{ modal.data.submitted }}</div>
                                <div class="text-xs text-slate-500">转化率 {{ modal.data.conversionRate.submit }}%</div>
                            </div>
                            <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                                <div class="text-xs text-slate-400 mb-1">入围评审</div>
                                <div class="text-2xl font-bold text-yellow-400 font-mono">{{ modal.data.shortlisted }}</div>
                                <div class="text-xs text-slate-500">转化率 {{ modal.data.conversionRate.shortlist }}%</div>
                            </div>
                            <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                                <div class="text-xs text-slate-400 mb-1">最终中标</div>
                                <div class="text-2xl font-bold text-green-400 font-mono">{{ modal.data.won }}</div>
                                <div class="text-xs text-slate-500">转化率 {{ modal.data.conversionRate.win }}%</div>
                            </div>
                        </div>
                    </div>
                    <div v-else-if="modal.data.type === 'score'" class="space-y-6">
                        <div class="grid grid-cols-4 gap-4">
                            <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                                <div class="text-xs text-slate-400 mb-1">平均得分</div>
                                <div class="text-2xl font-bold text-white font-mono">{{ modal.data.avgScore }}</div>
                                <div class="text-xs text-slate-500">分</div>
                            </div>
                            <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                                <div class="text-xs text-slate-400 mb-1">最高得分</div>
                                <div class="text-2xl font-bold text-green-400 font-mono">{{ modal.data.maxScore }}</div>
                                <div class="text-xs text-slate-500">分</div>
                            </div>
                            <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                                <div class="text-xs text-slate-400 mb-1">最低得分</div>
                                <div class="text-2xl font-bold text-red-400 font-mono">{{ modal.data.minScore }}</div>
                                <div class="text-xs text-slate-500">分</div>
                            </div>
                            <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                                <div class="text-xs text-slate-400 mb-1">满分</div>
                                <div class="text-2xl font-bold text-blue-400 font-mono">{{ modal.data.fullScore }}</div>
                                <div class="text-xs text-slate-500">分</div>
                            </div>
                        </div>
                        <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                            <div class="text-sm text-slate-300 mb-3">得分分布</div>
                            <div class="grid grid-cols-4 gap-4">
                                <div class="text-center">
                                    <div class="text-xs text-slate-400 mb-1">优秀(90+)</div>
                                    <div class="text-xl font-bold text-green-400">{{ modal.data.distribution.excellent }}</div>
                                </div>
                                <div class="text-center">
                                    <div class="text-xs text-slate-400 mb-1">良好(80-90)</div>
                                    <div class="text-xl font-bold text-blue-400">{{ modal.data.distribution.good }}</div>
                                </div>
                                <div class="text-center">
                                    <div class="text-xs text-slate-400 mb-1">一般(70-80)</div>
                                    <div class="text-xl font-bold text-yellow-400">{{ modal.data.distribution.average }}</div>
                                </div>
                                <div class="text-center">
                                    <div class="text-xs text-slate-400 mb-1">较差(&lt;70)</div>
                                    <div class="text-xl font-bold text-red-400">{{ modal.data.distribution.poor }}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-else-if="modal.data.type === 'rejection'" class="space-y-6">
                        <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                            <div class="text-sm text-slate-300 mb-3">废标原因分析</div>
                            <div class="space-y-3">
                                <div v-for="(reason, key) in modal.data.reasons" :key="key" 
                                     class="flex items-center justify-between p-3 bg-black/20 rounded">
                                    <span class="text-sm text-slate-300">{{ getRejectionReasonName(key) }}</span>
                                    <span class="text-lg font-bold text-red-400 font-mono">{{ reason }}个</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- FUNNEL DRILLDOWN -->
                <div v-if="modal.type === 'FUNNEL'" class="p-0">
                   <div class="overflow-x-auto">
                      <table class="w-full text-left text-sm text-slate-400">
                         <thead class="bg-black/20 text-xs uppercase font-medium text-slate-500 sticky top-0">
                            <tr>
                               <th class="px-4 py-3">项目编号</th>
                               <th class="px-4 py-3">项目名称</th>
                               <th class="px-4 py-3">项目金额</th>
                               <th class="px-4 py-3">所属地区</th>
                               <th class="px-4 py-3">行业类型</th>
                               <th class="px-4 py-3">当前状态</th>
                               <th class="px-4 py-3">停留时长</th>
                               <th class="px-4 py-3">下一步</th>
                            </tr>
                         </thead>
                         <tbody class="divide-y divide-white/5">
                            <tr v-for="(row, idx) in modal.data" :key="idx" class="hover:bg-white/5 transition-colors cursor-pointer group">
                               <td class="px-4 py-3 font-mono text-xs text-tech-primary">{{ row.code }}</td>
                               <td class="px-4 py-3 text-slate-200 font-bold max-w-xs truncate" :title="row.name">{{ row.name }}</td>
                               <td class="px-4 py-3 font-mono text-yellow-400">{{ row.amount }} 万元</td>
                               <td class="px-4 py-3 text-slate-300">{{ row.region }}</td>
                               <td class="px-4 py-3">
                                  <span class="px-2 py-0.5 rounded text-[10px] bg-purple-500/10 text-purple-400 border border-purple-500/20">{{ row.industry }}</span>
                               </td>
                               <td class="px-4 py-3">
                                  <span class="px-2 py-1 rounded-full text-[10px] font-bold" 
                                        :class="row.status === '已中标' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                                                row.status === '评审中' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 
                                                'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'">
                                     {{ row.status }}
                                  </span>
                               </td>
                               <td class="px-4 py-3 font-mono text-slate-300">{{ row.duration }}</td>
                               <td class="px-4 py-3 text-tech-primary group-hover:text-tech-primary/80 transition-colors">
                                  <span class="text-xs">{{ row.nextStep }}</span>
                               </td>
                            </tr>
                         </tbody>
                      </table>
                   </div>
                   <div v-if="modal.data.length === 0" class="p-8 text-center text-slate-500">
                      暂无数据
                   </div>
                </div>

            </div>
        </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, watch, onUnmounted, reactive } from 'vue';
import Card from '../components/Card.vue';
import { 
    Filter, Radar, Users2, TrendingUp, TrendingDown, Target, Award, PieChart, BarChart3, 
    MousePointerClick, X, ChevronRight, ArrowLeft, AlertTriangle, CheckCircle2, Lightbulb
} from '../components/Icons.js';

const myWinRate = 18.5;

// 专业统计数据 - 基于真实投标业务场景
const stats = [
  { 
    label: '年度中标总额', 
    value: '4.28', 
    unit: '亿元', 
    trend: '12.5', 
    isPositive: true, 
    icon: Award, 
    color: 'text-yellow-400', 
    borderColor: 'border-yellow-400/50',
    detail: {
      totalProjects: 128,
      avgAmount: 334.4,
      maxAmount: 850,
      minAmount: 120,
      topRegion: '北京市',
      topIndustry: '智慧城市'
    }
  },
  { 
    label: '整体中标率', 
    value: '18.5', 
    unit: '%', 
    trend: '2.1', 
    isPositive: true, 
    icon: Target, 
    color: 'text-tech-primary', 
    borderColor: 'border-tech-primary/50',
    detail: {
      participated: 692,
      submitted: 554,
      shortlisted: 249,
      won: 128,
      conversionRate: {
        submit: 80.1,
        shortlist: 44.9,
        win: 51.4
      }
    }
  },
  { 
    label: '平均技术得分', 
    value: '88.4', 
    unit: '分', 
    trend: '-0.5', 
    isPositive: false, 
    icon: BarChart3, 
    color: 'text-blue-400', 
    borderColor: 'border-blue-400/50',
    detail: {
      fullScore: 100,
      avgScore: 88.4,
      maxScore: 96.5,
      minScore: 72.3,
      scoreDistribution: {
        excellent: 45,
        good: 52,
        average: 28,
        poor: 3
      }
    }
  },
  { 
    label: '废标率', 
    value: '1.2', 
    unit: '%', 
    trend: '-0.8', 
    isPositive: true, 
    icon: PieChart, 
    color: 'text-green-400', 
    borderColor: 'border-green-400/50',
    detail: {
      totalRejected: 7,
      rejectionReasons: {
        qualification: 3,
        format: 2,
        price: 1,
        other: 1
      }
    }
  }, 
];

// 专业漏斗数据 - 包含详细转化率
const funnelData = [
   { value: 100, name: '项目报名', count: 692, conversion: 100 },
   { value: 80.1, name: '提交投标', count: 554, conversion: 80.1 },
   { value: 44.9, name: '入围评审', count: 249, conversion: 44.9 },
   { value: 18.5, name: '最终中标', count: 128, conversion: 18.5 }
];

// 专业雷达数据 - 基于真实评分维度
const radarData = [
   { 
     name: '技术方案', 
     max: 100, 
     value: 88.4, 
     avg: 82.3,
     weight: 40,
     detail: {
       subItems: ['系统架构设计', '技术选型合理性', '创新性', '可实施性'],
       strengths: ['架构设计清晰', '技术选型先进'],
       weaknesses: ['创新点不足', '部分细节缺失']
     }
   },
   { 
     name: '商务资质', 
     max: 100, 
     value: 95.2, 
     avg: 90.1,
     weight: 25,
     detail: {
       subItems: ['企业资质', '业绩证明', '人员配置', '财务状况'],
       strengths: ['资质齐全', '业绩丰富'],
       weaknesses: ['部分人员证书临近到期']
     }
   },
   { 
     name: '投标报价', 
     max: 100, 
     value: 72.5, 
     avg: 78.2,
     weight: 30,
     detail: {
       subItems: ['报价合理性', '价格竞争力', '成本分析', '利润空间'],
       strengths: ['成本控制良好'],
       weaknesses: ['报价偏高', '价格竞争力不足']
     }
   },
   { 
     name: '项目实施', 
     max: 100, 
     value: 85.8, 
     avg: 80.5,
     weight: 3,
     detail: {
       subItems: ['进度计划', '资源配置', '质量保障', '风险控制'],
       strengths: ['计划详细', '资源配置合理'],
       weaknesses: ['风险预案不够完善']
     }
   },
   { 
     name: '售后服务', 
     max: 100, 
     value: 90.3, 
     avg: 85.2,
     weight: 2,
     detail: {
       subItems: ['服务承诺', '响应时间', '培训计划', '质保期'],
       strengths: ['服务承诺完善', '响应时间快'],
       weaknesses: ['培训计划不够详细']
     }
   },
];

// 专业竞对数据 - 包含详细分析
const competitorData = [
   { 
     name: '中建三局智能技术', 
     winRate: 22.4,
     threatLevel: 95,
     recentWins: 28,
     avgAmount: 420,
     strengths: ['资质齐全', '业绩丰富', '价格优势'],
     weaknesses: ['技术方案一般']
   },
   { 
     name: '太极计算机', 
     winRate: 19.8,
     threatLevel: 88,
     recentWins: 25,
     avgAmount: 380,
     strengths: ['技术实力强', '品牌影响力大'],
     weaknesses: ['报价偏高']
   },
   { 
     name: '神州数码系统集成', 
     winRate: 15.2,
     threatLevel: 75,
     recentWins: 19,
     avgAmount: 350,
     strengths: ['服务能力强', '响应速度快'],
     weaknesses: ['资质相对较弱']
   },
   { 
     name: '同方股份', 
     winRate: 14.5,
     threatLevel: 70,
     recentWins: 18,
     avgAmount: 320,
     strengths: ['技术积累深厚'],
     weaknesses: ['市场反应慢']
   },
   { 
     name: '东华软件', 
     winRate: 12.0,
     threatLevel: 65,
     recentWins: 15,
     avgAmount: 300,
     strengths: ['行业经验丰富'],
     weaknesses: ['创新能力不足']
   }
];

// 专业趋势数据 - 包含季度分析
const trendData = [
    { month: '1月', value: 1250, target: 1000, projects: 8, avgAmount: 156.3 },
    { month: '2月', value: 820, target: 1000, projects: 5, avgAmount: 164.0 },
    { month: '3月', value: 1580, target: 1200, projects: 9, avgAmount: 175.6 },
    { month: '4月', value: 2280, target: 1500, projects: 12, avgAmount: 190.0 },
    { month: '5月', value: 1850, target: 1500, projects: 10, avgAmount: 185.0 },
    { month: '6月', value: 3250, target: 2000, projects: 16, avgAmount: 203.1 },
    { month: '7月', value: 2850, target: 2000, projects: 14, avgAmount: 203.6 },
    { month: '8月', value: 1520, target: 1800, projects: 8, avgAmount: 190.0 },
    { month: '9月', value: 4280, target: 2500, projects: 20, avgAmount: 214.0 }, 
    { month: '10月', value: 3520, target: 2500, projects: 17, avgAmount: 207.1 },
    { month: '11月', value: 2150, target: 2000, projects: 11, avgAmount: 195.5 },
    { month: '12月', value: 1880, target: 2000, projects: 9, avgAmount: 208.9 }
];

// --- MODAL LOGIC & MOCK DATA ---
const modal = reactive({
    visible: false,
    type: '', // 'RADAR' | 'FUNNEL'
    title: '',
    desc: '',
    icon: null,
    data: [],
    subDetail: null // For 2nd level drilldown
});

const closeModal = () => {
    modal.visible = false;
    modal.subDetail = null;
};

const openSubDetail = (item) => {
    modal.subDetail = item;
};

// 统计卡片点击联动
const handleStatClick = (stat, index) => {
    modal.type = 'STAT';
    modal.title = `${stat.label} - 详细分析`;
    modal.icon = stat.icon;
    
    switch(index) {
        case 0: // 年度中标总额
            modal.desc = `总项目数: ${stat.detail.totalProjects}个 | 平均金额: ${stat.detail.avgAmount}万元 | 最高: ${stat.detail.maxAmount}万元 | 最低: ${stat.detail.minAmount}万元`;
            modal.data = {
                type: 'amount',
                totalProjects: stat.detail.totalProjects,
                avgAmount: stat.detail.avgAmount,
                maxAmount: stat.detail.maxAmount,
                minAmount: stat.detail.minAmount,
                topRegion: stat.detail.topRegion,
                topIndustry: stat.detail.topIndustry,
                projects: trendData.filter((_, i) => i >= 9).map(t => ({
                    month: t.month,
                    amount: t.value,
                    projects: t.projects,
                    avgAmount: t.avgAmount
                }))
            };
            break;
        case 1: // 整体中标率
            modal.desc = `参与: ${stat.detail.participated}个 | 提交: ${stat.detail.submitted}个 | 入围: ${stat.detail.shortlisted}个 | 中标: ${stat.detail.won}个`;
            modal.data = {
                type: 'rate',
                participated: stat.detail.participated,
                submitted: stat.detail.submitted,
                shortlisted: stat.detail.shortlisted,
                won: stat.detail.won,
                conversionRate: stat.detail.conversionRate,
                funnel: funnelData
            };
            break;
        case 2: // 平均技术得分
            modal.desc = `满分: ${stat.detail.fullScore}分 | 平均: ${stat.detail.avgScore}分 | 最高: ${stat.detail.maxScore}分 | 最低: ${stat.detail.minScore}分`;
            modal.data = {
                type: 'score',
                fullScore: stat.detail.fullScore,
                avgScore: stat.detail.avgScore,
                maxScore: stat.detail.maxScore,
                minScore: stat.detail.minScore,
                distribution: stat.detail.scoreDistribution,
                radar: radarData
            };
            break;
        case 3: // 废标率
            modal.desc = `总废标: ${stat.detail.totalRejected}个 | 资格不符: ${stat.detail.rejectionReasons.qualification}个 | 格式错误: ${stat.detail.rejectionReasons.format}个`;
            modal.data = {
                type: 'rejection',
                totalRejected: stat.detail.totalRejected,
                reasons: stat.detail.rejectionReasons
            };
            break;
    }
    
    modal.visible = true;
};

const handleRadarClick = (params) => {
    const dimension = radarData.find(d => d.name === params.name) || radarData[0];
    modal.type = 'RADAR';
    modal.title = `${params.name} - 失分明细归因分析`;
    modal.desc = `分析维度：${params.name} | 权重：${dimension.weight}% | 我方得分：${dimension.value}分 | 行业均值：${dimension.avg}分 | 失分率：${((dimension.max - dimension.value) / dimension.max * 100).toFixed(1)}%`;
    modal.icon = Radar;
    
    // 专业穿透数据 - 基于真实项目案例
    const dimensionData = {
        '技术方案': [
            { 
                project: '北京市朝阳区智慧城市安防监控系统升级改造项目', 
                projectCode: 'BJ-CY-2023-8821',
                date: '2023-10-12', 
                expert: '评审组A（5人）', 
                score: 35.2, 
                maxScore: 40,
                fullScore: 100,
                amount: 500,
                deductions: [
                    { 
                        point: '系统架构设计', 
                        desc: '架构图未展示高可用冗余设计，缺乏HA详细拓扑图和故障切换机制说明', 
                        comment: '评审专家意见：缺乏HA详细拓扑，建议补充双机热备、负载均衡等关键架构设计',
                        lostScore: 2.5,
                        severity: 'high'
                    }, 
                    { 
                        point: '国产化适配', 
                        desc: '未提供达梦数据库兼容性测试报告，仅文字承诺支持，缺乏第三方检测报告', 
                        comment: '评审专家意见：缺佐证材料，建议提供CNAS认可的兼容性测试报告',
                        lostScore: 1.8,
                        severity: 'medium'
                    },
                    {
                        point: '技术创新性',
                        desc: '技术方案较为常规，缺乏创新亮点，未体现AI、大数据等前沿技术应用',
                        comment: '评审专家意见：技术选型保守，建议增加AI智能分析、边缘计算等创新点',
                        lostScore: 0.5,
                        severity: 'low'
                    }
                ],
                strengths: ['技术选型合理', '实施路径清晰'],
                suggestions: ['补充HA架构详细设计', '提供国产化适配测试报告', '增加技术创新亮点']
            },
            { 
                project: '上海市浦东新区教育局"数字校园"一体化平台建设', 
                projectCode: 'SH-PD-2023-1002',
                date: '2023-09-28', 
                expert: '评审组B（7人）', 
                score: 32.0, 
                maxScore: 40,
                fullScore: 100,
                amount: 280,
                deductions: [
                    { 
                        point: '功能演示', 
                        desc: '演示视频时长超过15分钟限制，且关键功能演示不够流畅，存在卡顿现象', 
                        comment: '评审专家意见：格式不符要求，建议重新制作精简版演示视频（10分钟内）',
                        lostScore: 3.0,
                        severity: 'high'
                    },
                    {
                        point: '系统集成方案',
                        desc: '与现有系统的集成方案描述不够详细，缺乏数据迁移和接口对接的具体方案',
                        comment: '评审专家意见：集成方案过于简单，建议补充详细的数据迁移和接口对接方案',
                        lostScore: 2.0,
                        severity: 'medium'
                    },
                    {
                        point: '用户体验设计',
                        desc: 'UI/UX设计说明不够充分，缺乏用户角色权限设计和交互流程说明',
                        comment: '评审专家意见：用户体验设计需加强，建议补充详细的用户角色和权限设计',
                        lostScore: 1.0,
                        severity: 'low'
                    }
                ],
                strengths: ['技术架构先进', '功能覆盖全面'],
                suggestions: ['重新制作演示视频', '补充系统集成详细方案', '完善用户体验设计']
            },
            { 
                project: '北京市通州区雪亮工程一期建设项目', 
                projectCode: 'BJ-TZ-2023-0651',
                date: '2023-08-15', 
                expert: '评审组C（6人）', 
                score: 36.5, 
                maxScore: 40,
                fullScore: 100,
                amount: 850,
                deductions: [
                    { 
                        point: '施工组织设计', 
                        desc: '施工进度计划甘特图与劳动力投入计划不匹配，存在资源冲突和时间节点矛盾', 
                        comment: '评审专家意见：逻辑错误，建议重新梳理施工进度和资源配置，确保逻辑一致性',
                        lostScore: 2.0,
                        severity: 'medium'
                    },
                    {
                        point: '质量保障措施',
                        desc: '质量保障体系描述不够完善，缺乏具体的质量检测标准和验收流程',
                        comment: '评审专家意见：质量保障措施需细化，建议补充ISO9001质量管理体系的具体应用',
                        lostScore: 1.5,
                        severity: 'medium'
                    }
                ],
                strengths: ['技术方案完整', '设备选型合理', '施工经验丰富'],
                suggestions: ['修正施工进度计划', '完善质量保障体系']
            }
        ],
        '商务资质': [
            {
                project: '北京市朝阳区智慧城市安防监控系统升级改造项目',
                projectCode: 'BJ-CY-2023-8821',
                date: '2023-10-12',
                expert: '评审组A',
                score: 23.8,
                maxScore: 25,
                fullScore: 100,
                amount: 500,
                deductions: [
                    {
                        point: '项目经理证书',
                        desc: '项目经理一级建造师证书有效期至2024年3月，距离项目结束时间较近，存在风险',
                        comment: '评审专家意见：证书有效期需关注，建议提前续证',
                        lostScore: 0.5,
                        severity: 'low'
                    },
                    {
                        point: '企业业绩证明',
                        desc: '提供的类似业绩合同金额略低于招标要求，部分业绩验收证明不够清晰',
                        comment: '评审专家意见：业绩证明需补充更清晰的验收证明文件',
                        lostScore: 0.7,
                        severity: 'medium'
                    }
                ],
                strengths: ['资质齐全', '业绩丰富', '财务状况良好'],
                suggestions: ['提前续证', '补充业绩验收证明']
            }
        ],
        '投标报价': [
            {
                project: '北京市朝阳区智慧城市安防监控系统升级改造项目',
                projectCode: 'BJ-CY-2023-8821',
                date: '2023-10-12',
                expert: '评审组A',
                score: 21.75,
                maxScore: 30,
                fullScore: 100,
                amount: 500,
                deductions: [
                    {
                        point: '报价合理性',
                        desc: '投标报价488万元，高于预测基准价465万元约5%，在价格评分中处于劣势',
                        comment: '评审专家意见：报价偏高，建议优化成本结构，提高价格竞争力',
                        lostScore: 4.5,
                        severity: 'high'
                    },
                    {
                        point: '成本分析',
                        desc: '成本分析表不够详细，部分设备价格缺乏市场询价依据',
                        comment: '评审专家意见：成本分析需补充市场询价依据，提高透明度',
                        lostScore: 2.25,
                        severity: 'medium'
                    },
                    {
                        point: '利润空间',
                        desc: '利润空间设置合理，但未充分体现规模效应带来的成本优势',
                        comment: '评审专家意见：建议体现规模采购的成本优势',
                        lostScore: 1.5,
                        severity: 'low'
                    }
                ],
                strengths: ['报价结构清晰', '分项报价合理'],
                suggestions: ['优化成本结构', '补充市场询价依据', '体现规模优势']
            }
        ],
        '项目实施': [
            {
                project: '北京市朝阳区智慧城市安防监控系统升级改造项目',
                projectCode: 'BJ-CY-2023-8821',
                date: '2023-10-12',
                expert: '评审组A',
                score: 2.57,
                maxScore: 3,
                fullScore: 100,
                amount: 500,
                deductions: [
                    {
                        point: '风险控制预案',
                        desc: '风险识别不够全面，缺乏针对老旧小区线路改造等关键风险点的专项预案',
                        comment: '评审专家意见：风险预案不够完善，建议补充关键风险点的专项应对措施',
                        lostScore: 0.3,
                        severity: 'medium'
                    },
                    {
                        point: '应急预案',
                        desc: '应急预案描述较为简单，缺乏具体的应急响应流程和联系人信息',
                        comment: '评审专家意见：应急预案需细化，建议补充详细的应急响应流程',
                        lostScore: 0.13,
                        severity: 'low'
                    }
                ],
                strengths: ['进度计划详细', '资源配置合理', '质量保障完善'],
                suggestions: ['完善风险控制预案', '细化应急预案']
            }
        ],
        '售后服务': [
            {
                project: '北京市朝阳区智慧城市安防监控系统升级改造项目',
                projectCode: 'BJ-CY-2023-8821',
                date: '2023-10-12',
                expert: '评审组A',
                score: 1.81,
                maxScore: 2,
                fullScore: 100,
                amount: 500,
                deductions: [
                    {
                        point: '培训计划',
                        desc: '培训计划描述不够详细，缺乏针对不同角色的培训内容和时间安排',
                        comment: '评审专家意见：培训计划需细化，建议补充详细的培训内容和时间安排',
                        lostScore: 0.15,
                        severity: 'low'
                    },
                    {
                        point: '服务响应时间',
                        desc: '服务响应时间承诺较为保守，未体现7×24小时服务的优势',
                        comment: '评审专家意见：建议优化服务响应时间承诺，体现服务优势',
                        lostScore: 0.04,
                        severity: 'low'
                    }
                ],
                strengths: ['质保期长', '服务承诺完善', '响应时间快'],
                suggestions: ['细化培训计划', '优化服务响应时间']
            }
        ]
    };
    
    modal.data = dimensionData[params.name] || dimensionData['技术方案'];
    modal.visible = true;
};

// 获取废标原因名称
const getRejectionReasonName = (key) => {
    const names = {
        qualification: '资格条件不符',
        format: '格式错误',
        price: '报价问题',
        other: '其他原因'
    };
    return names[key] || key;
};

const handleFunnelClick = (params) => {
    modal.type = 'FUNNEL';
    const stageData = funnelData.find(f => f.name === params.name);
    modal.title = `${params.name} - 项目清单`;
    modal.desc = `当前处于 ${params.name} 阶段的项目共 ${stageData.count} 个，转化率 ${stageData.conversion}%`;
    modal.icon = Filter;

    // 专业穿透数据 - 基于真实项目信息
    const stageProjects = {
        '项目报名': [
            { code: 'BJ-CY-2023-8821', name: '北京市朝阳区智慧城市安防监控系统升级改造项目', stage: '项目报名', duration: '2 天', amount: 500, region: '北京市', industry: '智慧城市', status: '已报名', nextStep: '准备投标文件' },
            { code: 'SH-PD-2023-1002', name: '上海市浦东新区教育局"数字校园"一体化平台建设', stage: '项目报名', duration: '1 天', amount: 280, region: '上海市', industry: '教育信息化', status: '已报名', nextStep: '准备投标文件' },
            { code: 'BJ-TZ-2023-0651', name: '北京市通州区雪亮工程一期建设项目', stage: '项目报名', duration: '3 天', amount: 850, region: '北京市', industry: '安防工程', status: '已报名', nextStep: '准备投标文件' },
            { code: 'GZ-TH-2023-1245', name: '广州市天河区智慧交通信号控制系统升级项目', stage: '项目报名', duration: '1 天', amount: 320, region: '广东省', industry: '智慧交通', status: '已报名', nextStep: '准备投标文件' },
            { code: 'SZ-FT-2023-0892', name: '深圳市福田区政务云平台扩容项目', stage: '项目报名', duration: '2 天', amount: 450, region: '广东省', industry: '云计算', status: '已报名', nextStep: '准备投标文件' },
            { code: 'CD-JN-2023-1567', name: '成都市锦江区智慧社区管理平台建设项目', stage: '项目报名', duration: '1 天', amount: 280, region: '四川省', industry: '智慧社区', status: '已报名', nextStep: '准备投标文件' },
            { code: 'HZ-XH-2023-2034', name: '杭州市西湖区数字城管系统升级项目', stage: '项目报名', duration: '2 天', amount: 380, region: '浙江省', industry: '数字城管', status: '已报名', nextStep: '准备投标文件' },
            { code: 'NJ-QH-2023-2789', name: '南京市秦淮区智慧教育云平台建设项目', stage: '项目报名', duration: '1 天', amount: 260, region: '江苏省', industry: '教育信息化', status: '已报名', nextStep: '准备投标文件' }
        ],
        '提交投标': [
            { code: 'BJ-CY-2023-8821', name: '北京市朝阳区智慧城市安防监控系统升级改造项目', stage: '提交投标', duration: '15 天', amount: 500, region: '北京市', industry: '智慧城市', status: '已提交', nextStep: '等待开标', submitDate: '2023-10-27' },
            { code: 'SH-PD-2023-1002', name: '上海市浦东新区教育局"数字校园"一体化平台建设', stage: '提交投标', duration: '12 天', amount: 280, region: '上海市', industry: '教育信息化', status: '已提交', nextStep: '等待开标', submitDate: '2023-10-10' },
            { code: 'BJ-TZ-2023-0651', name: '北京市通州区雪亮工程一期建设项目', stage: '提交投标', duration: '18 天', amount: 850, region: '北京市', industry: '安防工程', status: '已提交', nextStep: '等待开标', submitDate: '2023-09-02' },
            { code: 'GZ-TH-2023-1245', name: '广州市天河区智慧交通信号控制系统升级项目', stage: '提交投标', duration: '14 天', amount: 320, region: '广东省', industry: '智慧交通', status: '已提交', nextStep: '等待开标', submitDate: '2023-11-05' },
            { code: 'SZ-FT-2023-0892', name: '深圳市福田区政务云平台扩容项目', stage: '提交投标', duration: '16 天', amount: 450, region: '广东省', industry: '云计算', status: '已提交', nextStep: '等待开标', submitDate: '2023-10-20' }
        ],
        '入围评审': [
            { code: 'BJ-CY-2023-8821', name: '北京市朝阳区智慧城市安防监控系统升级改造项目', stage: '入围评审', duration: '8 天', amount: 500, region: '北京市', industry: '智慧城市', status: '评审中', nextStep: '等待评审结果', shortlistDate: '2023-11-05', competitors: 12 },
            { code: 'SH-PD-2023-1002', name: '上海市浦东新区教育局"数字校园"一体化平台建设', stage: '入围评审', duration: '6 天', amount: 280, region: '上海市', industry: '教育信息化', status: '评审中', nextStep: '等待评审结果', shortlistDate: '2023-10-16', competitors: 8 },
            { code: 'BJ-TZ-2023-0651', name: '北京市通州区雪亮工程一期建设项目', stage: '入围评审', duration: '10 天', amount: 850, region: '北京市', industry: '安防工程', status: '评审中', nextStep: '等待评审结果', shortlistDate: '2023-09-12', competitors: 15 }
        ],
        '最终中标': [
            { code: 'BJ-CY-2023-8821', name: '北京市朝阳区智慧城市安防监控系统升级改造项目', stage: '最终中标', duration: '25 天', amount: 500, region: '北京市', industry: '智慧城市', status: '已中标', nextStep: '合同签署', winDate: '2023-11-13', score: 92.5, rank: 1 },
            { code: 'SH-PD-2023-1002', name: '上海市浦东新区教育局"数字校园"一体化平台建设', stage: '最终中标', duration: '20 天', amount: 280, region: '上海市', industry: '教育信息化', status: '已中标', nextStep: '合同签署', winDate: '2023-10-22', score: 78.5, rank: 2 }
        ]
    };
    
    modal.data = stageProjects[params.name] || [];
    modal.visible = true;
};

// --- ECharts Components (Updated with emit) ---

const FunnelChart = {
    props: ['data'],
    emits: ['click'],
    setup(props, { emit }) {
        const chartRef = ref(null);
        let chart = null;
        let resizeObserver = null;

        const render = () => {
            if (!chart || !window.echarts) return;
            const option = {
                tooltip: { 
                    trigger: 'item', 
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    borderColor: '#0ea5e9',
                    textStyle: { color: '#0f172a', fontSize: 12 },
                    formatter: p => `<div style="font-weight:700;color:#0284c7">${p.name}</div><div>转化率：${p.value}%</div>`
                },
                series: [
                    {
                        name: '中标漏斗',
                        type: 'funnel',
                        left: '10%', top: 10, bottom: 10, width: '80%',
                        min: 0, max: 100,
                        minSize: '12%', maxSize: '100%',
                        sort: 'descending',
                        gap: 2,
                        label: { 
                          show: true, 
                          position: 'inside', 
                          formatter: '{b}\\n{c}%', 
                          color: '#0f172a', 
                          fontWeight: 'bold',
                          fontSize: 12
                        },
                        labelLine: { show: false },
                        itemStyle: { 
                          borderColor: '#fff', 
                          borderWidth: 1,
                          opacity: 1
                        },
                        emphasis: { label: { fontSize: 14 } },
                        data: props.data
                    }
                ]
            };
            chart.setOption(option, true);
            setTimeout(() => chart && chart.resize(), 30);
        };

        onMounted(async () => {
            if (!window.echarts) return;
            await nextTick();
            if (!chartRef.value) return;
            chart = window.echarts.init(chartRef.value);
            render();
            chart.on('click', (params) => emit('click', params));
            resizeObserver = new ResizeObserver(() => chart && chart.resize());
            resizeObserver.observe(chartRef.value);
            setTimeout(() => chart && chart.resize(), 80);
        });

        watch(() => props.data, render, { deep: true });

        onUnmounted(() => {
            if (resizeObserver) resizeObserver.disconnect();
            if (chart) chart.dispose();
        });
        
        return { chartRef };
    },
    template: `<div ref="chartRef" class="w-full h-full cursor-pointer"></div>`
};

const RadarChart = {
    props: ['data'],
    emits: ['click'],
    setup(props, { emit }) {
        const chartRef = ref(null);
        let chart = null;
        let resizeObserver = null;

        const render = () => {
            if (!chart || !window.echarts) return;
            const indicator = props.data.map(d => ({ name: d.name, max: d.max }));
            const myValues = props.data.map(d => d.value);
            const avgValues = props.data.map(d => d.avg);

            const option = {
                tooltip: {
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    borderColor: '#0ea5e9',
                    textStyle: { color: '#0f172a', fontSize: 12 }
                },
                legend: {
                    top: 0,
                    right: 10,
                    itemWidth: 12,
                    itemHeight: 12,
                    textStyle: { color: '#64748b', fontSize: 11, fontWeight: 600 },
                    data: ['我方能力', '行业均值']
                },
                radar: {
                    indicator,
                    splitNumber: 5,
                    shape: 'polygon',
                    splitArea: { areaStyle: { color: ['#f8fafc', '#f1f5f9'] } },
                    axisName: { color: '#475569', padding: [3, 5], fontWeight: 700 },
                    splitLine: { lineStyle: { color: '#e2e8f0' } },
                    axisLine: { lineStyle: { color: '#cbd5e1' } },
                    triggerEvent: true
                },
                series: [{
                    name: '能力评估',
                    type: 'radar',
                    symbol: 'circle',
                    symbolSize: 6,
                    lineStyle: { width: 2 },
                    areaStyle: { opacity: 0.2 },
                    data: [
                        { 
                            value: myValues, 
                            name: '我方能力',
                            itemStyle: { color: '#0ea5e9' },
                            lineStyle: { color: '#0ea5e9' },
                            areaStyle: { color: '#0ea5e9' }
                        },
                        { 
                            value: avgValues, 
                            name: '行业均值', 
                            lineStyle: { color: '#94a3b8', type: 'dashed' }, 
                            itemStyle: { color: '#94a3b8' },
                            areaStyle: { color: '#cbd5e1' }
                        }
                    ]
                }]
            };
            chart.setOption(option, true);
            setTimeout(() => chart && chart.resize(), 30);
        };

        onMounted(async () => {
            if (!window.echarts) return;
            await nextTick();
            if (!chartRef.value) return;
            chart = window.echarts.init(chartRef.value);
            render();
            chart.on('click', (params) => {
               if (params.componentType === 'radar') emit('click', params);
            });
            resizeObserver = new ResizeObserver(() => chart && chart.resize());
            resizeObserver.observe(chartRef.value);
            setTimeout(() => chart && chart.resize(), 80);
        });

        watch(() => props.data, render, { deep: true });

        onUnmounted(() => {
            if (resizeObserver) resizeObserver.disconnect();
            if (chart) chart.dispose();
        });

        return { chartRef };
    },
    template: `<div ref="chartRef" class="w-full h-full cursor-pointer"></div>`
};

const AnnualTrendChart = {
    props: ['data'],
    setup(props) {
        const chartRef = ref(null);
        let chart = null;
        onMounted(async () => {
            if (!window.echarts) return;
            await nextTick();
            chart = window.echarts.init(chartRef.value);
            const option = {
                tooltip: { trigger: 'axis', axisPointer: { type: 'cross' } },
                grid: { top: 30, right: 20, bottom: 20, left: 50, containLabel: true },
                legend: { data: ['中标金额', '目标金额'], textStyle: { color: '#94a3b8' } },
                xAxis: { type: 'category', data: props.data.map(d => d.month), axisLine: { lineStyle: { color: '#475569' } } },
                yAxis: { type: 'value', splitLine: { lineStyle: { color: '#1e293b' } }, axisLabel: { color: '#94a3b8' } },
                series: [
                    { 
                        name: '中标金额', type: 'line', smooth: true, 
                        data: props.data.map(d => d.value),
                        itemStyle: { color: '#0ea5e9' },
                        areaStyle: { color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [{offset: 0, color: 'rgba(14,165,233,0.5)'}, {offset: 1, color: 'rgba(14,165,233,0)'}]) }
                    },
                    { 
                        name: '目标金额', type: 'line', smooth: true, lineStyle: { type: 'dashed' },
                        data: props.data.map(d => d.target),
                        itemStyle: { color: '#64748b' }
                    }
                ]
            };
            chart.setOption(option);
            window.addEventListener('resize', () => chart && chart.resize());
        });
        return { chartRef };
    },
    template: `<div ref="chartRef" class="w-full h-full"></div>`
};

</script>