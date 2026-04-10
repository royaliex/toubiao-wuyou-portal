

<template>
  <div class="flex h-full overflow-hidden bg-tech-gradient relative animate-fadeIn text-slate-900">
    
    <!-- MAIN CONTENT AREA -->
    <div class="flex-1 flex flex-col h-full min-w-0 transition-all duration-300 relative z-10">
      
      <!-- HEADER -->
      <div class="h-16 shrink-0 flex items-center justify-between px-6 border-b border-tech-border bg-white/85 backdrop-blur-sm z-20">
         <div class="flex items-center gap-3">
            <div class="p-2 rounded-lg border border-tech-border bg-white shadow-sm" :class="currentModuleConfig.bg">
               <component :is="currentModuleConfig.icon" :size="20" :class="currentModuleConfig.color" />
            </div>
            <div>
               <h2 class="text-base font-bold text-slate-900 leading-tight">{{ currentModuleConfig.title }}</h2>
               <div class="text-[10px] text-slate-500">{{ currentModuleConfig.desc }}</div>
            </div>
         </div>
         <!-- Top Actions -->
         <div class="flex gap-2">
            <!-- Toggle Doc Panel Button -->
            <button 
               v-if="shouldShowDocPanel"
               @click="toggleDocPanel"
               class="px-3 py-1.5 bg-white border border-tech-border rounded text-xs text-slate-600 flex items-center gap-2 transition-colors shadow-sm"
               :class="{ 'text-tech-primary border-tech-primary/40 bg-tech-primary/5': isDocPanelOpen }"
            >
               <component :is="isDocPanelOpen ? PanelRightClose : PanelRightOpen" :size="14"/> 
               {{ isDocPanelOpen ? '收起文档' : '展开文档' }}
            </button>

            <!-- Reset Score Button -->
            <button v-if="activeSubView === 'SCORE'" @click="resetScores" class="px-3 py-1.5 bg-white border border-tech-border rounded text-xs text-slate-600 flex items-center gap-2 shadow-sm hover:border-tech-primary/40 hover:text-tech-primary">
               <RefreshCw :size="14"/> 重置测算
            </button>
            
            <!-- Export Button -->
            <button 
               @click="exportReport" 
               class="px-3 py-1.5 bg-tech-primary hover:bg-blue-600 text-white rounded text-xs font-bold shadow-lg shadow-sky-500/20 flex items-center gap-2"
            >
               <Download :size="14"/> 导出报告
            </button>
         </div>
      </div>

      <!-- SCROLLABLE CONTENT -->
      <div class="flex-1 overflow-y-auto custom-scrollbar p-6 bg-grid-pattern relative">
         
         <!-- 1. OVERVIEW -->
         <div v-if="activeSubView === 'OVERVIEW'" class="space-y-8 max-w-7xl mx-auto">
            <!-- 未完成审查提示 - 只在有模块在进行中时显示 -->
            <Card v-if="!isPreBidComplete || (hasBidFile && !isPostBidComplete)" className="bg-orange-50 border-orange-200">
               <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                     <Loader2 :size="24" class="text-orange-600 animate-spin" />
                  </div>
                  <div class="flex-1">
                     <h3 class="text-lg font-bold text-orange-900 mb-2">暂未完成审查</h3>
                     <p class="text-sm text-orange-700 mb-4">项目正在分析中，请完成审查后返回查看完整报告。</p>
                     <div class="space-y-2 mb-4">
                        <!-- OCR阶段 -->
                        <div v-if="moduleProgress.TENDER_OCR && moduleProgress.TENDER_OCR.status && moduleProgress.TENDER_OCR.status !== 'completed'" class="flex items-center gap-3">
                           <div class="flex-1">
                              <div class="flex justify-between items-center mb-1">
                                 <span class="text-sm text-slate-700 font-medium">{{ moduleProgress.TENDER_OCR.name || '招标文件OCR解析' }}</span>
                                 <span class="text-xs font-mono" :class="moduleProgress.TENDER_OCR.status === 'processing' ? 'text-blue-600' : 'text-slate-400'">
                                    {{ moduleProgress.TENDER_OCR.status === 'processing' ? `${Math.round(moduleProgress.TENDER_OCR.progress || 0)}%` : '等待中' }}
                                 </span>
                              </div>
                              <div class="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                                 <div 
                                    class="h-full transition-all duration-300 rounded-full bg-blue-500"
                                    :style="{ width: `${moduleProgress.TENDER_OCR.progress || 0}%` }"
                                 ></div>
                              </div>
                           </div>
                        </div>
                        <div v-if="hasBidFile && moduleProgress.BID_OCR && moduleProgress.BID_OCR.status && moduleProgress.BID_OCR.status !== 'completed'" class="flex items-center gap-3">
                           <div class="flex-1">
                              <div class="flex justify-between items-center mb-1">
                                 <span class="text-sm text-slate-700 font-medium">{{ moduleProgress.BID_OCR.name || '投标文件OCR解析' }}</span>
                                 <span class="text-xs font-mono" :class="moduleProgress.BID_OCR.status === 'processing' ? 'text-blue-600' : 'text-slate-400'">
                                    {{ moduleProgress.BID_OCR.status === 'processing' ? `${Math.round(moduleProgress.BID_OCR.progress || 0)}%` : '等待中' }}
                                 </span>
                              </div>
                              <div class="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                                 <div 
                                    class="h-full transition-all duration-300 rounded-full bg-blue-500"
                                    :style="{ width: `${moduleProgress.BID_OCR.progress || 0}%` }"
                                 ></div>
                              </div>
                           </div>
                        </div>
                        <!-- 其他模块 - 只显示未完成的 -->
                        <template v-for="(module, key) in moduleProgress" :key="key">
                           <div v-if="key !== 'TENDER_OCR' && key !== 'BID_OCR' && module && module.status && module.status !== 'completed'" class="flex items-center gap-3">
                              <div class="flex-1">
                                 <div class="flex justify-between items-center mb-1">
                                    <span class="text-sm text-slate-700 font-medium">{{ module.name || key }}</span>
                                    <span class="text-xs font-mono" :class="module.status === 'processing' ? 'text-blue-600' : 'text-slate-400'">
                                       {{ module.status === 'processing' ? `${Math.round(module.progress || 0)}%` : '等待中' }}
                                    </span>
                                 </div>
                                 <div class="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                                    <div 
                                       class="h-full transition-all duration-300 rounded-full bg-blue-500"
                                       :style="{ width: `${module.progress || 0}%` }"
                                    ></div>
                                 </div>
                              </div>
                           </div>
                        </template>
                     </div>
                     <!-- 如果没有投标文件，显示上传提示 -->
                     <div v-if="!hasBidFile" class="pt-4 border-t border-orange-200">
                        <p class="text-xs text-orange-700 mb-2">💡 提示：上传投标文件后可启用废标排查、控分计算器等编标后功能模块</p>
                        <button @click="showBidFileUpload = true" class="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-bold transition-colors flex items-center gap-2">
                           <UploadCloud :size="16"/> 上传投标文件
                        </button>
                     </div>
                  </div>
               </div>
            </Card>
            
            <!-- 完整报告页面 - 只在所有审查完成后显示 -->
            <div v-if="isPreBidComplete && (!hasBidFile || isPostBidComplete)" class="grid grid-cols-12 gap-4">
               <!-- Score Gauge Card (High Tech Style) -->
               <Card className="col-span-8 relative overflow-hidden flex items-center py-1.5 px-3 bg-white border border-tech-border group">
                  <!-- Background Glows -->
                  <div class="absolute top-0 right-0 w-32 h-32 bg-tech-primary/10 rounded-full blur-[35px] pointer-events-none"></div>
                  
                  <div class="flex items-center gap-2 w-full z-10">
                     <!-- Animated Ring Gauge -->
                     <div class="relative w-14 h-14 flex items-center justify-center shrink-0">
                        <!-- Outer Dashed Ring (Slow Spin) -->
                        <div class="absolute inset-0 rounded-full border border-dashed border-tech-primary/30 animate-[spin_10s_linear_infinite]"></div>
                        <!-- Inner Gradient Ring (Reverse Spin) -->
                        <div class="absolute inset-[-1px] rounded-full border border-transparent border-t-tech-primary/50 border-r-tech-primary/20 animate-[spin_5s_linear_infinite_reverse]"></div>
                        <!-- Static Ring -->
                        <div class="absolute inset-1 rounded-full border border-tech-primary/10 shadow-[0_0_8px_rgba(14,165,233,0.12)]"></div>
                        
                        <!-- Center Content -->
                        <div class="flex flex-col items-center justify-center relative z-20">
                            <template v-if="!hasBidFile">
                               <span class="text-[9px] font-bold font-mono text-slate-600 tracking-tighter leading-tight">尚未提交投标文件</span>
                               <span class="text-[5px] text-slate-500 uppercase tracking-wider mt-0.5 font-bold">AI 综合评分</span>
                            </template>
                            <template v-else>
                               <span class="text-base font-bold font-mono text-slate-900 tracking-tighter leading-tight">{{ totalProjectScore.toFixed(1) }}</span>
                               <span class="text-[5px] text-tech-primary uppercase tracking-wider mt-0.5 font-bold">AI 综合评分</span>
                            </template>
                        </div>
                     </div>

                     <!-- Summary Stats -->
                     <div class="flex-1 min-w-0">
                        <h3 class="text-[11px] font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                           智能诊断报告摘要
                           <span class="text-[6px] font-normal text-slate-600 bg-white px-0.5 py-0.5 rounded border border-tech-border font-mono truncate">ID: {{ tenderInfo.projectName }}</span>
                        </h3>
                        
                        <div class="grid grid-cols-2 gap-1">
                           <!-- 废标排查 - 只在有投标文件时显示 -->
                           <div v-if="hasBidFile" class="px-1.5 py-1 bg-red-500/5 rounded border border-red-500/20 cursor-pointer hover:border-red-500/50 transition-all group/risk" @click="safeNavigate({subView: 'RISK'})">
                              <div class="flex items-center justify-between mb-0.5">
                                 <span class="text-slate-600 text-[7px] font-bold uppercase tracking-wider group-hover/risk:text-red-500 truncate">废标排查(高危)</span>
                                 <ShieldAlert :size="8" class="text-red-500 shrink-0"/>
                              </div>
                              <div class="flex items-baseline gap-0.5">
                                 <span class="text-sm font-bold text-slate-900 font-mono">{{ riskIssues.filter(i => i.severity === 'high').length }}</span>
                                 <span class="text-[7px] text-red-500">项致命风险</span>
                              </div>
                           </div>

                           <!-- 控分诊断 - 只在有投标文件时显示 -->
                           <div v-if="hasBidFile" class="px-1.5 py-1 bg-orange-500/5 rounded border border-orange-500/20 cursor-pointer hover:border-orange-500/50 transition-all group/score" @click="safeNavigate({subView: 'SCORE'})">
                              <div class="flex items-center justify-between mb-0.5">
                                 <span class="text-slate-600 text-[7px] font-bold uppercase tracking-wider group-hover/score:text-orange-500 truncate">控分诊断(得分点)</span>
                                 <BarChart3 :size="8" class="text-orange-500 shrink-0"/>
                              </div>
                              <div class="flex items-baseline gap-0.5">
                                 <span class="text-sm font-bold text-slate-900 font-mono">{{ (fullScoreSum - totalProjectScore).toFixed(1) }}</span>
                                 <span class="text-[7px] text-orange-500">预估扣分</span>
                              </div>
                           </div>

                           <!-- 如果没有投标文件，显示提示 -->
                           <div v-if="!hasBidFile" class="px-1.5 py-1 bg-slate-100 rounded border border-slate-200 col-span-2">
                              <div class="text-center">
                                 <p class="text-[7px] text-slate-600 leading-tight">上传投标文件后可查看废标排查和控分诊断功能</p>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </Card>
               <!-- Quick Actions Grid -->
               <div class="col-span-4 grid grid-cols-2 gap-4">
                  <!-- 编标前模块 -->
                  <Card className="flex flex-col items-center justify-center p-4 hover:border-tech-primary/30 cursor-pointer group bg-white" @click="safeNavigate({subView: 'PARSING'})">
                     <div class="w-10 h-10 rounded-full bg-tech-primary/15 text-tech-primary flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"><FileSearch :size="20"/></div>
                     <div class="text-sm font-bold text-tech-primary">招标文件解析</div>
                     <div class="text-[10px] text-tech-primary/80 mt-1">关键条款提取</div>
                  </Card>
                  <Card className="flex flex-col items-center justify-center p-4 hover:border-purple-500/30 cursor-pointer group bg-white" @click="safeNavigate({subView: 'GUIDANCE'})">
                     <div class="w-10 h-10 rounded-full bg-purple-500/15 text-purple-500 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"><Wand2 :size="20"/></div>
                     <div class="text-sm font-bold text-purple-600">编制指引</div>
                     <div class="text-[10px] text-purple-500/80 mt-1">编制导航</div>
                  </Card>
                  <Card className="flex flex-col items-center justify-center p-4 hover:border-green-500/30 cursor-pointer group bg-white" @click="safeNavigate({subView: 'CREDIT'})">
                     <div class="w-10 h-10 rounded-full bg-green-500/15 text-green-600 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"><Scale :size="20"/></div>
                     <div class="text-sm font-bold text-green-700">违法失信自筛</div>
                     <div class="text-[10px] text-green-600 mt-1">{{ creditRecords.filter(c=>c.status!=='PASS').length > 0 ? '发现异常记录' : '未发现异常记录' }}</div>
                  </Card>
                  <Card className="flex flex-col items-center justify-center p-4 hover:border-orange-500/30 cursor-pointer group bg-white" @click="safeNavigate({subView: 'SIMILAR_WASTE'})">
                     <div class="w-10 h-10 rounded-full bg-orange-500/15 text-orange-500 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"><History :size="20"/></div>
                     <div class="text-sm font-bold text-orange-600">同类废标清单</div>
                     <div class="text-[10px] text-orange-500/80 mt-1">匹配 {{ similarWasteCases.length }} 个相似案例</div>
                  </Card>
                  <!-- 编标后模块 - 只在有投标文件且完成时显示 -->
                  <Card v-if="hasBidFile && isPostBidComplete" className="flex flex-col items-center justify-center p-4 hover:border-red-500/30 cursor-pointer group bg-white" @click="safeNavigate({subView: 'RISK'})">
                     <div class="w-10 h-10 rounded-full bg-red-500/15 text-red-500 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"><ShieldAlert :size="20"/></div>
                     <div class="text-sm font-bold text-red-600">废标排查</div>
                     <div class="text-[10px] text-red-500/80 mt-1">{{ riskIssues.filter(i => i.severity === 'high').length }} 项致命风险</div>
                  </Card>
                  <Card v-if="hasBidFile && isPostBidComplete" className="flex flex-col items-center justify-center p-4 hover:border-orange-500/30 cursor-pointer group bg-white" @click="safeNavigate({subView: 'SCORE'})">
                     <div class="w-10 h-10 rounded-full bg-orange-500/15 text-orange-500 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"><BarChart3 :size="20"/></div>
                     <div class="text-sm font-bold text-orange-600">控分计算器</div>
                     <div class="text-[10px] text-orange-500/80 mt-1">预估扣分 {{ (fullScoreSum - totalProjectScore).toFixed(1) }} 分</div>
                  </Card>
                  <Card v-if="hasBidFile && isPostBidComplete" className="flex flex-col items-center justify-center p-4 hover:border-purple-500/30 cursor-pointer group bg-white" @click="safeNavigate({subView: 'FINAL_CHECK'})">
                     <div class="w-10 h-10 rounded-full bg-purple-500/15 text-purple-500 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"><SearchCheck :size="20"/></div>
                     <div class="text-sm font-bold text-purple-600">电子标前自检</div>
                     <div class="text-[10px] text-purple-500/80 mt-1">{{ preTenderChecks.some(c => c.status !== 'pass') ? '存在检查异常' : `检查 ${preTenderChecks.length} 项通过` }}</div>
                  </Card>
                  <Card v-if="hasBidFile && isPostBidComplete" className="flex flex-col items-center justify-center p-4 hover:border-blue-500/30 cursor-pointer group bg-white" @click="safeNavigate({subView: 'CHECK'})">
                     <div class="w-10 h-10 rounded-full bg-blue-500/15 text-blue-600 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"><Fingerprint :size="20"/></div>
                     <div class="text-sm font-bold text-blue-600">围标探测器</div>
                     <div class="text-[10px] text-blue-500/80 mt-1">{{ warnings.length > 0 ? '检测到风险特征' : '机器码特征安全' }}</div>
                  </Card>
               </div>
            </div>
            
            <!-- 上传投标文件提示（如果编标前完成但没有投标文件） -->
            <Card v-if="isPreBidComplete && !hasBidFile" className="bg-blue-50 border-blue-200 mt-6">
               <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                     <UploadCloud :size="24" class="text-blue-600" />
                  </div>
                  <div class="flex-1">
                     <h3 class="text-lg font-bold text-blue-900 mb-2">上传已编制完成的投标文件</h3>
                     <p class="text-sm text-blue-700 mb-4">上传投标文件后可启用废标排查、控分计算器、电子标前检查、围标探测器等功能，进行全方位评估项目竞争力。</p>
                     <button @click="showBidFileUpload = true" class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-bold transition-colors flex items-center gap-2">
                        <UploadCloud :size="16"/> 上传投标文件
                     </button>
                  </div>
               </div>
            </Card>
            
            <!-- Issues List - 只在有投标文件且完成所有功能时显示 -->
            <div v-if="hasBidFile && (isLegacyProject || isPostBidComplete)" class="glass-panel border border-tech-border rounded-xl overflow-hidden">
               <div class="px-6 py-4 border-b border-tech-border flex justify-between items-center bg-white">
                  <h3 class="font-bold text-slate-900">全量问题统计清单</h3>
                  <div class="flex gap-2">
                     <span class="flex items-center gap-1 text-[10px] text-slate-500"><div class="w-2 h-2 rounded-full bg-red-500"></div> 严重</span>
                     <span class="flex items-center gap-1 text-[10px] text-slate-500"><div class="w-2 h-2 rounded-full bg-orange-500"></div> 警告</span>
                  </div>
               </div>
               <table class="w-full text-left text-sm text-slate-700">
                  <thead class="bg-slate-100 text-xs uppercase font-medium text-slate-500">
                     <tr><th class="px-6 py-3">类别</th><th class="px-6 py-3 w-1/3">问题描述</th><th class="px-6 py-3">定位</th><th class="px-6 py-3 w-1/3">建议</th></tr>
                  </thead>
                  <tbody class="divide-y divide-tech-border/60">
                     <tr v-for="issue in riskIssues" :key="issue.id" class="hover:bg-slate-50 cursor-pointer" @click="safeNavigate({subView: 'RISK'})">
                        <td class="px-6 py-4 align-top"><span class="px-2 py-1 rounded text-[10px] font-bold border" :class="issue.severity === 'high' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-orange-500/10 text-orange-500 border-orange-500/20'">{{ issue.severity === 'high' ? '废标风险' : '合规预警' }}</span></td>
                        <td class="px-6 py-4 align-top text-slate-900 font-medium">
                           <div class="font-bold mb-1">{{ issue.title }}</div>
                           <div class="text-xs text-slate-600 whitespace-pre-wrap">{{ issue.description }}</div>
                        </td>
                        <td class="px-6 py-4 align-top font-mono text-xs whitespace-nowrap">
                           <div class="flex items-center gap-1 text-tech-primary"><FileText :size="12"/> P.{{ issue.pageRef?.page }}</div>
                        </td>
                        <td class="px-6 py-4 align-top text-green-600 text-xs leading-relaxed whitespace-pre-wrap">{{ issue.suggestion }}</td>
                     </tr>
                  </tbody>
               </table>
            </div>
         </div>

         <!-- 2. RISK ANALYSIS VIEW (Detailed Check) -->
         <div v-if="activeSubView === 'RISK'" class="space-y-6 max-w-5xl mx-auto">
            <!-- 进度条 -->
            <Card v-if="hasBidFile && moduleProgress.RISK && moduleProgress.RISK.status !== 'completed'" className="bg-red-50 border-red-200">
               <div class="flex items-center gap-4">
                  <Loader2 :size="20" class="text-red-600 animate-spin shrink-0" />
                  <div class="flex-1">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-bold text-red-900">废标排查仪分析中...</span>
                        <span class="text-xs font-mono text-red-600">{{ Math.round(moduleProgress.RISK.progress) }}%</span>
                     </div>
                     <div class="w-full bg-red-200 rounded-full h-2 overflow-hidden">
                        <div class="h-full bg-red-500 transition-all duration-300 rounded-full" :style="{ width: `${moduleProgress.RISK.progress}%` }"></div>
                     </div>
                  </div>
               </div>
            </Card>
            
            <!-- 投标文件上传提示 -->
            <Card v-if="!hasBidFile" className="bg-orange-50 border-orange-200">
               <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                     <UploadCloud :size="24" class="text-orange-600" />
                  </div>
                  <div class="flex-1">
                     <h3 class="text-lg font-bold text-orange-900 mb-2">需要上传投标文件</h3>
                     <p class="text-sm text-orange-700 mb-4">废标排查仪功能需要扫描投标文件内容，请先上传投标文件以启用此功能。</p>
                     <button @click="showBidFileUpload = true" class="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-bold transition-colors flex items-center gap-2">
                        <UploadCloud :size="16"/> 上传投标文件
                     </button>
                  </div>
               </div>
            </Card>
            
            <!-- RISK COMPONENT CONTENT - 只在有投标文件、OCR完成且进度完成时显示 -->
            <div v-if="hasBidFile && (isLegacyProject || moduleProgress.BID_OCR?.status === 'completed') && (!moduleProgress.RISK || isLegacyProject || moduleProgress.RISK.status === 'completed')" class="flex flex-col gap-4">
               <div class="flex justify-between items-center">
                  <div class="flex gap-2 p-1 bg-white rounded-lg w-fit border border-tech-border shadow-sm">
                     <button @click="riskTab = 'QUALIFICATION'" class="px-6 py-2 rounded-md text-sm font-bold transition-all flex items-center gap-2" :class="riskTab === 'QUALIFICATION' ? 'bg-tech-primary text-white shadow' : 'text-slate-600 hover:text-slate-900'">
                        <ShieldCheck :size="16"/> 资格审查 <span class="bg-black/30 px-1.5 rounded text-xs">{{ checkResults.qualifications.length }}</span>
                     </button>
                     <button @click="riskTab = 'COMPLIANCE'" class="px-6 py-2 rounded-md text-sm font-bold transition-all flex items-center gap-2" :class="riskTab === 'COMPLIANCE' ? 'bg-tech-primary text-white shadow' : 'text-slate-600 hover:text-slate-900'">
                        <FileCheck :size="16"/> 符合性审查 <span class="bg-black/30 px-1.5 rounded text-xs">{{ checkResults.compliance.length }}</span>
                     </button>
                  </div>
                  
                  <div v-if="riskTab === 'COMPLIANCE'" class="flex gap-1 bg-white p-1 rounded-lg border border-tech-border shadow-sm">
                     <button @click="riskComplianceSubTab = 'ALL'" class="px-3 py-1.5 text-xs rounded transition-all" :class="riskComplianceSubTab === 'ALL' ? 'bg-tech-primary/10 text-tech-primary font-bold' : 'text-slate-600 hover:text-slate-900'">全部</button>
                     <button @click="riskComplianceSubTab = 'SUBSTANTIVE'" class="px-3 py-1.5 text-xs rounded transition-all flex items-center gap-1" :class="riskComplianceSubTab === 'SUBSTANTIVE' ? 'bg-orange-500/15 text-orange-600 font-bold' : 'text-slate-600 hover:text-slate-900'"><Cpu :size="12"/> 实质性条款</button>
                     <button @click="riskComplianceSubTab = 'INVALID'" class="px-3 py-1.5 text-xs rounded transition-all flex items-center gap-1" :class="riskComplianceSubTab === 'INVALID' ? 'bg-red-500/15 text-red-600 font-bold' : 'text-slate-600 hover:text-slate-900'"><AlertTriangle :size="12"/> 无效投标条款</button>
                  </div>

                  <div class="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-tech-border ml-auto shadow-sm">
                     <span class="text-xs text-slate-600">仅显示问题项</span>
                     <button @click="showFailOnly = !showFailOnly" class="w-8 h-4 rounded-full bg-slate-200 relative transition-colors" :class="{ 'bg-orange-500/60': showFailOnly }">
                        <span class="absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform shadow" :class="{ 'translate-x-4': showFailOnly }"></span>
                     </button>
                  </div>
               </div>
            </div>
            <div v-if="hasBidFile && (isLegacyProject || moduleProgress.BID_OCR?.status === 'completed') && (!moduleProgress.RISK || isLegacyProject || moduleProgress.RISK.status === 'completed')" class="space-y-3">
               <div v-for="item in visibleRiskList" :key="item.id" class="group relative bg-white border rounded-xl overflow-hidden transition-all duration-300 shadow-sm" 
                  :class="item.status === 'FAIL' ? 'border-red-500/40' : item.status === 'WARNING' ? 'border-orange-500/40' : 'border-tech-border'">
                  <div class="absolute left-0 top-0 bottom-0 w-1" :class="item.status === 'FAIL' ? 'bg-red-500' : item.status === 'WARNING' ? 'bg-orange-500' : 'bg-green-500'"></div>
                  <div class="p-4 pl-6">
                     <div class="flex justify-between items-start mb-3">
                        <div class="flex items-start gap-3 flex-1">
                           <div class="mt-0.5 shrink-0">
                              <XCircle v-if="item.status === 'FAIL'" :size="18" class="text-red-500" />
                              <AlertTriangle v-else-if="item.status === 'WARNING'" :size="18" class="text-orange-500" />
                              <CheckCircle2 v-else :size="18" class="text-green-500" />
                           </div>
                           <div>
                              <div class="flex items-center gap-2 mb-1">
                                 <h3 class="text-sm font-bold" :class="item.status === 'PASS' ? 'text-slate-700' : 'text-slate-900'">{{ item.content }}</h3>
                                 <span v-if="item.categoryLabel" class="text-[10px] px-1.5 py-0.5 rounded border border-tech-border text-slate-500 bg-white">{{ item.categoryLabel }}</span>
                              </div>
                              <div v-if="item.status !== 'PASS'" 
                                   class="text-xs font-bold px-2 py-1 rounded inline-block"
                                   :class="item.status === 'FAIL' ? 'text-red-500 bg-red-500/10' : 'text-orange-500 bg-orange-500/10'">
                                 AI 判定：{{ item.status === 'FAIL' ? '不通过' : '需关注' }} - {{ item.issueDetail?.title || '存在风险' }}
                              </div>
                           </div>
                        </div>
                     </div>
                     <div class="grid grid-cols-2 gap-4 bg-white rounded-lg p-1 border border-tech-border/80">
                        <div class="border-r border-tech-border/60 p-3 cursor-pointer hover:bg-slate-50 transition-colors group/left rounded-l-lg relative" @click.stop="locateDoc('TENDER', item.page)">
                           <div class="text-[10px] text-slate-600 font-bold uppercase mb-1.5 flex items-center gap-1"><FileText :size="10"/> 招标要求</div>
                           <p class="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">{{ item.requirementFull }}</p>
                           <div class="absolute bottom-2 right-2 text-[10px] text-tech-primary opacity-0 group-hover/left:opacity-100 transition-opacity">点击定位原文</div>
                        </div>
                        <div class="p-3 cursor-pointer hover:bg-slate-50 transition-colors group/right rounded-r-lg relative" @click.stop="locateDoc('BID', item.bidPage)">
                           <div class="text-[10px] text-slate-600 font-bold uppercase mb-1.5 flex items-center gap-1"><FileCheck :size="10"/> 投标响应</div>
                           <p class="text-xs leading-relaxed whitespace-pre-wrap" 
                              :class="item.status === 'FAIL' ? 'text-red-600 bg-red-500/10 p-1.5 rounded border border-red-500/20' : item.status === 'WARNING' ? 'text-orange-600 bg-orange-500/10 p-1.5 rounded border border-orange-500/20' : 'text-green-600 bg-green-500/10 p-1.5 rounded border border-green-500/20'">
                              {{ item.responseFull }}
                           </p>
                           <div class="absolute bottom-2 right-2 text-[10px] text-tech-primary opacity-0 group-hover/right:opacity-100 transition-opacity">点击定位原文</div>
                        </div>
                     </div>
                     <div v-if="item.status !== 'PASS'" class="mt-3 pl-2 border-l-2" :class="item.status === 'FAIL' ? 'border-red-500/30' : 'border-orange-500/30'">
                        <div class="text-[10px] font-bold mb-1 flex items-center gap-1" :class="item.status === 'FAIL' ? 'text-red-600' : 'text-orange-600'">
                           <Sparkles :size="10"/> 优化建议
                        </div>
                        <div class="text-xs text-slate-600 whitespace-pre-wrap">{{ item.issueDetail.suggestion }}</div>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         <!-- 3. SCORE DIAGNOSIS VIEW (Split Modules) -->
         <div v-if="activeSubView === 'SCORE'" class="space-y-6 max-w-5xl mx-auto">
            <!-- 进度条 -->
            <Card v-if="hasBidFile && moduleProgress.SCORE && moduleProgress.SCORE.status !== 'completed'" className="bg-orange-50 border-orange-200">
               <div class="flex items-center gap-4">
                  <Loader2 :size="20" class="text-orange-600 animate-spin shrink-0" />
                  <div class="flex-1">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-bold text-orange-900">控分计算器分析中...</span>
                        <span class="text-xs font-mono text-orange-600">{{ Math.round(moduleProgress.SCORE.progress) }}%</span>
                     </div>
                     <div class="w-full bg-orange-200 rounded-full h-2 overflow-hidden">
                        <div class="h-full bg-orange-500 transition-all duration-300 rounded-full" :style="{ width: `${moduleProgress.SCORE.progress}%` }"></div>
                     </div>
                  </div>
               </div>
            </Card>
            
            <!-- 投标文件上传提示 -->
            <Card v-if="!hasBidFile" className="bg-orange-50 border-orange-200">
               <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                     <UploadCloud :size="24" class="text-orange-600" />
                  </div>
                  <div class="flex-1">
                     <h3 class="text-lg font-bold text-orange-900 mb-2">需要上传投标文件</h3>
                     <p class="text-sm text-orange-700 mb-4">控分计算器功能需要扫描投标文件内容进行评分，请先上传投标文件以启用此功能。</p>
                     <button @click="showBidFileUpload = true" class="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-bold transition-colors flex items-center gap-2">
                        <UploadCloud :size="16"/> 上传投标文件
                     </button>
                  </div>
               </div>
            </Card>
            
            <div v-if="hasBidFile && (isLegacyProject || moduleProgress.BID_OCR?.status === 'completed') && (!moduleProgress.SCORE || isLegacyProject || moduleProgress.SCORE.status === 'completed')" class="flex gap-4 border-b border-slate-200 pb-4">
               <button @click="safeSwitchScoreTab('PRICE_STRATEGY')" class="flex items-center gap-2 px-4 py-2 rounded-lg transition-all shadow-sm" :class="scoreSubTab === 'PRICE_STRATEGY' ? 'bg-tech-primary text-white shadow-lg shadow-sky-500/20' : 'text-slate-600 hover:text-tech-primary hover:bg-white'"><Coins :size="18"/><div class="text-left"><div class="text-xs font-bold">价格策略中心</div></div></button>
               <button @click="safeSwitchScoreTab('TECH_BIZ_EVAL')" class="flex items-center gap-2 px-4 py-2 rounded-lg transition-all shadow-sm" :class="scoreSubTab === 'TECH_BIZ_EVAL' ? 'bg-tech-secondary text-white shadow-lg shadow-purple-500/20' : 'text-slate-600 hover:text-tech-secondary hover:bg-white'"><BarChart3 :size="18"/><div class="text-left"><div class="text-xs font-bold">技术商务评分表</div></div></button>
            </div>
            
            <!-- COST CALCULATOR / PRICE STRATEGY -->
            <div v-if="hasBidFile && (isLegacyProject || moduleProgress.BID_OCR?.status === 'completed') && (!moduleProgress.SCORE || isLegacyProject || moduleProgress.SCORE.status === 'completed') && scoreSubTab === 'PRICE_STRATEGY'" class="animate-fadeIn space-y-6">
                <div class="grid grid-cols-12 gap-6">
                   <!-- Calculator Input -->
                   <Card className="col-span-4 bg-white/90 border-slate-200/80 shadow-lg">
                      <div class="flex justify-between items-center mb-4">
                         <h3 class="text-sm font-bold text-slate-900 flex items-center gap-2"><Calculator :size="16" class="text-tech-primary"/> 报价测算器</h3>
                         <button 
                           @click="savePriceStrategy"
                           :disabled="!isPriceDirty"
                           class="text-[10px] px-2 py-1 rounded transition-all border flex items-center gap-1"
                           :class="isPriceDirty ? 'bg-tech-primary text-white border-tech-primary shadow-[0_0_10px_rgba(14,165,233,0.5)] animate-pulse' : 'bg-white text-slate-400 border-slate-200 cursor-not-allowed'"
                         >
                           <CheckCircle2 :size="10"/> 保存策略
                         </button>
                      </div>
                      <div class="space-y-4">
                         <div class="p-3 bg-slate-50 rounded-lg border border-slate-200 flex justify-between items-center">
                            <span class="text-xs text-slate-600">最高限价</span>
                            <span class="text-lg font-mono text-slate-900 font-bold">{{ tenderInfo.maxPrice }}</span>
                         </div>
                         <div class="p-3 bg-blue-50 rounded-lg border border-blue-200 flex justify-between items-center">
                            <span class="text-xs text-blue-600">基准价（最低价）</span>
                            <span class="text-lg font-mono text-blue-600 font-bold">{{ (benchmarkPrice / 10000).toFixed(2) }}万</span>
                         </div>
                         <div v-if="calcBidPrice <= benchmarkPrice && calcBidPrice > 0" class="p-2 bg-emerald-50 rounded-lg border border-emerald-200 text-xs text-emerald-700 flex items-center gap-1">
                            <CheckCircle2 :size="12" class="text-emerald-600"/> 当前报价≤基准价，可得满分！
                         </div>
                         <div class="space-y-2">
                           <label class="text-xs text-slate-600">预估成本 (元)</label>
                           <input type="number" v-model.number="priceInputs.cost" class="w-full bg-white border border-slate-200 rounded px-3 py-2 text-sm text-slate-900 font-mono focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/20 outline-none" placeholder="输入成本" />
                           <div class="text-[10px] text-slate-500 text-right">可直接修改成本以调整报价空间</div>
                         </div>
                         <div class="space-y-2">
                           <div class="flex justify-between"><label class="text-xs text-slate-600">利润率 (%)</label><span class="text-xs text-tech-primary font-bold">{{ priceInputs.margin }}%</span></div>
                           <input type="range" v-model.number="priceInputs.margin" min="-10" max="50" step="0.5" class="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-tech-primary"/>
                         </div>
                         <div class="pt-4 border-t border-white/10">
                           <div class="text-xs text-slate-600 mb-1">建议投标报价</div>
                           <div class="text-2xl font-bold text-slate-900 font-mono" :class="calcBidPrice > maxPriceVal ? 'text-red-500' : 'text-green-600'">¥ {{ calcBidPrice.toLocaleString() }}</div>
                           <div v-if="calcBidPrice > maxPriceVal" class="text-[10px] text-red-600 mt-1 flex items-center gap-1"><AlertTriangle :size="10"/> 超过最高限价，将导致废标！</div>
                         </div>
                         
                         <!-- Score Preview (Context Aware) -->
                         <div v-if="tenderInfo.evaluationMethod === 'COMPREHENSIVE'" class="pt-4 mt-2 border-t border-slate-200 bg-slate-50 p-3 rounded-lg">
                            <div class="flex justify-between items-center mb-1">
                               <span class="text-xs text-slate-600">综合总分预测 (未保存)</span>
                               <span class="text-xl font-bold font-mono" :class="isPriceDirty ? 'text-orange-500' : 'text-slate-600'">{{ (totalProjectScore - priceScoreDisplay + previewPriceScore).toFixed(2) }}</span>
                            </div>
                            <div class="text-[10px] text-slate-500 flex justify-between">
                               <span>价格分(预览): {{ previewPriceScore.toFixed(2) }}</span>
                               <span>技术/商务: {{ (totalProjectScore - priceScoreDisplay).toFixed(1) }}</span>
                            </div>
                         </div>
                         <div v-else class="pt-4 mt-2 border-t border-slate-200 bg-slate-50 p-3 rounded text-center">
                            <span class="text-xs text-orange-500 font-bold">本项目为最低评标价法</span>
                            <p class="text-[10px] text-slate-500 mt-1">技术商务分不计入总分，仅做合规检查。</p>
                         </div>
                      </div>
                   </Card>
                   
                   <!-- AI Strategic Analysis -->
                   <div class="col-span-8 flex flex-col gap-6">
                      <Card className="flex-1 border-slate-200/80 bg-gradient-to-br from-white via-white to-slate-50 relative overflow-hidden shadow-lg">
                          <div class="absolute top-0 right-0 p-3 opacity-10 text-tech-primary"><Coins :size="100"/></div>
                          <h3 class="text-slate-900 font-bold mb-4 flex items-center gap-2"><BrainCircuit :size="18" class="text-tech-primary"/> AI 综合竞争力分析</h3>
                          
                          <div class="grid grid-cols-3 gap-4 mb-6">
                              <div class="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                                 <div class="text-xs text-slate-600 mb-1">目标总分 (Top 1预测)</div>
                                 <div class="text-lg font-bold text-slate-900 font-mono">{{ targetTop1Score }} <span class="text-xs text-slate-500 font-normal">分</span></div>
                                 <div class="text-[10px] text-slate-500 mt-1">技术商务{{ (techFullScoreSum + bizFullScoreSum).toFixed(0) }}分 + 价格{{ priceFullScore }}分（满分）</div>
                              </div>
                              <div class="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                                 <div class="text-xs text-slate-600 mb-1">当前技术商务分</div>
                                 <div class="text-lg font-bold font-mono" :class="techBizSum >= (techFullScoreSum + bizFullScoreSum) * 0.9 ? 'text-emerald-600' : 'text-orange-500'">{{ techBizSum.toFixed(1) }} <span class="text-xs text-slate-500 font-normal">/ {{ (techFullScoreSum + bizFullScoreSum).toFixed(0) }}</span></div>
                              </div>
                              <div class="bg-white p-3 rounded-lg border border-tech-primary/30 shadow-sm border-l-2 border-l-tech-primary">
                                 <div class="text-xs text-slate-600 mb-1">推荐报价区间 (最优胜率)</div>
                                 <div class="text-lg font-bold text-tech-primary font-mono" v-if="recommendedPriceRange.min > 0">
                                    {{ recommendedPriceRange.min.toFixed(1) }} - {{ recommendedPriceRange.max.toFixed(1) }} <span class="text-xs text-slate-500 font-normal">万</span>
                                 </div>
                                 <div class="text-sm text-slate-400" v-else>暂无数据</div>
                              </div>
                          </div>

                          <!-- Visual Bar -->
                          <div class="mb-6 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                             <div class="flex justify-between items-end mb-2">
                                <span class="text-xs text-slate-600 font-bold">报价区间定位</span>
                                <span class="text-xs text-tech-primary font-mono">{{ priceAnalysisText }}</span>
                             </div>
                             <div class="relative pt-2">
                                <div class="h-4 bg-slate-100 rounded-full relative border border-slate-200 overflow-hidden">
                                   <!-- 常规区间（最优报价区间：基准价的100%-103%） -->
                                   <div 
                                      v-if="optimalPriceRangePosition.width > 0"
                                      class="absolute top-0 bottom-0 bg-blue-500/10 border-x border-blue-500/30" 
                                      :style="{ left: `${optimalPriceRangePosition.left}%`, width: `${optimalPriceRangePosition.width}%` }"
                                      :title="`最优报价区间: ${recommendedPriceRange.min.toFixed(1)}-${recommendedPriceRange.max.toFixed(1)}万`"
                                   ></div>
                                   <!-- 基准价线（绿色竖线） -->
                                   <div 
                                      v-if="benchmarkPrice > 0"
                                      class="absolute top-0 bottom-0 w-0.5 bg-emerald-500 shadow-[0_0_10px_#22c55e] z-10" 
                                      :style="{ left: `${benchmarkPricePosition}%` }"
                                      :title="`基准价: ${(benchmarkPrice / 10000).toFixed(2)}万`"
                                   ></div>
                                   <!-- 当前报价位置（蓝色竖线） -->
                                   <div class="absolute top-[-6px] bottom-[-6px] w-1 bg-tech-primary shadow-[0_0_10px_rgba(37,99,235,0.6)] transition-all duration-300 z-20" :style="{ left: `${pricePercent}%` }"></div>
                                </div>
                                <div class="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                                   <span>0万</span>
                                   <span v-if="benchmarkPrice > 0" class="text-emerald-600">基准价: {{ (benchmarkPrice / 10000).toFixed(1) }}万</span>
                                   <span>MAX: {{ tenderInfo.maxPrice }}</span>
                                </div>
                             </div>
                          </div>

                          <!-- Historical Data Table (New) -->
                          <div>
                             <div class="flex items-center gap-2 mb-3">
                                <History :size="16" class="text-blue-400"/>
                                <h4 class="text-sm font-bold text-slate-900">历史中标折扣率参考依据</h4>
                                <span class="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">近半年同类项目</span>
                             </div>
                             <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                                <table class="w-full text-xs text-left text-slate-700">
                                   <thead class="bg-slate-50 text-slate-600 font-medium">
                                      <tr>
                                         <th class="p-3">项目名称</th>
                                         <th class="p-3 text-right">预算/限价</th>
                                         <th class="p-3 text-right">中标价</th>
                                         <th class="p-3 text-right">折扣率</th>
                                         <th class="p-3 text-right">时间</th>
                                      </tr>
                                   </thead>
                                   <tbody class="divide-y divide-slate-100">
                                      <tr v-for="item in historicalQuoteData" :key="item.name" class="hover:bg-slate-50">
                                         <td class="p-3 truncate max-w-[200px]" :title="item.name">{{ item.name }}</td>
                                         <td class="p-3 text-right font-mono">{{ item.maxPrice }}万</td>
                                         <td class="p-3 text-right font-mono">{{ item.bidPrice }}万</td>
                                         <td class="p-3 text-right font-bold text-blue-500">{{ item.rate }}%</td>
                                         <td class="p-3 text-right text-slate-500">{{ item.date }}</td>
                                      </tr>
                                   </tbody>
                                </table>
                             </div>
                          </div>
                      </Card>
                   </div>
                </div>
            </div>

            <!-- TECH BIZ LIST (Separated) -->
            <div v-if="hasBidFile && (isLegacyProject || moduleProgress.BID_OCR?.status === 'completed') && (!moduleProgress.SCORE || isLegacyProject || moduleProgress.SCORE.status === 'completed') && scoreSubTab === 'TECH_BIZ_EVAL'" class="animate-fadeIn space-y-6">
               
               <div v-if="tenderInfo.evaluationMethod === 'LOWEST_PRICE'" class="bg-orange-50 border border-orange-200 p-4 rounded-lg flex items-center gap-3">
                  <Info :size="20" class="text-orange-500"/>
                  <div class="text-sm text-orange-700">
                     <span class="font-bold">提示：</span> 本项目为<span class="font-bold underline mx-1">最低评标价法</span>，技术与商务指标仅作为合规性通过条件（合格/不合格），不计入综合总分。以下评分仅供内部质量评估参考。
                  </div>
               </div>

               <!-- Tech Section -->
               <div>
                   <div class="flex items-center justify-between mb-4 p-3 bg-white rounded-lg border border-slate-200 shadow-sm">
                      <div class="flex items-center gap-2">
                          <div class="p-1.5 rounded bg-tech-primary/20 text-tech-primary"><Cpu :size="18"/></div>
                          <div>
                              <h3 class="font-bold text-slate-900 text-sm">技术标评分</h3>
                              <div class="text-[10px] text-slate-500">{{ techItems.length }} 个评分项</div>
                          </div>
                      </div>
                      <div class="text-right">
                          <div class="text-[10px] text-slate-500 uppercase">得分小计</div>
                          <div class="flex items-baseline justify-end gap-1">
                              <span class="text-xl font-bold font-mono" :class="techMyScoreSum < techFullScoreSum ? 'text-orange-500' : 'text-emerald-600'">{{ techMyScoreSum }}</span>
                              <span class="text-xs text-slate-500">/ {{ techFullScoreSum }}</span>
                          </div>
                      </div>
                   </div>
                   <div class="space-y-3">
                       <div v-for="item in techItems" :key="item.id" class="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-tech-primary/40 hover:shadow-lg transition-all group">
                          <div class="p-4 flex gap-4">
                             <div class="shrink-0 w-16 flex flex-col items-center justify-center gap-2 pt-1">
                                <div class="relative w-12 h-12 rounded-lg flex flex-col items-center justify-center border bg-slate-50 transition-colors" :class="item.myScore < item.fullScore ? 'border-orange-300 text-orange-500' : 'border-emerald-300 text-emerald-600'">
                                   <div class="text-lg font-bold font-mono">{{ item.myScore }}</div><span class="text-[8px] text-slate-500">/{{ item.fullScore }}</span>
                                </div>
                             </div>
                             <div class="flex-1 min-w-0">
                                <div class="flex justify-between items-start mb-2">
                                   <h3 class="font-bold text-slate-900 text-sm flex items-center gap-2">
                                      {{ item.name }}
                                      <span class="text-[9px] px-1.5 py-0.5 rounded border" :class="item.isObjective ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-purple-50 text-purple-600 border-purple-200'">
                                         {{ item.isObjective ? '客观分' : '主观分' }}
                                      </span>
                                   </h3>
                                </div>
                                <div class="grid grid-cols-2 gap-4 text-xs">
                                   <!-- Left: Tender Requirement (Clickable) -->
                                   <div class="text-slate-600 bg-slate-50 p-2 rounded border border-slate-200 relative group/req cursor-pointer hover:bg-white transition-colors hover:border-tech-primary/30" @click.stop="locateDoc('TENDER', item.tenderPage)" title="点击跳转招标文件">
                                      <span class="text-slate-500 block mb-1 font-bold flex items-center gap-1">
                                         评分标准 
                                         <LocateFixed :size="10" class="opacity-0 group-hover/req:opacity-100 text-tech-primary transition-opacity"/>
                                      </span>
                                      <p class="whitespace-pre-wrap">{{ item.tenderRequirement }}</p>
                                   </div>
                                   <!-- Right: Bid Response (Clickable) -->
                                   <div class="relative pl-3 border-l border-slate-200 p-2 group/resp cursor-pointer hover:bg-white transition-colors rounded hover:border-tech-primary/30" @click.stop="locateDoc('BID', item.bidPage)" title="点击跳转投标文件">
                                      <span class="text-slate-500 block mb-1 font-bold flex items-center gap-1">
                                         AI 分析
                                         <LocateFixed :size="10" class="opacity-0 group-hover/resp:opacity-100 text-tech-primary transition-opacity"/>
                                      </span>
                                      <p class="whitespace-pre-wrap" :class="item.myScore < item.fullScore ? 'text-orange-600' : 'text-slate-700'">{{ item.analysisReason }}</p>
                                   </div>
                                </div>
                             </div>
                          </div>
                       </div>
                   </div>
               </div>

               <!-- Biz Section -->
               <div>
                   <div class="flex items-center justify-between mb-4 p-3 bg-white rounded-lg border border-slate-200 shadow-sm">
                      <div class="flex items-center gap-2">
                          <div class="p-1.5 rounded bg-tech-secondary/20 text-tech-secondary"><Briefcase :size="18"/></div>
                          <div>
                              <h3 class="font-bold text-slate-900 text-sm">商务标评分</h3>
                              <div class="text-[10px] text-slate-500">{{ bizItems.length }} 个评分项</div>
                          </div>
                      </div>
                      <div class="text-right">
                          <div class="text-[10px] text-slate-500 uppercase">得分小计</div>
                          <div class="flex items-baseline justify-end gap-1">
                              <span class="text-xl font-bold font-mono" :class="bizMyScoreSum < bizFullScoreSum ? 'text-orange-500' : 'text-emerald-600'">{{ bizMyScoreSum }}</span>
                              <span class="text-xs text-slate-500">/ {{ bizFullScoreSum }}</span>
                          </div>
                      </div>
                   </div>
                   <div class="space-y-3">
                       <div v-for="item in bizItems" :key="item.id" class="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-tech-primary/40 hover:shadow-lg transition-all group">
                          <div class="p-4 flex gap-4">
                             <div class="shrink-0 w-16 flex flex-col items-center justify-center gap-2 pt-1">
                                <div class="relative w-12 h-12 rounded-lg flex flex-col items-center justify-center border bg-slate-50 transition-colors" :class="item.myScore < item.fullScore ? 'border-orange-300 text-orange-500' : 'border-emerald-300 text-emerald-600'">
                                   <div class="text-lg font-bold font-mono">{{ item.myScore }}</div><span class="text-[8px] text-slate-500">/{{ item.fullScore }}</span>
                                </div>
                             </div>
                             <div class="flex-1 min-w-0">
                                <div class="flex justify-between items-start mb-2">
                                   <h3 class="font-bold text-slate-900 text-sm flex items-center gap-2">
                                      {{ item.name }}
                                      <span class="text-[9px] px-1.5 py-0.5 rounded border" :class="item.isObjective ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-purple-50 text-purple-600 border-purple-200'">
                                         {{ item.isObjective ? '客观分' : '主观分' }}
                                      </span>
                                   </h3>
                                </div>
                                <div class="grid grid-cols-2 gap-4 text-xs">
                                   <!-- Left: Tender Requirement -->
                                   <div class="text-slate-600 bg-slate-50 p-2 rounded border border-slate-200 relative group/req cursor-pointer hover:bg-white transition-colors hover:border-tech-primary/30" @click.stop="locateDoc('TENDER', item.tenderPage)" title="点击跳转招标文件">
                                      <span class="text-slate-500 block mb-1 font-bold flex items-center gap-1">
                                         评分标准
                                         <LocateFixed :size="10" class="opacity-0 group-hover/req:opacity-100 text-tech-primary transition-opacity"/>
                                      </span>
                                      <p class="whitespace-pre-wrap">{{ item.tenderRequirement }}</p>
                                   </div>
                                   <!-- Right: Bid Response -->
                                   <div class="relative pl-3 border-l border-slate-200 p-2 group/resp cursor-pointer hover:bg-white transition-colors rounded hover:border-tech-primary/30" @click.stop="locateDoc('BID', item.bidPage)" title="点击跳转投标文件">
                                      <span class="text-slate-500 block mb-1 font-bold flex items-center gap-1">
                                         AI 分析
                                         <LocateFixed :size="10" class="opacity-0 group-hover/resp:opacity-100 text-tech-primary transition-opacity"/>
                                      </span>
                                      <p class="whitespace-pre-wrap" :class="item.myScore < item.fullScore ? 'text-orange-600' : 'text-slate-700'">{{ item.analysisReason }}</p>
                                   </div>
                                </div>
                             </div>
                          </div>
                       </div>
                   </div>
               </div>
            </div>
         </div>

         <!-- 4. PARSING VIEW (Expanded Lists) -->
         <div v-if="activeSubView === 'PARSING'" class="space-y-6 max-w-5xl mx-auto text-slate-900">
            <!-- OCR进度条 -->
            <Card v-if="moduleProgress.TENDER_OCR && moduleProgress.TENDER_OCR.status !== 'completed'" className="bg-indigo-50 border-indigo-200">
               <div class="flex items-center gap-4">
                  <Loader2 :size="20" class="text-indigo-600 animate-spin shrink-0" />
                  <div class="flex-1">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-bold text-indigo-900">招标文件OCR解析中...</span>
                        <span class="text-xs font-mono text-indigo-600">{{ Math.round(moduleProgress.TENDER_OCR.progress) }}%</span>
                     </div>
                     <div class="w-full bg-indigo-200 rounded-full h-2 overflow-hidden">
                        <div class="h-full bg-indigo-500 transition-all duration-300 rounded-full" :style="{ width: `${moduleProgress.TENDER_OCR.progress}%` }"></div>
                     </div>
                  </div>
               </div>
            </Card>
            
            <!-- 解析进度条 -->
            <Card v-if="moduleProgress.TENDER_OCR?.status === 'completed' && moduleProgress.PARSING && moduleProgress.PARSING.status !== 'completed'" className="bg-blue-50 border-blue-200">
               <div class="flex items-center gap-4">
                  <Loader2 :size="20" class="text-blue-600 animate-spin shrink-0" />
                  <div class="flex-1">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-bold text-blue-900">招标文件解析中...</span>
                        <span class="text-xs font-mono text-blue-600">{{ Math.round(moduleProgress.PARSING.progress) }}%</span>
                     </div>
                     <div class="w-full bg-blue-200 rounded-full h-2 overflow-hidden">
                        <div class="h-full bg-blue-500 transition-all duration-300 rounded-full" :style="{ width: `${moduleProgress.PARSING.progress}%` }"></div>
                     </div>
                  </div>
               </div>
            </Card>
            
             <!-- 如果OCR和解析都已完成，显示内容 -->
             <!-- Section 1: Basic -->
            <Card v-if="(isLegacyProject || moduleProgress.TENDER_OCR?.status === 'completed') && (!moduleProgress.PARSING || isLegacyProject || moduleProgress.PARSING.status === 'completed')" className="bg-white border border-slate-200 shadow-sm">
               <div class="p-4 border-b border-slate-200 flex items-center gap-2"><Info :size="16" class="text-tech-primary"/><h3 class="font-bold text-slate-900">项目基础要素</h3></div>
               <div class="p-4 grid grid-cols-4 gap-6">
                  <div class="space-y-1"><div class="text-xs text-slate-500">最高投标限价</div><div class="font-mono text-slate-900 text-lg font-bold">{{ tenderInfo.maxPrice || '-' }}</div></div>
                  <div class="space-y-1"><div class="text-xs text-slate-500">投标保证金</div><div class="font-mono text-slate-900 text-lg font-bold">{{ tenderInfo.bidSecurity || '-' }}</div></div>
                  <div class="space-y-1"><div class="text-xs text-slate-500">合同履行期限</div><div class="font-mono text-slate-900 text-lg font-bold">{{ tenderInfo.contractPeriod || '-' }}</div></div>
                   <div class="space-y-1">
                      <div class="text-xs text-slate-500">评标方法</div>
                     <div class="font-mono text-lg font-bold" :class="tenderInfo.evaluationMethod === 'COMPREHENSIVE' ? 'text-tech-secondary' : 'text-orange-500'">
                         {{ tenderInfo.evaluationMethod === 'COMPREHENSIVE' ? '综合评分法' : '最低评标价法' }}
                      </div>
                   </div>
                </div>
             </Card>

             <!-- Section 2: Format Requirements (NEW) -->
            <Card v-if="(isLegacyProject || moduleProgress.TENDER_OCR?.status === 'completed') && (!moduleProgress.PARSING || isLegacyProject || moduleProgress.PARSING.status === 'completed')" className="bg-white border border-slate-200 shadow-sm">
               <div class="p-4 border-b border-slate-200 flex items-center justify-between">
                  <div class="flex items-center gap-2"><Type :size="16" class="text-purple-500"/><h3 class="font-bold text-slate-900">投标文件格式要求 ({{ tenderInfo.bidFormatRequirements?.length || 0 }}条)</h3></div>
                </div>
                <div class="divide-y divide-slate-100 max-h-[500px] overflow-y-auto custom-scrollbar">
                   <div v-for="f in tenderInfo.bidFormatRequirements" :key="f.id" class="p-4 flex gap-4 hover:bg-slate-50 transition-colors cursor-pointer" @click="locateDoc('TENDER', f.page)">
                      <div class="text-xs font-mono text-slate-500 mt-0.5 whitespace-nowrap min-w-[80px]">{{ f.id }} / P.{{ f.page }}</div>
                      <div class="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{{ f.content }}</div>
                   </div>
                </div>
             </Card>

            <!-- Section 3: Qualifications -->
            <Card v-if="(isLegacyProject || moduleProgress.TENDER_OCR?.status === 'completed') && (!moduleProgress.PARSING || isLegacyProject || moduleProgress.PARSING.status === 'completed')" className="bg-white border border-slate-200 shadow-sm">
               <div class="p-4 border-b border-slate-200 flex items-center justify-between">
                  <div class="flex items-center gap-2"><ShieldCheck :size="16" class="text-tech-secondary"/><h3 class="font-bold text-slate-900">投标人资格要求 ({{ tenderInfo.qualifications.length }}条)</h3></div>
                </div>
               <div class="divide-y divide-slate-100 max-h-[500px] overflow-y-auto custom-scrollbar">
                  <div v-for="q in tenderInfo.qualifications" :key="q.id" class="p-4 flex gap-4 hover:bg-slate-50 transition-colors cursor-pointer" @click="locateDoc('TENDER', q.page)">
                     <div class="text-xs font-mono text-slate-500 mt-0.5 whitespace-nowrap min-w-[80px]">{{ q.id }} / P.{{ q.page }}</div>
                     <div class="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{{ q.content }}</div>
                   </div>
                </div>
             </Card>

             <!-- Section 4: Compliance Review (Grouped) -->
            <Card v-if="(isLegacyProject || moduleProgress.TENDER_OCR?.status === 'completed') && (!moduleProgress.PARSING || isLegacyProject || moduleProgress.PARSING.status === 'completed')" className="bg-white border border-slate-200 shadow-sm">
               <div class="p-4 border-b border-slate-200 flex items-center justify-between">
                   <div class="flex items-center gap-2"><FileCheck :size="16" class="text-orange-500"/><h3 class="font-bold text-slate-900">符合性审查 ({{ complianceList.length }}条)</h3></div>
                   
                   <div class="flex gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                      <button @click="parsingComplianceTab = 'ALL'" class="px-2 py-1 text-[10px] rounded transition-all" :class="parsingComplianceTab === 'ALL' ? 'bg-white text-slate-900 font-bold shadow-sm' : 'text-slate-600 hover:text-slate-900'">全部</button>
                      <button @click="parsingComplianceTab = 'SUBSTANTIVE'" class="px-2 py-1 text-[10px] rounded transition-all" :class="parsingComplianceTab === 'SUBSTANTIVE' ? 'bg-orange-50 text-orange-600 font-bold border border-orange-200' : 'text-slate-600 hover:text-slate-900'">实质性条款</button>
                      <button @click="parsingComplianceTab = 'INVALID'" class="px-2 py-1 text-[10px] rounded transition-all" :class="parsingComplianceTab === 'INVALID' ? 'bg-red-50 text-red-600 font-bold border border-red-200' : 'text-slate-600 hover:text-slate-900'">无效条款</button>
                   </div>
                </div>
                <div class="divide-y divide-slate-100 max-h-[500px] overflow-y-auto custom-scrollbar">
                   <div v-for="item in visibleComplianceList" :key="item.id" class="p-4 flex gap-4 hover:bg-slate-50 transition-colors cursor-pointer group" @click="locateDoc('TENDER', item.page)">
                      <div class="text-xs font-mono text-slate-500 mt-0.5 whitespace-nowrap min-w-[80px]">{{ item.id }} / P.{{ item.page }}</div>
                      <div class="flex-1">
                         <div class="text-sm whitespace-pre-wrap leading-relaxed" :class="item.subType === 'SUBSTANTIVE' ? 'text-orange-700 font-semibold' : 'text-red-600'">{{ item.content }}</div>
                      </div>
                      <div class="shrink-0">
                         <span class="text-[10px] px-1.5 py-0.5 rounded border" :class="item.subType === 'SUBSTANTIVE' ? 'border-orange-200 text-orange-700 bg-orange-50' : 'border-red-200 text-red-600 bg-red-50'">{{ item.subType === 'SUBSTANTIVE' ? '实质性' : '无效条款' }}</span>
                      </div>
                   </div>
                </div>
             </Card>

             <!-- Section 5: Scoring Criteria (NEW - Linked to Calculator Data) -->
            <Card v-if="(isLegacyProject || moduleProgress.TENDER_OCR?.status === 'completed') && (!moduleProgress.PARSING || isLegacyProject || moduleProgress.PARSING.status === 'completed')" className="bg-white border border-slate-200 shadow-sm">
               <div class="p-4 border-b border-slate-200 flex items-center justify-between">
                  <div class="flex items-center gap-2"><BarChart3 :size="16" class="text-blue-500"/><h3 class="font-bold text-slate-900">评分标准 ({{ editableScoreDetails.length }}项)</h3></div>
                </div>
               <div class="divide-y divide-slate-100 max-h-[500px] overflow-y-auto custom-scrollbar">
                  <div v-for="s in editableScoreDetails" :key="s.id" class="p-4 flex gap-4 hover:bg-slate-50 transition-colors cursor-pointer" @click="locateDoc('TENDER', s.tenderPage)">
                     <div class="text-xs font-mono text-slate-500 mt-0.5 whitespace-nowrap min-w-[80px]">P.{{ s.tenderPage }}</div>
                     <div class="flex-1">
                        <div class="flex justify-between mb-1">
                           <span class="font-bold text-sm text-slate-900">{{ s.name }}</span>
                           <span class="text-xs font-mono text-blue-600 bg-blue-50 px-1.5 rounded border border-blue-200">{{ s.fullScore }}分</span>
                        </div>
                        <div class="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed">{{ s.tenderRequirement }}</div>
                     </div>
                  </div>
               </div>
            </Card>
         </div>

         <!-- 5. GUIDANCE VIEW (Detailed with Location - Refactored to Row Click) -->
         <div v-if="activeSubView === 'GUIDANCE'" class="space-y-6 max-w-5xl mx-auto">
            <!-- OCR进度条 -->
            <Card v-if="moduleProgress.TENDER_OCR && moduleProgress.TENDER_OCR.status !== 'completed'" className="bg-indigo-50 border-indigo-200">
               <div class="flex items-center gap-4">
                  <Loader2 :size="20" class="text-indigo-600 animate-spin shrink-0" />
                  <div class="flex-1">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-bold text-indigo-900">招标文件OCR解析中...</span>
                        <span class="text-xs font-mono text-indigo-600">{{ Math.round(moduleProgress.TENDER_OCR.progress) }}%</span>
                     </div>
                     <div class="w-full bg-indigo-200 rounded-full h-2 overflow-hidden">
                        <div class="h-full bg-indigo-500 transition-all duration-300 rounded-full" :style="{ width: `${moduleProgress.TENDER_OCR.progress}%` }"></div>
                     </div>
                  </div>
               </div>
            </Card>
            
            <!-- 编制指引进度条 -->
            <Card v-if="moduleProgress.TENDER_OCR?.status === 'completed' && moduleProgress.GUIDANCE && moduleProgress.GUIDANCE.status !== 'completed'" className="bg-purple-50 border-purple-200">
               <div class="flex items-center gap-4">
                  <Loader2 :size="20" class="text-purple-600 animate-spin shrink-0" />
                  <div class="flex-1">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-bold text-purple-900">编制指引生成中...</span>
                        <span class="text-xs font-mono text-purple-600">{{ Math.round(moduleProgress.GUIDANCE.progress) }}%</span>
                     </div>
                     <div class="w-full bg-purple-200 rounded-full h-2 overflow-hidden">
                        <div class="h-full bg-purple-500 transition-all duration-300 rounded-full" :style="{ width: `${moduleProgress.GUIDANCE.progress}%` }"></div>
                     </div>
                  </div>
               </div>
            </Card>
            
             <!-- 如果OCR和编制指引都已完成，显示内容 -->
             <div v-if="moduleProgress.TENDER_OCR?.status === 'completed' && (!moduleProgress.GUIDANCE || moduleProgress.GUIDANCE.status === 'completed')" class="flex justify-between items-center mb-2">
                <h2 class="text-lg font-bold text-slate-900">投标文件编制大纲 (基于招标文件自动生成)</h2>
                <button @click="exportGuidance" class="text-xs text-tech-primary border border-tech-primary/40 px-3 py-1 rounded hover:bg-tech-primary/10 bg-white shadow-sm">导出大纲</button>
             </div>
             <Card v-if="(isLegacyProject || moduleProgress.TENDER_OCR?.status === 'completed') && (!moduleProgress.GUIDANCE || isLegacyProject || moduleProgress.GUIDANCE.status === 'completed')" className="p-0 overflow-hidden">
                <div class="divide-y divide-white/5">
                   <!-- CHANGED: Whole row is clickable, button removed -->
                   <div v-for="item in bidRequirementList" 
                        :key="item.id" 
                        class="p-4 hover:bg-slate-50 transition-colors cursor-pointer group relative border-l-2 border-transparent hover:border-tech-primary/60"
                        @click="locateDoc('TENDER', item.page)"
                        title="点击查看招标文件原文"
                   >
                      <div class="flex items-start gap-4">
                         <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border border-slate-200 shrink-0 bg-slate-50 text-slate-600 mt-0.5 group-hover:bg-tech-primary/10 group-hover:text-tech-primary group-hover:border-tech-primary/50 transition-colors">
                            {{ item.id.split('-')[1] }}
                         </div>
                         <div class="flex-1">
                            <div class="flex items-center gap-2 mb-1">
                               <div class="text-sm font-bold text-slate-900 group-hover:text-tech-primary transition-colors">{{ item.title }}</div>
                               <span v-if="item.required" class="text-[10px] text-red-600 bg-red-50 px-1 rounded border border-red-200">必须提供</span>
                               <!-- Location Icon Indicator -->
                               <div class="ml-auto flex items-center gap-1 text-[10px] text-tech-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                  <LocateFixed :size="12"/> <span>P.{{ item.page }}</span>
                               </div>
                            </div>
                            <div class="text-xs text-slate-600 leading-relaxed">{{ item.content }}</div>
                         </div>
                      </div>
                   </div>
                </div>
             </Card>
         </div>

         <!-- 6. SIMILAR WASTE VIEW (Expanded 5 cases) -->
         <div v-if="activeSubView === 'SIMILAR_WASTE'" class="space-y-6 max-w-5xl mx-auto">
            <!-- OCR进度条 -->
            <Card v-if="moduleProgress.TENDER_OCR && moduleProgress.TENDER_OCR.status !== 'completed'" className="bg-indigo-50 border-indigo-200">
               <div class="flex items-center gap-4">
                  <Loader2 :size="20" class="text-indigo-600 animate-spin shrink-0" />
                  <div class="flex-1">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-bold text-indigo-900">招标文件OCR解析中...</span>
                        <span class="text-xs font-mono text-indigo-600">{{ Math.round(moduleProgress.TENDER_OCR.progress) }}%</span>
                     </div>
                     <div class="w-full bg-indigo-200 rounded-full h-2 overflow-hidden">
                        <div class="h-full bg-indigo-500 transition-all duration-300 rounded-full" :style="{ width: `${moduleProgress.TENDER_OCR.progress}%` }"></div>
                     </div>
                  </div>
               </div>
            </Card>
            
            <!-- 同类废标清单进度条 -->
            <Card v-if="moduleProgress.TENDER_OCR?.status === 'completed' && moduleProgress.SIMILAR_WASTE && moduleProgress.SIMILAR_WASTE.status !== 'completed'" className="bg-orange-50 border-orange-200">
               <div class="flex items-center gap-4">
                  <Loader2 :size="20" class="text-orange-600 animate-spin shrink-0" />
                  <div class="flex-1">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-bold text-orange-900">同类废标清单分析中...</span>
                        <span class="text-xs font-mono text-orange-600">{{ Math.round(moduleProgress.SIMILAR_WASTE.progress) }}%</span>
                     </div>
                     <div class="w-full bg-orange-200 rounded-full h-2 overflow-hidden">
                        <div class="h-full bg-orange-500 transition-all duration-300 rounded-full" :style="{ width: `${moduleProgress.SIMILAR_WASTE.progress}%` }"></div>
                     </div>
                  </div>
               </div>
            </Card>
            
             <!-- 如果OCR和同类废标清单都已完成，显示内容 -->
             <div v-if="(isLegacyProject || moduleProgress.TENDER_OCR?.status === 'completed') && (!moduleProgress.SIMILAR_WASTE || isLegacyProject || moduleProgress.SIMILAR_WASTE.status === 'completed')" class="grid grid-cols-1 gap-4">
                <Card v-for="c in similarWasteCases" :key="c.id" className="p-5 border-l-4 border-l-orange-500 hover:bg-white/5 transition-colors">
                   <div class="flex justify-between items-start mb-2">
                      <div class="font-bold text-white text-base">{{ c.projectName }}</div>
                      <div class="text-xs font-mono text-orange-400 bg-orange-400/10 px-2 py-0.5 rounded">相似度 {{ c.similarity }}%</div>
                   </div>
                   <div class="grid grid-cols-3 gap-4 text-xs text-slate-500 mb-3 border-b border-white/5 pb-3">
                      <div>地区：<span class="text-slate-300">{{ c.region }}</span></div>
                      <div>金额：<span class="text-slate-300">{{ c.amount }}</span></div>
                      <div>时间：<span class="text-slate-300">{{ c.date }}</span></div>
                   </div>
                   <div class="flex gap-2">
                      <div class="text-xs font-bold text-red-400 shrink-0 whitespace-nowrap">废标原因：</div>
                      <div class="text-xs text-slate-300 leading-relaxed">{{ c.reason }}</div>
                   </div>
                </Card>
             </div>
         </div>

         <!-- 7. CREDIT CHECK (Standardized 6 items) -->
         <div v-if="activeSubView === 'CREDIT'" class="space-y-6 max-w-5xl mx-auto text-slate-900">
            <!-- OCR进度条 -->
            <Card v-if="moduleProgress.TENDER_OCR && moduleProgress.TENDER_OCR.status !== 'completed'" className="bg-indigo-50 border-indigo-200">
               <div class="flex items-center gap-4">
                  <Loader2 :size="20" class="text-indigo-600 animate-spin shrink-0" />
                  <div class="flex-1">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-bold text-indigo-900">招标文件OCR解析中...</span>
                        <span class="text-xs font-mono text-indigo-600">{{ Math.round(moduleProgress.TENDER_OCR.progress) }}%</span>
                     </div>
                     <div class="w-full bg-indigo-200 rounded-full h-2 overflow-hidden">
                        <div class="h-full bg-indigo-500 transition-all duration-300 rounded-full" :style="{ width: `${moduleProgress.TENDER_OCR.progress}%` }"></div>
                     </div>
                  </div>
               </div>
            </Card>
            
            <!-- 违法失信自筛进度条 -->
            <Card v-if="moduleProgress.TENDER_OCR?.status === 'completed' && moduleProgress.CREDIT && moduleProgress.CREDIT.status !== 'completed'" className="bg-green-50 border-green-200">
               <div class="flex items-center gap-4">
                  <Loader2 :size="20" class="text-green-600 animate-spin shrink-0" />
                  <div class="flex-1">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-bold text-green-900">违法失信自筛中...</span>
                        <span class="text-xs font-mono text-green-600">{{ Math.round(moduleProgress.CREDIT.progress) }}%</span>
                     </div>
                     <div class="w-full bg-green-200 rounded-full h-2 overflow-hidden">
                        <div class="h-full bg-green-500 transition-all duration-300 rounded-full" :style="{ width: `${moduleProgress.CREDIT.progress}%` }"></div>
                     </div>
                  </div>
               </div>
            </Card>
            
             <!-- 如果OCR和违法失信自筛都已完成，显示内容 -->
             <!-- Summary Header -->
             <div v-if="(isLegacyProject || moduleProgress.TENDER_OCR?.status === 'completed') && (!moduleProgress.CREDIT || isLegacyProject || moduleProgress.CREDIT.status === 'completed')" class="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-sm">
                 <div class="flex items-center gap-3">
                    <div class="p-2 bg-green-50 rounded-lg text-green-600 border border-green-200"><Scale :size="20"/></div>
                     <div>
                        <h3 class="font-bold text-slate-900 text-sm">企业信用风险自筛标准清单</h3>
                        <div class="text-xs text-slate-600">基于国家企业信用信息公示系统、中国政府采购网等 6 大权威数据源</div>
                     </div>
                 </div>
                 <div class="flex gap-4 text-xs">
                    <div class="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700">
                        检查项：<span class="text-slate-900 font-bold">6 项</span>
                     </div>
                    <div class="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700">
                        异常项：<span :class="creditRecords.filter(c => c.status !== 'PASS').length > 0 ? 'text-red-500 font-bold' : 'text-green-600 font-bold'">{{ creditRecords.filter(c => c.status !== 'PASS').length }} 项</span>
                     </div>
                 </div>
             </div>
             
             <div v-if="(isLegacyProject || moduleProgress.TENDER_OCR?.status === 'completed') && (!moduleProgress.CREDIT || isLegacyProject || moduleProgress.CREDIT.status === 'completed')" class="grid grid-cols-1 md:grid-cols-2 gap-4">
               <Card v-for="c in creditRecords" :key="c.id" className="p-5 flex flex-col justify-between h-full border transition-colors bg-white shadow-sm" :class="c.status !== 'PASS' ? 'border-red-200 hover:border-red-300 bg-red-50' : 'border-slate-200 hover:border-tech-primary/30'">
                   <div>
                      <div class="flex justify-between items-center mb-3">
                        <div class="font-bold text-slate-900 flex items-center gap-2">
                           <Scale :size="16" class="text-slate-500"/> {{ c.type }}
                         </div>
                        <div class="text-[10px] font-bold px-2 py-0.5 rounded" :class="c.status === 'PASS' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-600 border border-red-200'">{{ c.status === 'PASS' ? '正常' : '异常' }}</div>
                      </div>
                     <div class="text-xs text-slate-600">核查主体：<span class="text-slate-900">{{ c.entity }}</span></div>
                   </div>
                  <div class="mt-4 pt-3 border-t text-xs leading-relaxed" :class="c.status === 'PASS' ? 'border-slate-200 text-slate-600' : 'border-red-200 text-red-600'">
                      {{ c.detail }}
                   </div>
                </Card>
             </div>
         </div>

         <!-- 8. FINAL CHECK (Expanded 10+ items) -->
         <div v-if="activeSubView === 'FINAL_CHECK'" class="space-y-6 max-w-5xl mx-auto">
            <!-- 投标文件OCR进度条 -->
            <Card v-if="hasBidFile && moduleProgress.BID_OCR && moduleProgress.BID_OCR.status !== 'completed'" className="bg-indigo-50 border-indigo-200">
               <div class="flex items-center gap-4">
                  <Loader2 :size="20" class="text-indigo-600 animate-spin shrink-0" />
                  <div class="flex-1">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-bold text-indigo-900">投标文件OCR解析中...</span>
                        <span class="text-xs font-mono text-indigo-600">{{ Math.round(moduleProgress.BID_OCR.progress) }}%</span>
                     </div>
                     <div class="w-full bg-indigo-200 rounded-full h-2 overflow-hidden">
                        <div class="h-full bg-indigo-500 transition-all duration-300 rounded-full" :style="{ width: `${moduleProgress.BID_OCR.progress}%` }"></div>
                     </div>
                  </div>
               </div>
            </Card>
            
            <!-- 电子标前检查进度条 -->
            <Card v-if="hasBidFile && moduleProgress.BID_OCR?.status === 'completed' && moduleProgress.FINAL_CHECK && moduleProgress.FINAL_CHECK.status !== 'completed'" className="bg-purple-50 border-purple-200">
               <div class="flex items-center gap-4">
                  <Loader2 :size="20" class="text-purple-600 animate-spin shrink-0" />
                  <div class="flex-1">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-bold text-purple-900">电子标前检查中...</span>
                        <span class="text-xs font-mono text-purple-600">{{ Math.round(moduleProgress.FINAL_CHECK.progress) }}%</span>
                     </div>
                     <div class="w-full bg-purple-200 rounded-full h-2 overflow-hidden">
                        <div class="h-full bg-purple-500 transition-all duration-300 rounded-full" :style="{ width: `${moduleProgress.FINAL_CHECK.progress}%` }"></div>
                     </div>
                  </div>
               </div>
            </Card>
            
            <!-- 投标文件上传提示 -->
            <Card v-if="!hasBidFile" className="bg-orange-50 border-orange-200">
               <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                     <UploadCloud :size="24" class="text-orange-600" />
                  </div>
                  <div class="flex-1">
                     <h3 class="text-lg font-bold text-orange-900 mb-2">需要上传投标文件</h3>
                     <p class="text-sm text-orange-700 mb-4">电子标前检查功能需要扫描投标文件内容，请先上传投标文件以启用此功能。</p>
                     <button @click="showBidFileUpload = true" class="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-bold transition-colors flex items-center gap-2">
                        <UploadCloud :size="16"/> 上传投标文件
                     </button>
                  </div>
               </div>
            </Card>
            
            <Card v-if="hasBidFile && (isLegacyProject || moduleProgress.BID_OCR?.status === 'completed') && (!moduleProgress.FINAL_CHECK || isLegacyProject || moduleProgress.FINAL_CHECK.status === 'completed')" className="bg-white border border-slate-200 shadow-sm">
               <div class="p-4 border-b border-slate-200 flex justify-between items-center">
                  <h3 class="font-bold text-slate-900">电子标前自检清单 ({{ preTenderChecks.length }}项)</h3>
                  <div class="text-xs text-slate-600">建议在封标前半小时再次执行</div>
               </div>
               <div class="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-50 border border-slate-200">
                  <div v-for="c in preTenderChecks" :key="c.id" class="bg-white p-4 flex items-start gap-3 hover:bg-slate-50 transition-colors">
                      <div class="mt-0.5">
                         <CheckCircle2 v-if="c.status === 'pass'" :size="18" class="text-green-500"/>
                         <AlertTriangle v-else :size="18" class="text-orange-500"/>
                      </div>
                      <div>
                         <div class="text-sm font-bold text-slate-900">{{ c.item }}</div>
                         <div class="text-xs text-slate-600 mt-1 leading-relaxed">{{ c.detail }}</div>
                      </div>
                   </div>
                </div>
             </Card>
         </div>
         
         <!-- Check (Collusion) - Unchanged -->
         <div v-if="activeSubView === 'CHECK'" class="space-y-6 max-w-5xl mx-auto">
            <!-- 投标文件OCR进度条 -->
            <Card v-if="hasBidFile && moduleProgress.BID_OCR && moduleProgress.BID_OCR.status !== 'completed'" className="bg-indigo-50 border-indigo-200">
               <div class="flex items-center gap-4">
                  <Loader2 :size="20" class="text-indigo-600 animate-spin shrink-0" />
                  <div class="flex-1">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-bold text-indigo-900">投标文件OCR解析中...</span>
                        <span class="text-xs font-mono text-indigo-600">{{ Math.round(moduleProgress.BID_OCR.progress) }}%</span>
                     </div>
                     <div class="w-full bg-indigo-200 rounded-full h-2 overflow-hidden">
                        <div class="h-full bg-indigo-500 transition-all duration-300 rounded-full" :style="{ width: `${moduleProgress.BID_OCR.progress}%` }"></div>
                     </div>
                  </div>
               </div>
            </Card>
            
            <!-- 围标探测器进度条 -->
            <Card v-if="hasBidFile && moduleProgress.BID_OCR?.status === 'completed' && moduleProgress.CHECK && moduleProgress.CHECK.status !== 'completed'" className="bg-blue-50 border-blue-200">
               <div class="flex items-center gap-4">
                  <Loader2 :size="20" class="text-blue-600 animate-spin shrink-0" />
                  <div class="flex-1">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-bold text-blue-900">围标探测器分析中...</span>
                        <span class="text-xs font-mono text-blue-600">{{ Math.round(moduleProgress.CHECK.progress) }}%</span>
                     </div>
                     <div class="w-full bg-blue-200 rounded-full h-2 overflow-hidden">
                        <div class="h-full bg-blue-500 transition-all duration-300 rounded-full" :style="{ width: `${moduleProgress.CHECK.progress}%` }"></div>
                     </div>
                  </div>
               </div>
            </Card>
            
            <!-- 投标文件上传提示 -->
            <Card v-if="!hasBidFile" className="bg-orange-50 border-orange-200">
               <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                     <UploadCloud :size="24" class="text-orange-600" />
                  </div>
                  <div class="flex-1">
                     <h3 class="text-lg font-bold text-orange-900 mb-2">需要上传投标文件</h3>
                     <p class="text-sm text-orange-700 mb-4">围标探测器功能需要扫描投标文件内容，请先上传投标文件以启用此功能。</p>
                     <button @click="showBidFileUpload = true" class="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-bold transition-colors flex items-center gap-2">
                        <UploadCloud :size="16"/> 上传投标文件
                     </button>
                  </div>
               </div>
            </Card>
            
            <div v-if="hasBidFile && (isLegacyProject || moduleProgress.BID_OCR?.status === 'completed') && (!moduleProgress.CHECK || isLegacyProject || moduleProgress.CHECK.status === 'completed')" class="space-y-3">
               <Card v-for="w in warnings" :key="w.type" className="p-4 border-red-500/30"><div class="text-red-400 font-bold">{{w.type}}</div><div class="text-xs text-slate-400">{{w.description}}</div><div class="mt-2 bg-black/20 p-2 font-mono text-[10px]">{{w.evidence}}</div></Card>
            </div>
         </div>

      </div>
    </div>

    <!-- RIGHT PANEL: DOC PREVIEWER (Updated logic for GUIDANCE and Price Strategy) -->
    <div 
      v-if="shouldShowDocPanel"
      class="shrink-0 border-l border-slate-200/80 bg-white/95 backdrop-blur-2xl flex flex-col z-20 shadow-2xl transition-all duration-300 overflow-hidden"
      :class="isDocPanelOpen ? 'w-[460px]' : 'w-0 border-l-0'"
    >
       <div v-if="activeSubView !== 'PARSING' && activeSubView !== 'GUIDANCE'" class="h-12 flex bg-white/80 border-b border-slate-200/80 p-1 gap-1 shrink-0 backdrop-blur-xl">
          <button @click="activeDocType = 'TENDER'" class="flex-1 rounded flex items-center justify-center gap-2 text-xs font-bold transition-all" :class="activeDocType === 'TENDER' ? 'bg-tech-primary/10 text-tech-primary shadow-[0_6px_18px_rgba(37,99,235,0.2)]' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'"><FileText :size="14"/> 招标文件</button>
          <button @click="activeDocType = 'BID'" class="flex-1 rounded flex items-center justify-center gap-2 text-xs font-bold transition-all" :class="activeDocType === 'BID' ? 'bg-emerald-500/10 text-emerald-600 shadow-[0_6px_18px_rgba(16,185,129,0.18)]' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'"><FileCheck :size="14"/> 投标文件</button>
       </div>
       <div v-else class="h-12 flex items-center justify-center bg-white/80 border-b border-slate-200/80 text-xs font-bold text-slate-600 shrink-0 backdrop-blur-xl"><FileText :size="14" class="mr-2 text-tech-primary"/> 招标文件预览</div>
       <div class="p-3 border-b border-slate-200/80 relative shrink-0 bg-white/90 backdrop-blur-xl">
         <Search :size="14" class="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400"/>
         <input type="text" placeholder="在文档中搜索..." class="w-full bg-white border border-slate-200 rounded-full pl-9 pr-4 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/20 transition-colors shadow-inner"/>
       </div>
       <div class="flex-1 overflow-y-auto custom-scrollbar bg-gradient-to-b from-white via-white to-slate-50 p-6 relative group" id="doc-viewer">
          <div class="bg-white/95 backdrop-blur-xl min-h-[1000px] w-full shadow-[0_30px_80px_rgba(15,23,42,0.08)] p-8 text-slate-800 relative transition-all duration-500 rounded-2xl border border-slate-200/80">
             <div class="absolute top-2 right-4 text-[10px] text-slate-500 font-mono">Page {{ currentPage }}</div>
             <div class="border-b border-slate-200 mb-6 pb-2">
               <h1 class="text-xl font-bold text-slate-900 text-center">{{ activeDocType === 'TENDER' || activeSubView === 'PARSING' || activeSubView === 'GUIDANCE' ? '招标文件' : '投标文件' }}</h1>
               <div class="text-[10px] text-center text-slate-500 mt-1">项目编号: {{ tenderInfo.projectName }}</div>
             </div>
             <div v-for="i in 20" :key="i" class="space-y-2 mb-6">
               <div class="h-2.5 bg-slate-100 rounded w-full"></div>
               <div class="h-2.5 bg-slate-100 rounded w-11/12"></div>
               <div class="h-2.5 bg-slate-100 rounded w-full"></div>
               <div class="h-2.5 bg-slate-100 rounded w-3/4"></div>
             </div>
             <div class="absolute left-4 right-4 bg-yellow-300/35 border border-yellow-400/70 transition-all duration-500 flex items-start justify-end px-2 py-1 z-10 rounded-md shadow" :style="{ top: `${highlightY}px`, height: '96px', opacity: showHighlight ? 1 : 0 }"><span class="bg-yellow-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">AI定位</span></div>
          </div>
       </div>
       <div class="h-10 border-t border-slate-200/80 bg-white/90 flex items-center justify-between px-4 shrink-0 backdrop-blur-xl">
         <button @click="currentPage > 1 && currentPage--" class="text-slate-500 hover:text-tech-primary transition-colors"><ChevronLeft :size="16"/></button>
         <span class="text-xs font-mono text-slate-600">Page {{ currentPage }} / 142</span>
         <button @click="currentPage++" class="text-slate-500 hover:text-tech-primary transition-colors"><ChevronRight :size="16"/></button>
       </div>
    </div>

    <!-- BID FILE UPLOAD MODAL -->
    <div v-if="showBidFileUpload" class="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fadeIn" @click.self="showBidFileUpload = false">
       <Card className="w-[500px] border border-tech-primary/30 shadow-2xl bg-white overflow-hidden">
          <div class="p-6">
             <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 rounded-full bg-tech-primary/10 flex items-center justify-center">
                   <UploadCloud :size="24" class="text-tech-primary" />
                </div>
                <h3 class="text-lg font-bold text-slate-900">上传投标文件</h3>
             </div>
             <p class="text-sm text-slate-600 mb-6">上传投标文件后，将启用编标后和投标前的所有功能模块。</p>
             
             <div 
                v-if="!selectedBidFile"
                class="border-2 border-dashed border-slate-300 rounded-lg p-8 bg-slate-50 hover:bg-slate-100 transition-all cursor-pointer text-center"
                @click="bidFileInput?.click()"
                @dragover.prevent
                @drop.prevent="handleBidFileDrop"
             >
                <UploadCloud :size="48" class="text-slate-400 mx-auto mb-3" />
                <p class="text-sm text-slate-600 mb-1">点击或拖拽上传投标文件</p>
                <p class="text-xs text-slate-500">支持 .pdf, .doc, .docx 格式</p>
             </div>
             <div v-else class="border-2 border-green-300 rounded-lg p-6 bg-green-50">
                <div class="flex items-center gap-3">
                   <FileText :size="32" class="text-green-600 shrink-0" />
                   <div class="flex-1 min-w-0">
                      <div class="text-sm font-bold text-slate-900 truncate">{{ selectedBidFile.name }}</div>
                      <div class="text-xs text-slate-600 mt-1">{{ (selectedBidFile.size / 1024 / 1024).toFixed(2) }} MB</div>
                   </div>
                   <button @click="clearBidFile" class="text-red-500 hover:text-red-600 text-sm">
                      <X :size="18" />
                   </button>
                </div>
             </div>
             <input ref="bidFileInput" type="file" @change="handleBidFileChange" accept=".pdf,.doc,.docx" class="hidden" />
             
             <div class="flex justify-end gap-3 mt-6">
                <button @click="clearBidFile(); showBidFileUpload = false;" class="px-4 py-2 text-slate-600 hover:text-slate-900 transition-colors text-sm">取消</button>
                <button @click="uploadBidFile" :disabled="!selectedBidFile" class="px-6 py-2 bg-tech-primary hover:bg-sky-400 text-white rounded-lg text-sm font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                   确认上传
                </button>
             </div>
          </div>
       </Card>
    </div>

    <!-- UNSAVED CHANGES MODAL -->
    <div v-if="showUnsavedModal" class="fixed inset-0 z-[100] flex items-center justify-center bg-black/30 backdrop-blur-sm animate-fadeIn">
       <Card className="w-[400px] border border-orange-200 shadow-2xl bg-white overflow-hidden" :noPadding="true">
          <div class="p-6 text-center">
             <div class="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center mx-auto mb-4 text-orange-500">
                <AlertTriangle :size="24"/>
             </div>
             <h3 class="text-lg font-bold text-slate-900 mb-2">您有未保存的报价策略</h3>
             <p class="text-sm text-slate-600">切换页面将导致当前的报价测算数据丢失，是否保存？</p>
          </div>
          <div class="flex border-t border-slate-200">
             <button @click="discardChanges" class="flex-1 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">不保存</button>
             <div class="w-px bg-slate-200"></div>
             <button @click="confirmSave" class="flex-1 py-3 text-sm font-bold text-tech-primary hover:bg-tech-primary/10 transition-colors">保存更改</button>
          </div>
       </Card>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, inject, watch, onBeforeUnmount } from 'vue';
import { 
  MOCK_PROJECT_DATA,
  DEFAULT_PROJECT_DATA,
  MOCK_BID_REQUIREMENTS_LIST,
  MOCK_PROJECTS // Import for syncing
} from '../constants.js';
import { ProjectStatus } from '../types.js'; // Import for status updates
import Card from '../components/Card.vue';
import { 
  ShieldAlert, Target, Fingerprint, Download, XCircle, LocateFixed, 
  BarChart3, CheckCircle2, FileText, Network, FileSearch, Wand2, Sparkles,
  Calculator, FileCheck, Search, ChevronLeft, ChevronRight, BrainCircuit, Activity,
  PanelRightClose, PanelRightOpen, ArrowRight, Info, Type, Link, RefreshCw, Copy, ShieldCheck, Coins, Cpu, Briefcase,
  TrendingUp, Database, History, Scale, SearchCheck, AlertTriangle, X, UploadCloud, Loader2
} from '../components/Icons.js';

const props = defineProps({
  projectId: String,
  activeSubView: String
});

const emit = defineEmits(['navigate']);
const showToast = inject('showToast');

// --- LOAD PROJECT DATA ---
const projectData = computed(() => {
  return MOCK_PROJECT_DATA[props.projectId] || DEFAULT_PROJECT_DATA;
});

// 使用 ref 来跟踪 bidFile 状态，确保响应式更新
const bidFileStatus = ref(null);

// Nested Data
const tenderInfo = computed(() => projectData.value.tenderInfo || {});
const riskIssues = computed(() => projectData.value.riskIssues || []);
const scoreDetails = computed(() => projectData.value.scoreDetails || []);
const hasBidFile = computed(() => !!bidFileStatus.value || !!projectData.value.bidFile);

// 创建一个响应式的进度状态，用于实时更新UI
const progressState = ref({});
let progressUpdateInterval = null;

watch(() => props.projectId, (newVal) => {
   if (progressUpdateInterval) {
      clearInterval(progressUpdateInterval);
      progressUpdateInterval = null;
   }
   if (newVal) {
      // 立即更新一次
      if (MOCK_PROJECT_DATA[newVal]?.moduleProgress) {
         progressState.value = JSON.parse(JSON.stringify(MOCK_PROJECT_DATA[newVal].moduleProgress));
      }
      // 设置轮询更新（每200ms检查一次）
      progressUpdateInterval = setInterval(() => {
         if (MOCK_PROJECT_DATA[newVal]?.moduleProgress) {
            const newProgress = JSON.parse(JSON.stringify(MOCK_PROJECT_DATA[newVal].moduleProgress));
            // 只有当进度发生变化时才更新
            if (JSON.stringify(newProgress) !== JSON.stringify(progressState.value)) {
               progressState.value = newProgress;
            }
         }
      }, 200);
   }
}, { immediate: true });

// 组件卸载时清理 interval
onBeforeUnmount(() => {
   if (progressUpdateInterval) {
      clearInterval(progressUpdateInterval);
      progressUpdateInterval = null;
   }
});

// 使用响应式的进度状态
const moduleProgress = computed(() => {
   // 优先使用 progressState，如果没有则使用 projectData
   if (Object.keys(progressState.value).length > 0) {
      return progressState.value;
   }
   return projectData.value.moduleProgress || {};
});

// 检查是否为旧项目（没有进度数据的项目）
const isLegacyProject = computed(() => {
   const progress = moduleProgress.value;
   return !progress || Object.keys(progress).length === 0;
});
// 检查编标前模块是否完成（招标文件OCR + 编标前模块）
const isPreBidComplete = computed(() => {
   const progress = moduleProgress.value;
   if (!progress || Object.keys(progress).length === 0) {
      // 如果没有进度数据，可能是旧项目，默认返回 true
      return true;
   }
   
   // 检查招标文件OCR和编标前模块是否都完成
   const preBidModules = ['TENDER_OCR', 'PARSING', 'GUIDANCE', 'CREDIT', 'SIMILAR_WASTE'];
   return preBidModules.every(key => {
      const module = progress[key];
      return module && module.status === 'completed';
   });
});

// 检查编标后模块是否完成（投标文件OCR + 编标后模块）
const isPostBidComplete = computed(() => {
   if (!hasBidFile.value) {
      return false; // 没有投标文件，编标后模块不可能完成
   }
   
   const progress = moduleProgress.value;
   if (!progress || Object.keys(progress).length === 0) {
      // 如果没有进度数据，可能是旧项目，默认返回 true
      return true;
   }
   
   // 检查投标文件OCR和编标后模块是否都完成
   const postBidModules = ['BID_OCR', 'RISK', 'SCORE', 'FINAL_CHECK', 'CHECK'];
   return postBidModules.every(key => {
      const module = progress[key];
      return module && module.status === 'completed';
   });
});

// 检查所有模块是否完成（包括OCR）
const isAnalysisComplete = computed(() => {
   // 如果项目数据中没有标记为完成，返回 false
   if (projectData.value.isAnalysisComplete === false) {
      return false;
   }
   
   // 检查是否有 moduleProgress
   const progress = moduleProgress.value;
   if (!progress || Object.keys(progress).length === 0) {
      // 如果没有进度数据，可能是旧项目，使用原来的逻辑
      return projectData.value.isAnalysisComplete !== false;
   }
   
   // 检查所有模块是否都完成
   const allModulesCompleted = Object.keys(progress).every(key => {
      const module = progress[key];
      return module && module.status === 'completed';
   });
   
   return allModulesCompleted;
});

// 检查当前模块是否需要投标文件
const requiresBidFile = computed(() => {
  // 编标后和投标前的模块需要投标文件
  return ['RISK', 'SCORE', 'FINAL_CHECK', 'CHECK'].includes(props.activeSubView);
});
const similarWasteCases = computed(() => projectData.value.similarWaste || []);
const creditRecords = computed(() => projectData.value.credit || []);
const preTenderChecks = computed(() => projectData.value.preTenderChecks || []);
const warnings = computed(() => projectData.value.collusionWarnings || []);
const historicalQuoteData = computed(() => projectData.value.historicalQuotes || []);
const bidRequirementList = computed(() => MOCK_BID_REQUIREMENTS_LIST);

// --- View Config ---
const currentModuleConfig = computed(() => {
   const map = {
      'OVERVIEW': { title: '智能诊断报告', shortTitle: '综述', desc: '项目整体健康度与风险概览', icon: Activity, color: 'text-white', bg: 'bg-white/10' },
      'RISK': { title: '废标排查仪', shortTitle: '废标分析', desc: '全量扫描招标文件合规性条款，自动判定通过与否', icon: ShieldAlert, color: 'text-red-500', bg: 'bg-red-500/10' },
      'SCORE': { title: '控分计算器', shortTitle: '得分预测', desc: '评分标准逐项模拟与失分归因，支持动态推演', icon: BarChart3, color: 'text-orange-500', bg: 'bg-orange-500/10' },
      'PARSING': { title: '招标文件解析', shortTitle: '解析', desc: '关键条款与评分点自动提取', icon: FileSearch, color: 'text-tech-primary', bg: 'bg-tech-primary/10' },
      'GUIDANCE': { title: '投标文件编制指引', shortTitle: '指引', desc: '基于招标要求的编制导航与内容生成', icon: Wand2, color: 'text-purple-500', bg: 'bg-purple-500/10' },
      'CHECK': { title: '围标探测器', shortTitle: '安防', desc: '机器码特征与文档属性审计', icon: Fingerprint, color: 'text-blue-500', bg: 'bg-blue-500/10' },
      'SIMILAR_WASTE': { title: '同类项目废标清单', shortTitle: '案例库', desc: '历史相似项目废标原因分析', icon: History, color: 'text-orange-400', bg: 'bg-orange-500/10' },
      'CREDIT': { title: '违法失信自筛', shortTitle: '征信', desc: '主体及关联企业信用风险排查', icon: Scale, color: 'text-green-400', bg: 'bg-green-500/10' },
      'FINAL_CHECK': { title: '电子标前检查', shortTitle: '自检', desc: '封标前文件完整性与合规性扫描', icon: SearchCheck, color: 'text-tech-secondary', bg: 'bg-purple-500/10' },
   };
   return map[props.activeSubView] || map['OVERVIEW'];
});

// Risk Logic with improved mapping
const riskTab = ref('QUALIFICATION'); 
const riskComplianceSubTab = ref('ALL'); // ALL, SUBSTANTIVE, INVALID
const showFailOnly = ref(false);
const showHistoryModal = ref(false);
const parsingComplianceTab = ref('ALL'); // ALL, SUBSTANTIVE, INVALID
const showBidFileUpload = ref(false);
const bidFileInput = ref(null);
const selectedBidFile = ref(null);

const checkResults = computed(() => {
   const process = (items, category, categoryLabel, subType) => {
      if (!items) return [];
      return items.map(rule => {
         // EXACT ID MATCHING FIRST, fallback to text match
         const issue = riskIssues.value.find(risk => 
            (risk.description && risk.description.includes(rule.id)) || 
            (risk.tenderRequirement && risk.tenderRequirement === rule.content)
         );
         
         // DETERMINE STATUS BASED ON SEVERITY
         let status = 'PASS';
         if (issue) {
             status = issue.severity === 'high' ? 'FAIL' : 'WARNING';
         }

         return {
            id: rule.id,
            content: rule.content,
            page: rule.page,
            status,
            category,
            categoryLabel,
            subType, // Added subType for filtering
            issueDetail: issue,
            requirementFull: rule.content,
            responseFull: issue?.bidResponse || '已提供相关响应内容，符合招标文件要求。',
            bidPage: issue ? (issue.pageRef?.page || issue.pageRef) : (rule.page + 50) 
         };
      });
   };

   const qualifications = process(tenderInfo.value.qualifications, 'QUALIFICATION', '资格条件', 'QUALIFICATION');
   const invalid = process(tenderInfo.value.invalidBidClauses, 'COMPLIANCE_INVALID', '无效条款', 'INVALID');
   const substantive = process(tenderInfo.value.substantiveRequirements, 'COMPLIANCE_SUBSTANTIVE', '实质条款', 'SUBSTANTIVE');

   // MERGE Invalid and Substantive into Compliance
   return { 
      qualifications, 
      compliance: [...substantive, ...invalid] 
   };
});

const visibleRiskList = computed(() => {
   let list = [];
   if (riskTab.value === 'QUALIFICATION') {
      list = checkResults.value.qualifications;
   } else {
      // Compliance Tab Logic
      list = checkResults.value.compliance;
      if (riskComplianceSubTab.value !== 'ALL') {
         list = list.filter(item => item.subType === riskComplianceSubTab.value);
      }
   }
   
   if (showFailOnly.value) return list.filter(item => item.status !== 'PASS');
   return list;
});

// Parsing View Compliance List Helper
const complianceList = computed(() => {
   const invalid = (tenderInfo.value.invalidBidClauses || []).map(i => ({...i, subType: 'INVALID'}));
   const substantive = (tenderInfo.value.substantiveRequirements || []).map(i => ({...i, subType: 'SUBSTANTIVE'}));
   return [...substantive, ...invalid];
});

const visibleComplianceList = computed(() => {
   if (parsingComplianceTab.value === 'ALL') return complianceList.value;
   return complianceList.value.filter(i => i.subType === parsingComplianceTab.value);
});

// --- Score Module (Split: Price Strategy & Tech/Biz) ---
const editableScoreDetails = ref([]);
const scoreSubTab = ref('PRICE_STRATEGY'); 
const priceInputs = ref({ cost: 0, margin: 10 }); 
const isPriceDirty = ref(false); // Track unsaved changes
const previewPriceScore = ref(0); // For calculator preview only

// Navigation Guard State
const showUnsavedModal = ref(false);
const pendingNavigation = ref(null);

const calcBidPrice = computed(() => {
   return priceInputs.value.cost * (1 + priceInputs.value.margin / 100);
});

const maxPriceVal = computed(() => parseFloat(tenderInfo.value.maxPrice || '0') * 10000);

// Split Items
const priceScoreItem = computed(() => editableScoreDetails.value.find(i => i.category === 'PRICE'));
const techItems = computed(() => editableScoreDetails.value.filter(i => i.category === 'TECHNICAL'));
const bizItems = computed(() => editableScoreDetails.value.filter(i => i.category === 'BUSINESS'));

const priceFullScore = computed(() => priceScoreItem.value?.fullScore || 0);
const priceScoreDisplay = computed(() => priceScoreItem.value?.myScore || 0);
const techBizSum = computed(() => {
   const t = techItems.value.reduce((acc, c) => acc + c.myScore, 0);
   const b = bizItems.value.reduce((acc, c) => acc + c.myScore, 0);
   return t + b;
});

const techFullScoreSum = computed(() => techItems.value.reduce((acc, c) => acc + c.fullScore, 0));
const techMyScoreSum = computed(() => parseFloat(techItems.value.reduce((acc, c) => acc + c.myScore, 0).toFixed(2)));
const bizFullScoreSum = computed(() => bizItems.value.reduce((acc, c) => acc + c.fullScore, 0));
const bizMyScoreSum = computed(() => parseFloat(bizItems.value.reduce((acc, c) => acc + c.myScore, 0).toFixed(2)));

// Visual % position relative to Max Price (Adjusted for visual scaling)
const pricePercent = computed(() => {
   if (!maxPriceVal.value) return 0;
   // We map 0-105% of max price to 0-100% of bar
   let p = (calcBidPrice.value / (maxPriceVal.value * 1.05)) * 100; 
   return Math.min(Math.max(p, 0), 100);
});

// 计算基准价：根据历史项目的折扣率，结合当前项目最高限价预估
// 公式：基准价 = 当前项目最高限价 × 历史平均折扣率（或最低折扣率）
const benchmarkPrice = computed(() => {
   if (!maxPriceVal.value) return 0;
   
   if (!historicalQuoteData.value || historicalQuoteData.value.length === 0) {
      // 如果没有历史数据，使用最高限价的95%作为默认基准价
      return maxPriceVal.value * 0.95;
   }
   
   // 计算历史项目的折扣率
   const discountRates = historicalQuoteData.value
      .filter(item => item.rate && item.rate > 0) // 确保有折扣率数据
      .map(item => item.rate / 100); // 转换为小数（例如95%转为0.95）
   
   if (discountRates.length === 0) {
      // 如果没有折扣率数据，使用默认95%
      return maxPriceVal.value * 0.95;
   }
   
   // 使用最低折扣率（最保守的估计，确保基准价不会太高）
   // 也可以使用平均折扣率：const avgDiscount = discountRates.reduce((a, b) => a + b, 0) / discountRates.length;
   const minDiscountRate = Math.min(...discountRates);
   
   // 基准价 = 当前项目最高限价 × 历史最低折扣率
   const benchmark = maxPriceVal.value * minDiscountRate;
   
   return benchmark;
});

// 计算推荐报价区间（基于基准价和历史数据）
const recommendedPriceRange = computed(() => {
   if (!benchmarkPrice.value || !maxPriceVal.value) return { min: 0, max: 0 };
   
   // 基于基准价，推荐一个略微高于基准价的范围（以获得接近满分的价格分）
   // 范围：基准价的 100% - 103%，确保价格分在 97% - 100% 之间
   const minPrice = benchmarkPrice.value;
   const maxPrice = Math.min(benchmarkPrice.value * 1.03, maxPriceVal.value);
   
   return {
      min: minPrice / 10000, // 转换为万元
      max: maxPrice / 10000
   };
});

// 计算报价区间定位中的常规区间位置（基于基准价和最高限价）
// 统一使用 maxPriceVal * 1.05 作为缩放基准，与 pricePercent 保持一致
const optimalPriceRangePosition = computed(() => {
   if (!benchmarkPrice.value || !maxPriceVal.value) return { left: 0, width: 0 };
   
   // 常规区间（最优报价区间）：基准价的 100% - 103%，确保价格分接近满分
   const rangeStart = benchmarkPrice.value; // 基准价（100%）
   const rangeEnd = Math.min(benchmarkPrice.value * 1.03, maxPriceVal.value); // 基准价的103%，但不超最高限价
   
   // 转换为百分比位置（基于0-105%的最高限价映射，与 pricePercent 保持一致）
   const scaleMax = maxPriceVal.value * 1.05;
   const leftPercent = (rangeStart / scaleMax) * 100;
   const widthPercent = ((rangeEnd - rangeStart) / scaleMax) * 100;
   
   return {
      left: Math.max(0, Math.min(leftPercent, 100)),
      width: Math.max(0, Math.min(widthPercent, 100 - leftPercent))
   };
});

// 计算基准价线的位置（统一使用相同的缩放基准）
const benchmarkPricePosition = computed(() => {
   if (!benchmarkPrice.value || !maxPriceVal.value) return 0;
   const scaleMax = maxPriceVal.value * 1.05;
   return Math.min((benchmarkPrice.value / scaleMax) * 100, 100);
});

// 计算目标总分（Top 1预测）：技术商务满分 + 价格满分 = 理论上可能达到的最高总分
const targetTop1Score = computed(() => {
   if (tenderInfo.value.evaluationMethod === 'LOWEST_PRICE') return 0;
   const techBizFullScore = techFullScoreSum.value + bizFullScoreSum.value;
   return parseFloat((techBizFullScore + priceFullScore.value).toFixed(1));
});

const priceAnalysisText = computed(() => {
   if (calcBidPrice.value > maxPriceVal.value) return '警告：报价已超过最高限价，将导致直接废标！';
   if (tenderInfo.value.evaluationMethod === 'LOWEST_PRICE') return '策略分析：最低评标价法下，需在保证不低于成本的前提下尽可能降低报价。';

   const ratio = calcBidPrice.value / maxPriceVal.value;
   const benchmarkRatio = benchmarkPrice.value ? (calcBidPrice.value / benchmarkPrice.value) : 1;
   
   if (ratio > 0.98) return '风险提示：报价过于接近限价，危险系数高。';
   if (benchmarkRatio <= 1.03 && benchmarkRatio >= 0.97) {
      return `策略分析：报价处于最优区间（基准价${benchmarkRatio <= 1 ? '以下' : '附近'}），价格分接近满分。`;
   }
   if (benchmarkRatio < 0.90) return '策略分析：报价远低于基准价，虽然价格分满分，但需注意被认定为低于成本价。';
   if (benchmarkRatio > 1.10) return '策略分析：报价明显高于基准价，价格分损失较大。';
   return '策略分析：当前报价处于常规区间。';
});

// Doc Panel Logic
const isDocPanelOpen = ref(false);
const activeDocType = ref('TENDER'); 
const currentPage = ref(1);
const highlightY = ref(150);
const showHighlight = ref(false);

const shouldShowDocPanel = computed(() => {
   if (['OVERVIEW', 'CREDIT', 'SIMILAR_WASTE', 'FINAL_CHECK'].includes(props.activeSubView)) return false;
   if (props.activeSubView === 'SCORE' && scoreSubTab.value === 'PRICE_STRATEGY') return false; // Disable for Price Strategy
   return true;
});

// Init Data
watch(() => props.projectId, (newVal) => {
   if (newVal) {
      const data = MOCK_PROJECT_DATA[newVal] || DEFAULT_PROJECT_DATA;
      editableScoreDetails.value = JSON.parse(JSON.stringify(data.scoreDetails || []));
      // 同步 bidFile 状态
      bidFileStatus.value = data.bidFile || null;
      
      const max = parseFloat(data.tenderInfo?.maxPrice || '0') * 10000;
      // Initialize with reasonable values
      priceInputs.value.cost = max * 0.86; 
      priceInputs.value.margin = 10;
      isPriceDirty.value = false;
      // Init preview score
      previewPriceScore.value = priceScoreItem.value?.myScore || 0;
   }
}, { immediate: true });

// Reactive Score Calculation (Updates Preview only)
watch(calcBidPrice, (newPrice) => {
   if (!priceScoreItem.value) return;
   
   // Logic Branching based on Evaluation Method
   if (tenderInfo.value.evaluationMethod === 'LOWEST_PRICE') {
      previewPriceScore.value = 0;
      return;
   }

   // Set dirty flag whenever calc price changes
   isPriceDirty.value = true;

   if (newPrice > maxPriceVal.value) {
      previewPriceScore.value = 0;
   } else if (newPrice <= 0) {
      previewPriceScore.value = 0;
   } else {
      // 标准计算公式：投标报价得分 = (基准价（最低价）/ 投标报价) × 价格分值
      const benchmark = benchmarkPrice.value; // 基准价（使用历史报价中的最低价）
      const priceScore = priceScoreItem.value.fullScore; // 价格分值
      
      let finalScore;
      // 如果报价 <= 基准价（最低价），则得满分
      if (newPrice <= benchmark) {
         finalScore = priceScore;
      } else {
         // 如果报价 > 基准价，按公式计算：得分 = (基准价 / 投标报价) × 价格分值
         finalScore = (benchmark / newPrice) * priceScore;
      }
      
      // 确保得分在0到满分之间
      finalScore = Math.min(finalScore, priceScore);
      finalScore = Math.max(0, finalScore);
      
      previewPriceScore.value = parseFloat(finalScore.toFixed(2));
   }
});

const savePriceStrategy = () => {
   if (!priceScoreItem.value) return;
   
   // 1. Update Local Item Logic (Analysis text, score)
   priceScoreItem.value.myScore = previewPriceScore.value;
   
   const benchmark = benchmarkPrice.value; // 基准价（使用历史报价中的最低价）
   const priceScore = priceScoreItem.value.fullScore; // 价格分值
   
   let isFatal = false;

   if (calcBidPrice.value > maxPriceVal.value) {
      priceScoreItem.value.analysisReason = "报价超过最高限价，自动判定为废标/0分。";
      isFatal = true;
   } else if (calcBidPrice.value <= 0) {
      priceScoreItem.value.analysisReason = "报价无效，得分0分。";
      isFatal = true;
   } else {
      // 使用标准公式计算：得分 = (基准价（最低价）/ 投标报价) × 价格分值
      let calculatedScore;
      if (calcBidPrice.value <= benchmark) {
         // 如果报价 <= 基准价（最低价），则得满分
         calculatedScore = priceScore;
      } else {
         // 如果报价 > 基准价，按公式计算
         calculatedScore = (benchmark / calcBidPrice.value) * priceScore;
      }
      const finalScore = Math.min(calculatedScore, priceScore); // 不超过满分
      
      const ratio = (calcBidPrice.value / benchmark) * 100; // 报价相对基准价的百分比
      
      if (calcBidPrice.value <= benchmark) {
         priceScoreItem.value.analysisReason = `报价≤基准价（最低价）(${(benchmark/10000).toFixed(2)}万)，得满分${priceScore}分`;
      } else {
         priceScoreItem.value.analysisReason = `报价高于基准价（最低价）(${(benchmark/10000).toFixed(2)}万)，按公式计算得分：(${(benchmark/10000).toFixed(2)}万 / ${(calcBidPrice.value/10000).toFixed(2)}万) × ${priceScore}分 = ${finalScore.toFixed(2)}分`;
      }
   }

   // 2. Persist to Global Detail Data (Snapshot)
   if (MOCK_PROJECT_DATA[props.projectId]) {
       MOCK_PROJECT_DATA[props.projectId].scoreDetails = JSON.parse(JSON.stringify(editableScoreDetails.value));
   }

   // 3. Persist to Global Summary List (For Workbench)
   const projectSummary = MOCK_PROJECTS.find(p => p.id === props.projectId);
   if (projectSummary) {
       // Recalculate total
       const newTotal = editableScoreDetails.value.reduce((acc, curr) => acc + curr.myScore, 0);
       projectSummary.scoreEstimate = parseFloat(newTotal.toFixed(1));

       if (isFatal) {
           projectSummary.wasteBidProb = 100.0;
           projectSummary.status = ProjectStatus.RISK_HIGH;
       } else {
           // Restore if it was high risk purely due to price (Mock logic: reset to base risk or 0)
           if (projectSummary.wasteBidProb === 100.0) projectSummary.wasteBidProb = 0.0;
           projectSummary.status = ProjectStatus.ANALYZING; // Or COMPLETED based on other logic
       }
   }

   isPriceDirty.value = false;
   showToast('策略已保存', '首页监控数据及详情页总分已同步更新');
};

// Navigation Guard
const safeNavigate = (target) => {
   if (isPriceDirty.value) {
      pendingNavigation.value = { type: 'NAVIGATE', payload: target };
      showUnsavedModal.value = true;
   } else {
      emit('navigate', target);
   }
};

const safeSwitchScoreTab = (tab) => {
    if (tab === scoreSubTab.value) return;
    if (isPriceDirty.value && scoreSubTab.value === 'PRICE_STRATEGY') {
        pendingNavigation.value = { type: 'TAB_SWITCH', payload: tab };
        showUnsavedModal.value = true;
    } else {
        scoreSubTab.value = tab;
    }
}

const confirmSave = () => {
   savePriceStrategy();
   showUnsavedModal.value = false;
   processPendingNavigation();
};

const discardChanges = () => {
   isPriceDirty.value = false; 
   showUnsavedModal.value = false;
   processPendingNavigation();
};

const processPendingNavigation = () => {
    if (!pendingNavigation.value) return;
    const { type, payload } = pendingNavigation.value;
    if (type === 'NAVIGATE') {
        emit('navigate', payload);
    } else if (type === 'TAB_SWITCH') {
        scoreSubTab.value = payload;
    }
    pendingNavigation.value = null;
}

const totalProjectScore = computed(() => {
    if (tenderInfo.value.evaluationMethod === 'LOWEST_PRICE') return 0;
    return editableScoreDetails.value.reduce((acc, curr) => acc + curr.myScore, 0);
});

const fullScoreSum = computed(() => {
    if (tenderInfo.value.evaluationMethod === 'LOWEST_PRICE') return 0;
    return editableScoreDetails.value.reduce((acc, curr) => acc + curr.fullScore, 0);
});

const clearBidFile = () => {
   selectedBidFile.value = null;
   if (bidFileInput.value) {
      bidFileInput.value.value = '';
   }
};

const handleBidFileChange = (e) => {
   const file = e.target.files?.[0];
   if (file && (file.name.endsWith('.pdf') || file.name.endsWith('.doc') || file.name.endsWith('.docx'))) {
      selectedBidFile.value = file;
   } else {
      selectedBidFile.value = null;
      showToast('文件格式错误', '请选择 .pdf, .doc 或 .docx 格式的文件', 'error');
   }
};

const handleBidFileDrop = (e) => {
   e.preventDefault();
   const file = e.dataTransfer.files?.[0];
   if (file && (file.name.endsWith('.pdf') || file.name.endsWith('.doc') || file.name.endsWith('.docx'))) {
      selectedBidFile.value = file;
      // 同时更新 input 元素，以便后续上传
      if (bidFileInput.value) {
         const dt = new DataTransfer();
         dt.items.add(file);
         bidFileInput.value.files = dt.files;
      }
   } else {
      showToast('文件格式错误', '请选择 .pdf, .doc 或 .docx 格式的文件', 'error');
   }
};

// 启动投标文件OCR和后续模块的进度更新
const startBidFileModulesProgress = (projectId) => {
   if (!MOCK_PROJECT_DATA[projectId]?.moduleProgress) return;
   
   // 初始化投标文件OCR和编标后模块的进度状态（如果还没有）
   if (!MOCK_PROJECT_DATA[projectId].moduleProgress.BID_OCR) {
      MOCK_PROJECT_DATA[projectId].moduleProgress.BID_OCR = { progress: 0, status: 'pending', name: '投标文件OCR解析' };
      MOCK_PROJECT_DATA[projectId].moduleProgress.RISK = { progress: 0, status: 'pending', name: '废标排查仪' };
      MOCK_PROJECT_DATA[projectId].moduleProgress.SCORE = { progress: 0, status: 'pending', name: '控分计算器' };
      MOCK_PROJECT_DATA[projectId].moduleProgress.FINAL_CHECK = { progress: 0, status: 'pending', name: '电子标前检查' };
      MOCK_PROJECT_DATA[projectId].moduleProgress.CHECK = { progress: 0, status: 'pending', name: '围标探测器' };
   }
   
   // 立即同步到响应式状态，确保 UI 能看到新添加的模块
   if (MOCK_PROJECT_DATA[projectId]?.moduleProgress) {
      progressState.value = JSON.parse(JSON.stringify(MOCK_PROJECT_DATA[projectId].moduleProgress));
   }
   
   const updateProgress = (module, progress) => {
      if (MOCK_PROJECT_DATA[projectId]?.moduleProgress?.[module]) {
         MOCK_PROJECT_DATA[projectId].moduleProgress[module].progress = progress;
         if (progress >= 100) {
            MOCK_PROJECT_DATA[projectId].moduleProgress[module].status = 'completed';
            const moduleName = MOCK_PROJECT_DATA[projectId].moduleProgress[module].name;
            showToast('模块完成', `${moduleName}已完成分析`, 'success');
            
            // 投标文件OCR完成后，启动编标后模块（并行）
            if (module === 'BID_OCR') {
               startPostBidModulesAfterUpload(projectId);
            }
         }
         // 立即同步到响应式状态，确保 UI 更新
         if (MOCK_PROJECT_DATA[projectId]?.moduleProgress) {
            progressState.value = JSON.parse(JSON.stringify(MOCK_PROJECT_DATA[projectId].moduleProgress));
         }
      }
   };
   
   // 1. 先启动投标文件OCR（3秒）
   if (MOCK_PROJECT_DATA[projectId].moduleProgress.BID_OCR) {
      MOCK_PROJECT_DATA[projectId].moduleProgress.BID_OCR.status = 'processing';
      progressState.value = JSON.parse(JSON.stringify(MOCK_PROJECT_DATA[projectId].moduleProgress));
      
      const bidOcrSteps = 20;
      const bidOcrDuration = 3000;
      const bidOcrStepDuration = bidOcrDuration / bidOcrSteps;
      for (let i = 0; i <= bidOcrSteps; i++) {
         setTimeout(() => {
            const progress = Math.min((i / bidOcrSteps) * 100, 100);
            updateProgress('BID_OCR', progress);
         }, i * bidOcrStepDuration);
      }
   }
};

// 启动编标后模块（上传投标文件后调用）
const startPostBidModulesAfterUpload = (projectId) => {
   const updateProgress = (module, progress) => {
      if (MOCK_PROJECT_DATA[projectId]?.moduleProgress?.[module]) {
         MOCK_PROJECT_DATA[projectId].moduleProgress[module].progress = progress;
         if (progress >= 100) {
            MOCK_PROJECT_DATA[projectId].moduleProgress[module].status = 'completed';
            const moduleName = MOCK_PROJECT_DATA[projectId].moduleProgress[module].name;
            showToast('模块完成', `${moduleName}已完成分析`, 'success');
         }
         // 立即同步到响应式状态
         if (MOCK_PROJECT_DATA[projectId]?.moduleProgress) {
            progressState.value = JSON.parse(JSON.stringify(MOCK_PROJECT_DATA[projectId].moduleProgress));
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
         progressState.value = JSON.parse(JSON.stringify(MOCK_PROJECT_DATA[projectId].moduleProgress));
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

const uploadBidFile = () => {
   const file = selectedBidFile.value;
   if (!file) return;
   
   // 保存投标文件到项目数据
   const bidFileData = {
      name: file.name,
      size: file.size,
      uploadTime: new Date().toISOString()
   };
   
   if (MOCK_PROJECT_DATA[props.projectId]) {
      const isNewProject = !!MOCK_PROJECT_DATA[props.projectId].moduleProgress;
      
      MOCK_PROJECT_DATA[props.projectId].bidFile = bidFileData;
      // 同时更新响应式状态，确保 UI 立即更新
      bidFileStatus.value = bidFileData;
      
      // 如果是新项目（有进度状态），启动编标后模块的进度更新
      if (isNewProject) {
         // 立即更新 progressState，确保 UI 能看到新添加的模块
         if (MOCK_PROJECT_DATA[props.projectId]?.moduleProgress) {
            progressState.value = JSON.parse(JSON.stringify(MOCK_PROJECT_DATA[props.projectId].moduleProgress));
         }
         // 延迟一点启动，确保 UI 先更新
         setTimeout(() => {
            startBidFileModulesProgress(props.projectId);
         }, 100);
         showToast('上传成功', '投标文件已上传，正在启动编标后模块分析...', 'success');
      } else {
         showToast('上传成功', '投标文件已上传，所有功能模块已启用', 'success');
      }
      
      clearBidFile();
      showBidFileUpload.value = false;
   }
};

const resetScores = () => {
   const data = MOCK_PROJECT_DATA[props.projectId] || DEFAULT_PROJECT_DATA;
   editableScoreDetails.value = JSON.parse(JSON.stringify(data.scoreDetails));
   showToast('已重置', '分数已恢复至 AI 初始预测值');
};

// --- Doc Viewer Functions ---
const toggleDocPanel = () => isDocPanelOpen.value = !isDocPanelOpen.value;

const locateDoc = (type, page) => {
   if (!isDocPanelOpen.value) {
      if (!shouldShowDocPanel.value) return; // Prevent opening in Price Strategy
      isDocPanelOpen.value = true;
   }
   activeDocType.value = type;
   currentPage.value = page || 1;
   highlightY.value = 150 + Math.random() * 300;
   showHighlight.value = false;
   setTimeout(() => showHighlight.value = true, 100);
   showToast('定位成功', `已跳转至${type === 'TENDER' ? '招标文件' : '投标文件'}第 ${page} 页`, 'success', 1000);
};

// Auto Panel logic
watch(() => props.activeSubView, (val) => {
   // Logic handled by computed `shouldShowDocPanel`, but also force update internal state if needed
   if (!shouldShowDocPanel.value) {
      isDocPanelOpen.value = false;
   } else {
      // 默认不自动展开，由用户手动点击展开
      // isDocPanelOpen.value = false;
      activeDocType.value = 'TENDER';
   }
}, { immediate: true });

// --- EXPORT FUNCTIONALITY ---
const generateHtmlContent = (type) => {
   let body = '';
   const title = `<h1>${tenderInfo.value.projectName} - ${currentModuleConfig.value.title}报告</h1>`;
   const meta = `<p>生成时间: ${new Date().toLocaleString()} | 生成人: 张三</p><hr/>`;
   
   let content = '';

   if (type === 'RISK' || type === 'OVERVIEW') {
       content += `<h2>废标风险与合规预警</h2><table style="width:100%;border-collapse:collapse;" border="1">
       <tr style="background:#eee;"><th>风险等级</th><th>问题描述</th><th>招标文件定位</th><th>优化建议</th></tr>`;
       const list = type === 'RISK' ? riskIssues.value : riskIssues.value.filter(i => i.severity === 'high');
       list.forEach(item => {
           const color = item.severity === 'high' ? 'red' : 'orange';
           content += `<tr>
             <td style="color:${color};font-weight:bold;">${item.severity === 'high' ? '致命废标' : '合规预警'}</td>
             <td><b>${item.title}</b><br/>${item.description}</td>
             <td>P.${item.pageRef?.page || '-'}</td>
             <td>${item.suggestion}</td>
           </tr>`;
       });
       content += '</table><br/>';
   }

   if (type === 'SCORE' || type === 'OVERVIEW') {
       content += `<h2>评分预测明细</h2><p>当前总分: ${totalProjectScore.value}</p><table style="width:100%;border-collapse:collapse;" border="1">
       <tr style="background:#eee;"><th>类别</th><th>评分项</th><th>满分</th><th>预测得分</th><th>扣分原因分析</th></tr>`;
       editableScoreDetails.value.forEach(item => {
           content += `<tr>
             <td>${item.category}</td>
             <td>${item.name}</td>
             <td>${item.fullScore}</td>
             <td>${item.myScore}</td>
             <td>${item.analysisReason}</td>
           </tr>`;
       });
       content += '</table><br/>';
   }

   if (type === 'CREDIT') {
       content += `<h2>企业信用风险核查</h2><table style="width:100%;border-collapse:collapse;" border="1">
       <tr style="background:#eee;"><th>检查项</th><th>状态</th><th>核查主体</th><th>详情</th></tr>`;
       creditRecords.value.forEach(item => {
           const color = item.status === 'PASS' ? 'green' : 'red';
           content += `<tr>
             <td>${item.type}</td>
             <td style="color:${color};font-weight:bold;">${item.status === 'PASS' ? '正常' : '异常'}</td>
             <td>${item.entity}</td>
             <td>${item.detail}</td>
           </tr>`;
       });
       content += '</table><br/>';
   }

   if (type === 'SIMILAR_WASTE') {
       content += `<h2>同类项目废标案例参考</h2><table style="width:100%;border-collapse:collapse;" border="1">
       <tr style="background:#eee;"><th>项目名称</th><th>相似度</th><th>废标原因</th></tr>`;
       similarWasteCases.value.forEach(item => {
           content += `<tr>
             <td>${item.projectName}</td>
             <td>${item.similarity}%</td>
             <td>${item.reason}</td>
           </tr>`;
       });
       content += '</table><br/>';
   }

   if (type === 'GUIDANCE') {
       content += `<h2>投标文件编制大纲</h2><table style="width:100%;border-collapse:collapse;" border="1">
       <tr style="background:#eee;"><th>章节</th><th>标题</th><th>内容要求</th><th>是否必须</th></tr>`;
       bidRequirementList.value.forEach(item => {
           content += `<tr>
             <td>${item.id}</td>
             <td>${item.title}</td>
             <td>${item.content}</td>
             <td>${item.required ? '是' : '否'}</td>
           </tr>`;
       });
       content += '</table><br/>';
   }
   
   if (type === 'FINAL_CHECK') {
       content += `<h2>电子标前自检清单</h2><table style="width:100%;border-collapse:collapse;" border="1">
       <tr style="background:#eee;"><th>检查项</th><th>状态</th><th>详情</th></tr>`;
       preTenderChecks.value.forEach(item => {
          content += `<tr><td>${item.item}</td><td>${item.status}</td><td>${item.detail}</td></tr>`;
       });
       content += '</table><br/>';
   }

   return `<html><head><style>body{font-family:'SimSun';}</style></head><body>${title}${meta}${content}</body></html>`;
};

const exportReport = () => {
   showToast('导出中...', '正在生成 .docx 文档', 'loading', 1000);
   try {
     const html = generateHtmlContent(props.activeSubView);
     
     if (window.htmlDocx && window.saveAs) {
        // Use html-docx-js to convert HTML string to Blob
        const converted = window.htmlDocx.asBlob(html);
        window.saveAs(converted, `${tenderInfo.value.projectName}_${currentModuleConfig.value.title}.docx`);
        showToast('导出成功', '文档已下载到本地', 'success');
     } else {
        // Fallback: Export as .doc (HTML) if library fails load
        const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${tenderInfo.value.projectName}_${currentModuleConfig.value.title}.doc`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('导出成功', '文档已下载 (兼容模式)', 'success');
     }
   } catch (e) {
     console.error(e);
     showToast('导出失败', '生成文档时发生错误', 'error');
   }
};

const exportGuidance = () => {
    // Force set view context for generation
    showToast('导出中...', '正在生成大纲文档', 'loading', 1000);
    const html = generateHtmlContent('GUIDANCE');
    if (window.htmlDocx && window.saveAs) {
        const converted = window.htmlDocx.asBlob(html);
        window.saveAs(converted, `${tenderInfo.value.projectName}_编制大纲.docx`);
    } else {
        const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${tenderInfo.value.projectName}_编制大纲.doc`;
        link.click();
    }
};

</script>
