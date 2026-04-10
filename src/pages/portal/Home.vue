<template>
  <div class="min-h-screen bg-white font-sans overflow-x-hidden">
    <Navbar />
    
    <!-- ====== 1. Hero 区 ====== -->
    <section class="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden section-light">
      <div class="absolute inset-0 bg-hero-mesh"></div>
      <div class="absolute inset-0 bg-dot-pattern opacity-40"></div>
      <div class="absolute top-20 right-[10%] w-[500px] h-[500px] bg-brandBlue/5 rounded-full blur-[120px]"></div>
      <div class="absolute bottom-10 left-[5%] w-[400px] h-[400px] bg-brandPurple/5 rounded-full blur-[100px]"></div>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div class="space-y-8 scroll-reveal">
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brandBlue-50 border border-brandBlue/10">
              <div class="w-2 h-2 rounded-full bg-brandBlue animate-pulse"></div>
              <span class="text-sm font-bold text-brandBlue">AI 智能投标决策系统</span>
            </div>

            <h1 class="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
              每一次投标
              <br/>
              都<span class="bg-gradient-to-r from-brandBlue via-brandPurple to-brandCyan bg-clip-text text-transparent">不容有失</span>
            </h1>

            <p class="text-xl text-slate-600 leading-relaxed max-w-xl">
              集<span class="text-slate-900 font-semibold">"合规体检、风险清洗、报价策略"</span>于一体的智能投标决策系统，让每一份标书都经得起检验
            </p>

            <div class="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                @click="handleFreeTrial"
                class="group relative px-8 py-4 bg-gradient-to-r from-brandBlue to-brandPurple rounded-2xl font-bold text-white shadow-lg shadow-brandBlue/25 hover:shadow-xl hover:shadow-brandBlue/30 hover:scale-105 transition-all duration-300 overflow-hidden"
              >
                <div class="absolute inset-0 bg-gradient-to-r from-brandPurple to-brandBlue opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span class="relative flex items-center justify-center gap-2">
                  <span>免费试用</span>
                  <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </button>

              <button 
                @click="handleShowVideo"
                class="group px-8 py-4 bg-white rounded-2xl font-bold text-slate-700 border border-slate-200 hover:border-brandBlue/30 hover:shadow-lg transition-all duration-300"
              >
                <span class="flex items-center justify-center gap-2">
                  <PlayCircle class="w-5 h-5 text-brandBlue" />
                  <span>查看演示</span>
                </span>
              </button>
            </div>

            <div class="flex items-center gap-6 pt-4 text-sm text-slate-500">
              <div class="flex items-center gap-2">
                <CheckCircle2 class="w-4 h-4 text-success" />
                <span>无需安装</span>
              </div>
              <div class="flex items-center gap-2">
                <CheckCircle2 class="w-4 h-4 text-success" />
                <span>数据安全</span>
              </div>
              <div class="flex items-center gap-2">
                <CheckCircle2 class="w-4 h-4 text-success" />
                <span>全天候在线支持</span>
              </div>
            </div>
          </div>

          <!-- 右侧 AI 分析仪表盘 -->
          <div class="relative hidden lg:block scroll-reveal">
            <div class="relative bg-gradient-to-br from-slate-900 via-[#0f1a3a] to-slate-900 rounded-3xl p-6 shadow-2xl overflow-hidden border border-slate-700/50">
              <!-- 背景扫描线动画 -->
              <div class="absolute inset-0 overflow-hidden pointer-events-none">
                <div class="ai-scan-line"></div>
                <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.08),transparent_60%)]"></div>
              </div>

              <!-- 顶栏 -->
              <div class="relative z-10 flex items-center justify-between mb-4">
                <div class="flex items-center gap-2.5">
                  <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-brandBlue to-brandCyan flex items-center justify-center shadow-lg shadow-brandBlue/30">
                    <Zap class="w-4.5 h-4.5 text-white" />
                  </div>
                  <div>
                    <div class="text-sm font-black text-white">AI 实时分析</div>
                    <div class="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                      <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      {{ scanSteps[currentScanFile] }}
                    </div>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <div class="px-2 py-0.5 bg-emerald-500/15 rounded border border-emerald-500/30 text-[10px] font-black text-emerald-400 tabular-nums">{{ scanProgress.toFixed(1) }}%</div>
                </div>
              </div>

              <!-- 进度条 -->
              <div class="relative z-10 w-full h-1 bg-slate-800 rounded-full mb-4 overflow-hidden">
                <div class="h-full bg-gradient-to-r from-brandBlue via-brandCyan to-brandPurple rounded-full transition-all duration-500 ease-out relative" :style="{ width: scanProgress + '%' }">
                  <div class="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-lg shadow-brandCyan/60"></div>
                </div>
              </div>

              <!-- 发现问题实时滚动 -->
              <div class="relative z-10 mb-4 bg-slate-800/60 rounded-xl border border-slate-700/50 overflow-hidden">
                <div class="px-3 py-2 border-b border-slate-700/50 flex items-center justify-between">
                  <span class="text-[10px] font-black text-slate-400 uppercase tracking-wider">实时发现</span>
                  <span class="text-[10px] font-bold text-slate-500 tabular-nums">{{ visibleFindings.length }}/{{ scanFindings.length }} 项</span>
                </div>
                <div class="max-h-[180px] overflow-hidden">
                  <TransitionGroup name="finding-list" tag="div" class="divide-y divide-slate-700/40">
                    <div
                      v-for="finding in visibleFindings"
                      :key="finding.id"
                      class="px-3 py-2 flex items-start gap-2.5 hover:bg-slate-700/20 transition-colors"
                    >
                      <div class="mt-0.5 flex-shrink-0">
                        <div
                          class="w-5 h-5 rounded-md flex items-center justify-center text-[10px]"
                          :class="{
                            'bg-red-500/20 text-red-400': finding.level === 'error',
                            'bg-amber-500/20 text-amber-400': finding.level === 'warn',
                            'bg-emerald-500/20 text-emerald-400': finding.level === 'pass',
                            'bg-brandBlue/20 text-brandCyan': finding.level === 'info'
                          }"
                        >
                          <AlertTriangle v-if="finding.level === 'error'" class="w-3 h-3" />
                          <AlertTriangle v-else-if="finding.level === 'warn'" class="w-3 h-3" />
                          <Check v-else-if="finding.level === 'pass'" class="w-3 h-3" />
                          <FileCheck v-else class="w-3 h-3" />
                        </div>
                      </div>
                      <div class="flex-1 min-w-0">
                        <div class="flex items-center gap-1.5 mb-0.5">
                          <span
                            class="text-[9px] font-black px-1.5 py-0.5 rounded"
                            :class="{
                              'bg-red-500/20 text-red-400': finding.level === 'error',
                              'bg-amber-500/20 text-amber-400': finding.level === 'warn',
                              'bg-emerald-500/20 text-emerald-400': finding.level === 'pass',
                              'bg-brandBlue/20 text-brandCyan': finding.level === 'info'
                            }"
                          >{{ finding.tag }}</span>
                          <span class="text-[10px] text-slate-500 tabular-nums">{{ finding.time }}</span>
                        </div>
                        <div class="text-xs text-slate-300 leading-snug truncate">{{ finding.text }}</div>
                      </div>
                    </div>
                  </TransitionGroup>
                </div>
              </div>

              <!-- 底部统计 -->
              <div class="relative z-10 grid grid-cols-4 gap-2">
                <div class="bg-slate-800/60 rounded-lg p-2 border border-slate-700/40 text-center group hover:border-red-500/40 transition-colors">
                  <div class="text-lg font-black text-red-400 tabular-nums">{{ scanCounts.error }}</div>
                  <div class="text-[9px] font-bold text-slate-500 group-hover:text-red-400/70 transition-colors">废标风险</div>
                </div>
                <div class="bg-slate-800/60 rounded-lg p-2 border border-slate-700/40 text-center group hover:border-amber-500/40 transition-colors">
                  <div class="text-lg font-black text-amber-400 tabular-nums">{{ scanCounts.warn }}</div>
                  <div class="text-[9px] font-bold text-slate-500 group-hover:text-amber-400/70 transition-colors">提分点</div>
                </div>
                <div class="bg-slate-800/60 rounded-lg p-2 border border-slate-700/40 text-center group hover:border-emerald-500/40 transition-colors">
                  <div class="text-lg font-black text-emerald-400 tabular-nums">{{ scanCounts.pass }}</div>
                  <div class="text-[9px] font-bold text-slate-500 group-hover:text-emerald-400/70 transition-colors">已通过</div>
                </div>
                <div class="bg-slate-800/60 rounded-lg p-2 border border-slate-700/40 text-center group hover:border-brandCyan/40 transition-colors">
                  <div class="text-lg font-black text-white tabular-nums">{{ scanScore }}</div>
                  <div class="text-[9px] font-bold text-slate-500 group-hover:text-brandCyan/70 transition-colors">评分</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ====== 2. 公司简介区 ====== -->
    <section class="relative py-24 section-alt overflow-hidden">
      <div class="absolute inset-0 bg-grid-pattern opacity-30"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 scroll-reveal">
          <div class="flex items-center justify-center gap-5 mb-8">
            <img src="/images/logo/logo.png" alt="中宏安科技" class="w-32 h-32 rounded-3xl shadow-lg object-contain" />
            <h2 class="text-3xl md:text-4xl font-black text-slate-900">
              北京中宏安科技发展有限公司
            </h2>
          </div>
          <p class="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            成立于2013年，专注于为咨询行业和政企客户提供<span class="text-brandBlue font-bold">业务场景AI智能体库、专业业务数据库、专业工具库、专业人才库</span>等产品矩阵的科技型企业，以数字化智能工具与数据服务助力客户在智能时代实现能力升级与价值增长。
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-white rounded-2xl p-8 border border-slate-200 text-center hover-lift scroll-reveal">
            <div class="text-5xl font-black bg-gradient-to-r from-brandBlue to-brandCyan bg-clip-text text-transparent mb-3">10+</div>
            <div class="text-lg font-bold text-slate-900 mb-1">年行业深耕</div>
            <div class="text-sm text-slate-500">深耕审计、财评、招投标领域</div>
          </div>
          <div class="bg-white rounded-2xl p-8 border border-slate-200 text-center hover-lift scroll-reveal">
            <div class="text-5xl font-black bg-gradient-to-r from-brandPurple to-brandBlue bg-clip-text text-transparent mb-3">1万+</div>
            <div class="text-lg font-bold text-slate-900 mb-1">服务客户</div>
            <div class="text-sm text-slate-500">覆盖政企、国企、会计师事务所</div>
          </div>
          <div class="bg-white rounded-2xl p-8 border border-slate-200 text-center hover-lift scroll-reveal">
            <div class="text-5xl font-black bg-gradient-to-r from-brandCyan to-brandBlue bg-clip-text text-transparent mb-3">24万+</div>
            <div class="text-lg font-bold text-slate-900 mb-1">项目数据</div>
            <div class="text-sm text-slate-500">海量行业数据沉淀与智能建模</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ====== 3. 权威背书区 ====== -->
    <section class="relative py-24 section-light overflow-hidden">
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 scroll-reveal">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brandBlue-50 border border-brandBlue/10 mb-4">
            <Award class="w-4 h-4 text-brandBlue" />
            <span class="text-sm font-bold text-brandBlue">权威背书</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">
            值得信赖的<span class="bg-gradient-to-r from-brandBlue to-brandPurple bg-clip-text text-transparent">合作伙伴</span>
          </h2>
          <p class="text-lg text-slate-600">多方权威认可，品质有保障</p>
        </div>
      </div>

      <!-- 无缝轮播 - 权威背书 -->
      <div class="marquee-wrapper mb-16" @mouseenter="pauseMarquee('endorsement')" @mouseleave="resumeMarquee('endorsement')">
        <div class="marquee-track endorsement-track">
          <div v-for="(endorsement, i) in [...endorsements, ...endorsements]" :key="'e' + i" class="marquee-card w-[380px] flex-shrink-0">
            <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-brandBlue/20 transition-all duration-300 h-full">
              <div class="flex items-center gap-4 mb-4">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br flex-shrink-0 flex items-center justify-center text-white font-black text-lg" :class="endorsement.avatarGradient">
                  {{ endorsement.name.charAt(0) }}
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-2">
                    <h4 class="font-black text-slate-900 truncate">{{ endorsement.name }}</h4>
                    <span class="px-2 py-0.5 bg-brandBlue-50 text-brandBlue text-[10px] font-bold rounded-full flex-shrink-0">{{ endorsement.tag }}</span>
                  </div>
                  <div class="text-xs text-slate-500 mt-0.5 truncate">{{ endorsement.title }}</div>
                </div>
              </div>
              <p class="text-sm text-slate-600 leading-relaxed italic line-clamp-3">"{{ endorsement.quote }}"</p>
            </div>
          </div>
        </div>
      </div>

    </section>

    <!-- ====== 4. 核心能力 Bento Box ====== -->
    <section class="relative py-24 section-alt overflow-hidden">
      <div class="absolute inset-0 bg-dot-pattern opacity-30"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 scroll-reveal">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brandBlue-50 border border-brandBlue/10 mb-4">
            <span class="text-sm font-bold text-brandBlue">核心能力</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">
            全流程智能投标
            <span class="bg-gradient-to-r from-brandBlue to-brandPurple bg-clip-text text-transparent">解决方案</span>
          </h2>
          <p class="text-lg text-slate-600">从标书解析到风险检测，从报价策略到合规审查，AI 全程护航</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div class="lg:col-span-2 lg:row-span-2 bg-white rounded-2xl p-8 border border-slate-200 hover-lift scroll-reveal">
            <div class="flex items-start justify-between mb-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-brandBlue to-brandPurple flex items-center justify-center shadow-lg shadow-brandBlue/20">
                <Shield class="w-7 h-7 text-white" />
              </div>
              <span class="px-3 py-1 bg-brandBlue-50 text-brandBlue text-xs font-bold rounded-full">核心功能</span>
            </div>
            <h3 class="text-2xl font-black text-slate-900 mb-3">智能标书体检</h3>
            <p class="text-slate-600 mb-5">AI 自动识别废标条款、合规性问题、评分风险点，3分钟完成全面扫描</p>
            <div class="space-y-3">
              <div v-for="feat in ['废标条款智能识别', '合规性自动审查', '评分优化建议']" :key="feat" class="flex items-center gap-3 text-sm text-slate-700">
                <div class="w-6 h-6 rounded-lg bg-success/10 flex items-center justify-center"><Check class="w-4 h-4 text-success" /></div>
                <span class="font-medium">{{ feat }}</span>
              </div>
            </div>
            <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span class="text-sm text-slate-500">平均检测时间</span>
              <span class="text-2xl font-black text-slate-900">3<span class="text-sm text-slate-500 ml-1">分钟</span></span>
            </div>
          </div>

          <div v-for="cap in capabilities" :key="cap.title" class="bg-white rounded-2xl p-6 border border-slate-200 hover-lift scroll-reveal">
            <div class="w-11 h-11 rounded-xl flex items-center justify-center mb-3 shadow-md" :class="cap.iconBg">
              <component :is="cap.icon" class="w-5 h-5 text-white" />
            </div>
            <h3 class="text-lg font-black text-slate-900 mb-2">{{ cap.title }}</h3>
            <p class="text-sm text-slate-600">{{ cap.desc }}</p>
            <div class="mt-3 text-xs font-bold" :class="cap.tagColor">{{ cap.tag }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ====== 5. 数据统计区 ====== -->
    <section ref="statsSection" class="relative py-20 overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900"></div>
      <ParticleCanvas
        :particle-count="50"
        color="rgba(96,165,250,0.4)"
        line-color="rgba(96,165,250,0.1)"
        :max-distance="140"
        :speed="0.25"
        :particle-size="1.5"
        :mouse-radius="180"
      />
      <div class="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 scroll-reveal">
          <div v-for="stat in statsWithCount" :key="stat.label" class="text-center group">
            <div class="text-4xl md:text-5xl font-black text-white mb-2">
              {{ stat.displayText }}
            </div>
            <div class="text-blue-200 text-sm font-bold">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ====== 6. 客户案例精选 ====== -->
    <section class="relative py-24 section-alt overflow-hidden">
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 scroll-reveal">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brandBlue-50 border border-brandBlue/10 mb-4">
            <span class="text-sm font-bold text-brandBlue">客户案例</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">
            他们都在使用
            <span class="bg-gradient-to-r from-brandPurple to-brandBlue bg-clip-text text-transparent">投标无忧</span>
          </h2>
        </div>
      </div>

      <!-- 无缝轮播 - 客户案例 -->
      <div class="marquee-wrapper mb-10" @mouseenter="pauseMarquee('case')" @mouseleave="resumeMarquee('case')">
        <div class="marquee-track case-track">
          <div v-for="(cs, i) in [...caseStudies, ...caseStudies]" :key="'c' + i" class="marquee-card w-[400px] flex-shrink-0">
            <div class="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-brandBlue/20 transition-all duration-300 h-full">
              <div class="w-full h-36 bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center relative overflow-hidden">
                <img :src="'/images/cases/case-' + ((i % 6) + 1) + '.png'" :alt="cs.company" class="w-full h-full object-cover" @error="($event.target as HTMLImageElement).style.display='none'" />
                <div class="absolute top-3 right-3 px-2.5 py-1 bg-white/90 backdrop-blur rounded-lg border border-slate-200/80 text-[11px] font-black text-success shadow-sm">
                  {{ cs.metric }}
                </div>
              </div>
              <div class="p-5">
                <div class="flex items-center gap-3 mb-3">
                  <div class="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" :class="cs.avatarBg">
                    {{ cs.company.charAt(0) }}
                  </div>
                  <div class="min-w-0">
                    <div class="font-bold text-slate-900 text-sm">{{ cs.name }}</div>
                    <div class="text-[11px] text-slate-500 truncate">{{ cs.company }}</div>
                  </div>
                </div>
                <p class="text-slate-600 text-sm leading-relaxed line-clamp-3">"{{ cs.quote }}"</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center scroll-reveal">
        <router-link
          to="/cases"
          class="inline-flex items-center gap-2 px-8 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 hover:border-brandBlue/30 hover:text-brandBlue hover:shadow-lg transition-all"
        >
          查看全部案例
          <ArrowRight class="w-4 h-4" />
        </router-link>
      </div>
    </section>

    <!-- ====== 7. 操作引导区 ====== -->
    <section class="relative py-24 section-light overflow-hidden">
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 scroll-reveal">
          <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">
            三步开始使用
          </h2>
          <p class="text-lg text-slate-600">简单三步，即刻体验 AI 投标体检</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div v-for="(step, idx) in steps" :key="step.title" class="relative text-center scroll-reveal">
            <div class="hidden md:block absolute top-16 left-[60%] w-[80%] border-t-2 border-dashed border-slate-200" v-if="idx < 2"></div>
            <div class="w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center shadow-lg" :class="step.bg">
              <component :is="step.icon" class="w-8 h-8 text-white" />
            </div>
            <div class="text-xs font-black text-brandBlue mb-2">STEP {{ idx + 1 }}</div>
            <h3 class="text-xl font-black text-slate-900 mb-2">{{ step.title }}</h3>
            <p class="text-sm text-slate-600">{{ step.desc }}</p>
          </div>
        </div>

        <div class="text-center scroll-reveal">
          <div class="inline-flex items-center gap-3 px-6 py-3 bg-brandBlue-50 rounded-xl border border-brandBlue/10">
            <Phone class="w-5 h-5 text-brandBlue" />
            <span class="text-sm font-bold text-slate-700">全程有专属顾问指导，如需帮助请联系</span>
            <span class="font-black text-brandBlue text-lg">400-031-3366 / 13263283881（周先生）</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ====== 8. 联系方式区 ====== -->
    <section class="relative py-24 section-alt overflow-hidden">
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 scroll-reveal">
          <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">
            随时联系我们
          </h2>
          <p class="text-lg text-slate-600">多种方式，快速对接</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div class="bg-white rounded-2xl p-6 border border-slate-200 text-center hover-lift scroll-reveal">
            <div class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-brandBlue to-brandPurple flex items-center justify-center shadow-md">
              <Phone class="w-7 h-7 text-white" />
            </div>
            <div class="text-sm text-slate-500 mb-1">咨询电话</div>
            <div class="text-xl font-black text-slate-900 font-mono">400-031-3366 / 13263283881</div>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-slate-200 text-center hover-lift scroll-reveal">
            <div class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-brandCyan to-brandBlue flex items-center justify-center shadow-md">
              <Smartphone class="w-7 h-7 text-white" />
            </div>
            <div class="text-sm text-slate-500 mb-1">联系人</div>
            <div class="text-sm font-bold text-slate-900">13263283881（周先生）</div>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-slate-200 text-center hover-lift scroll-reveal">
            <div class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-brandPurple to-brandBlue flex items-center justify-center shadow-md">
              <Mail class="w-7 h-7 text-white" />
            </div>
            <div class="text-sm text-slate-500 mb-1">商务邮箱</div>
            <div class="text-lg font-black text-slate-900">stevenzhou0321@163.com</div>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-slate-200 text-center hover-lift scroll-reveal">
            <div class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-success to-brandCyan flex items-center justify-center shadow-md">
              <MapPin class="w-7 h-7 text-white" />
            </div>
            <div class="text-sm text-slate-500 mb-1">公司总部</div>
            <div class="text-sm font-bold text-slate-900">北京市丰台区南苑路5号</div>
          </div>
        </div>

        <!-- 二维码区域 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto scroll-reveal">
          <div class="bg-white rounded-2xl p-6 border border-slate-200 text-center hover-lift">
            <img src="/images/qrcode/wechat-official.png" alt="微信公众号" class="w-40 h-40 mx-auto rounded-xl border border-slate-200 mb-4 object-contain bg-slate-50" />
            <div class="font-bold text-slate-900 mb-1">公司公众号</div>
            <div class="text-xs text-slate-500">扫码关注获取行业资讯</div>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-slate-200 text-center hover-lift">
            <img src="/images/qrcode/wechat-work.png" alt="企业微信" class="w-40 h-40 mx-auto rounded-xl border border-slate-200 mb-4 object-contain bg-slate-50" />
            <div class="font-bold text-slate-900 mb-1">企业微信</div>
            <div class="text-xs text-slate-500">扫码添加专属顾问</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ====== 9. CTA 底部号召 ====== -->
    <section class="relative py-24 overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-brandBlue via-brandPurple to-brandBlue"></div>
      <div class="absolute inset-0 bg-dot-pattern opacity-10"></div>
      <ParticleCanvas
        :particle-count="45"
        color="rgba(255,255,255,0.25)"
        line-color="rgba(255,255,255,0.06)"
        :max-distance="130"
        :speed="0.2"
        :particle-size="1.3"
        :mouse-radius="170"
      />

      <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center scroll-reveal">
        <h2 class="text-4xl md:text-5xl font-black text-white mb-6">
          准备好提升
          <br/>
          <span class="text-brandCyan-light">中标率了吗？</span>
        </h2>
        <p class="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
          立即开始使用投标无忧，让 AI 成为您的投标专家
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            @click="handleFreeTrial"
            class="px-10 py-4 bg-white rounded-2xl font-bold text-brandBlue text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            免费开始使用
          </button>
          <button 
            @click="handleConsult"
            class="px-10 py-4 bg-white/10 backdrop-blur-xl rounded-2xl font-bold text-white text-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            预约演示
          </button>
        </div>

        <div class="mt-10 flex items-center justify-center gap-8 text-sm text-blue-200">
          <div class="flex items-center gap-2"><Check class="w-4 h-4" /> 免费试用</div>
          <div class="flex items-center gap-2"><Check class="w-4 h-4" /> 随时取消</div>
          <div class="flex items-center gap-2"><Check class="w-4 h-4" /> 专业支持</div>
        </div>
      </div>
    </section>

    <!-- 视频弹窗 -->
    <div v-if="showVideoModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" @click.self="closeVideoModal">
      <div class="relative w-full max-w-5xl bg-white rounded-2xl overflow-hidden shadow-2xl">
        <button @click="closeVideoModal" class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-all">
          <X class="w-5 h-5" />
        </button>
        <div class="aspect-video bg-slate-900 flex items-center justify-center">
          <video v-if="videoSrc && !videoLoadFailed" ref="videoPlayer" class="w-full h-full" controls :src="videoSrc" @error="videoLoadFailed = true">您的浏览器不支持视频播放</video>
          <div v-else class="text-center text-slate-400 p-8">
            <PlayCircle class="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p class="font-bold">演示视频敬请期待</p>
            <p class="text-sm mt-2">请联系 400-031-3366 / 13263283881（周先生）预约线下演示</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 预约演示表单弹窗 -->
    <div v-if="showConsultModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" @click.self="showConsultModal = false">
      <div class="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        <div class="relative px-6 py-5 border-b border-slate-100">
          <button @click="showConsultModal = false" class="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors">
            <X class="w-5 h-5" />
          </button>
          <h3 class="text-lg font-black text-slate-900">预约演示</h3>
          <p class="text-xs text-slate-500 mt-1">售前专家将在 4 小时内与您联系</p>
        </div>
        <div v-if="!submitted" class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-1.5">企业名称</label>
            <input v-model="form.company" type="text" class="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/10 outline-none transition-all" placeholder="请输入企业全称">
          </div>
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-1.5">联系人</label>
            <input v-model="form.name" type="text" class="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/10 outline-none transition-all" placeholder="您的姓名">
          </div>
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-1.5">联系电话</label>
            <input v-model="form.phone" type="tel" class="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/10 outline-none transition-all" placeholder="手机号码">
          </div>
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-1.5">电子邮箱</label>
            <input v-model="form.email" type="email" class="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/10 outline-none transition-all" placeholder="your@email.com（选填）">
          </div>
          <button 
            @click="handleSubmit"
            :disabled="loadingSubmit"
            class="w-full mt-2 py-3 text-sm font-bold bg-gradient-to-r from-brandBlue to-brandPurple hover:opacity-90 disabled:opacity-50 text-white rounded-xl transition-all"
          >
            {{ loadingSubmit ? '提交中...' : '提交申请' }}
          </button>
        </div>
        <div v-else class="p-6 text-center">
          <div class="w-14 h-14 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-4">
            <Check class="w-7 h-7" />
          </div>
          <h3 class="text-lg font-bold text-slate-900 mb-1">提交成功</h3>
          <p class="text-sm text-slate-500 mb-6">售前专家将尽快与您联系</p>
          <div class="bg-slate-50 rounded-xl p-4 mb-4">
            <div class="text-sm text-slate-600 mb-2">或直接拨打</div>
            <div class="text-2xl font-black text-brandBlue font-mono">400-031-3366 / 13263283881</div>
          </div>
          <button @click="showConsultModal = false" class="w-full py-2.5 text-sm border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">关闭</button>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { TransitionGroup } from 'vue';
import { 
  PlayCircle, Check, CheckCircle2, X, Zap, 
  Shield, Award, Phone, Smartphone, Mail, MapPin, 
  ArrowRight, Lightbulb, DollarSign, ShieldCheck, Clock,
  UserPlus, Upload, FileCheck, AlertTriangle
} from 'lucide-vue-next';
import Navbar from '../../components/layout/Navbar.vue';
import Footer from '../../components/layout/Footer.vue';
import ParticleCanvas from '../../components/ui/ParticleCanvas.vue';
import { useUser } from '../../composables/useUser';
import { useToast } from '../../composables/useToast';
import { useConsultForm } from '../../composables/useConsultForm';

// TODO: 将视频文件放入 public 目录后，使用 /videos/清标系统使用视频教程.mp4
const videoSrc = '/videos/清标系统使用视频教程.mp4';

const router = useRouter();
const { openLogin, user, isLoggedIn } = useUser();
const toast = useToast();
const { addConsultForm } = useConsultForm();

const showVideoModal = ref(false);
const videoPlayer = ref<HTMLVideoElement | null>(null);
const videoLoadFailed = ref(false);
const statsSection = ref<HTMLElement | null>(null);
const showConsultModal = ref(false);
const submitted = ref(false);
const loadingSubmit = ref(false);

const form = reactive({ company: '', name: '', phone: '', email: '' });

// AI 扫描模拟
const scanProgress = ref(0);
const currentScanFile = ref(0);
const visibleFindings = ref<typeof scanFindings[number][]>([]);
const scanScore = ref(0);
const scanCounts = reactive({ error: 0, warn: 0, pass: 0 });

const scanSteps = [
  '解析招标文件要求', '提取评分标准细则', '核验投标函合规性',
  '比对资质证书有效期', '审查技术方案响应度', '校验报价清单一致性',
  '核对业绩证明材料', '检测文件签章完整性'
];

const scanFindings = [
  { id: 1, level: 'error' as const, tag: '废标风险', text: '投标保证金缴纳截止时间早于递交截止时间，可能导致废标', time: '00:03' },
  { id: 2, level: 'warn' as const, tag: '提分建议', text: '技术方案未针对评分细则第3.2条进行专项响应', time: '00:05' },
  { id: 3, level: 'pass' as const, tag: '合规通过', text: '投标函格式、签章、法定代表人授权书均符合要求', time: '00:08' },
  { id: 4, level: 'error' as const, tag: '废标风险', text: '资质证书有效期截至2026-01-15，已过期，需立即更换', time: '00:11' },
  { id: 5, level: 'warn' as const, tag: '提分建议', text: '业绩案例仅列3项，评分标准要求≥5项可获满分', time: '00:14' },
  { id: 6, level: 'info' as const, tag: '分析完成', text: '报价清单各明细项单价合理，总价与投标函一致', time: '00:16' },
  { id: 7, level: 'warn' as const, tag: '提分建议', text: '项目经理简历缺少近3年同类项目经历描述', time: '00:19' },
  { id: 8, level: 'pass' as const, tag: '合规通过', text: '所有人员证书均在有效期内，岗位匹配度100%', time: '00:22' },
  { id: 9, level: 'error' as const, tag: '格式异常', text: '合同条款第7.3条与招标文件实质性条款不一致', time: '00:25' },
  { id: 10, level: 'pass' as const, tag: '合规通过', text: '电子签章验证通过，文件完整性校验无异常', time: '00:27' },
];

let scanTimer: ReturnType<typeof setInterval> | null = null;
let findingIdx = 0;

function startScanAnimation() {
  findingIdx = 0;
  scanProgress.value = 0;
  visibleFindings.value = [];
  scanCounts.error = 0;
  scanCounts.warn = 0;
  scanCounts.pass = 0;
  scanScore.value = 0;
  currentScanFile.value = 0;

  scanTimer = setInterval(() => {
    if (scanProgress.value < 100) {
      scanProgress.value = Math.min(100, scanProgress.value + 1.2 + Math.random() * 0.8);
      currentScanFile.value = Math.min(scanSteps.length - 1, Math.floor(scanProgress.value / (100 / scanSteps.length)));
      scanScore.value = Math.min(94, Math.round(scanProgress.value * 0.94));
    }

    if (findingIdx < scanFindings.length && scanProgress.value > (findingIdx + 1) * 9) {
      const f = scanFindings[findingIdx];
      visibleFindings.value = [f, ...visibleFindings.value].slice(0, 6);
      if (f.level === 'error') scanCounts.error++;
      else if (f.level === 'warn') scanCounts.warn++;
      else if (f.level === 'pass') scanCounts.pass++;
      findingIdx++;
    }

    if (scanProgress.value >= 100 && findingIdx >= scanFindings.length) {
      scanScore.value = 94;
      if (scanTimer) { clearInterval(scanTimer); scanTimer = null; }
      setTimeout(() => startScanAnimation(), 4000);
    }
  }, 200);
}

const endorsements = [
  { name: '张总', title: '某大型建筑集团 · 副总裁', tag: '战略合作', quote: '投标无忧帮助我们实现了投标流程的全面数字化升级，中标率提升了30%以上。', avatarGradient: 'from-brandBlue to-brandPurple' },
  { name: '李院长', title: '某省级审计事务所 · 所长', tag: '行业伙伴', quote: '中宏安的AI智能体库彻底改变了我们的工作方式，效率提升显著，强烈推荐。', avatarGradient: 'from-brandCyan to-brandBlue' },
  { name: '王处长', title: '某省财政厅 · 采购处', tag: '政府合作', quote: '系统的合规性检测能力非常强，有效降低了项目风险，值得信赖的技术伙伴。', avatarGradient: 'from-brandPurple to-pink-500' },
  { name: '赵博士', title: '某知名高校 · 数据科学系', tag: '学术合作', quote: '中宏安的数据建模和AI技术在行业内处于领先水平，学术与产业的完美结合。', avatarGradient: 'from-amber-500 to-orange-500' },
  { name: '刘总监', title: '某省建投集团 · 招采中心', tag: '核心客户', quote: '废标条款智能识别帮我们避免了多次重大损失，投资回报率远超预期。', avatarGradient: 'from-emerald-500 to-teal-500' },
  { name: '陈主任', title: '某央企集团 · 合规部', tag: '长期合作', quote: '私有化部署方案完美满足了数据安全合规要求，系统运行稳定高效。', avatarGradient: 'from-rose-500 to-red-500' },
];

const capabilities = [
  { title: 'LLM 条款分析', desc: '大语言模型深度理解招标文件，精准定位风险条款', icon: Lightbulb, iconBg: 'bg-gradient-to-br from-brandPurple to-pink-500', tag: 'GPT-4 驱动', tagColor: 'text-brandPurple' },
  { title: '智能报价', desc: '基于历史数据和市场分析，给出最优报价策略', icon: DollarSign, iconBg: 'bg-gradient-to-br from-brandCyan to-brandBlue', tag: '数据驱动', tagColor: 'text-brandCyan' },
  { title: '合规检测', desc: '自动对标国家法规和行业标准，确保万无一失', icon: ShieldCheck, iconBg: 'bg-gradient-to-br from-success to-emerald-600', tag: '100% 准确', tagColor: 'text-success' },
  { title: '版本追踪', desc: '完整记录每次修改，随时回溯历史版本', icon: Clock, iconBg: 'bg-gradient-to-br from-orange-500 to-red-500', tag: 'Git 级别', tagColor: 'text-orange-500' },
];

const stats = [
  { target: 98, suffix: '%', label: '准确率', gradient: 'from-brandBlue to-brandPurple' },
  { target: 3, suffix: '分钟', label: '平均检测', gradient: 'from-brandPurple to-pink-500' },
  { target: 24, suffix: '万+', label: '服务项目', gradient: 'from-brandCyan to-brandBlue' },
  { target: 7, suffix: '×24h', label: '全天候服务', gradient: 'from-success to-emerald-500' },
];

const statCounts = reactive<number[]>([0, 0, 0, 0]);
const statsAnimated = ref(false);

const statsWithCount = computed(() =>
  stats.map((s, i) => ({
    ...s,
    displayText: `${statCounts[i]}${s.suffix}`,
  }))
);

function animateStats() {
  if (statsAnimated.value) return;
  statsAnimated.value = true;
  const duration = 2000;
  const start = performance.now();
  const animate = (now: number) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    stats.forEach((s, i) => {
      statCounts[i] = Math.round(s.target * ease);
    });
    if (progress < 1) requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
}

const caseStudies = [
  { name: '张经理', company: '某大型建筑公司', quote: '使用投标无忧后，我们的中标率提升了30%，废标风险降为0。AI分析非常专业，节省了大量人工审查时间。', metric: '中标率 +30%', avatarBg: 'bg-gradient-to-br from-brandBlue to-brandPurple' },
  { name: '李总监', company: '某科技集团', quote: 'LLM条款分析功能太强大了，能精准识别出人工容易忽略的风险点。团队效率提升了50%以上。', metric: '效率 +50%', avatarBg: 'bg-gradient-to-br from-brandPurple to-pink-500' },
  { name: '王主任', company: '某国企单位', quote: '私有化部署版本非常适合我们，数据安全有保障，系统稳定性也很好。客服响应速度快。', metric: '废标风险 0', avatarBg: 'bg-gradient-to-br from-brandCyan to-brandBlue' },
  { name: '赵总工', company: '某省交通设计院', quote: '以前每次投标要3个人审查2天，现在AI 3分钟出报告，准确率比人工更高，团队可以聚焦方案本身。', metric: '审查时间 -95%', avatarBg: 'bg-gradient-to-br from-amber-500 to-orange-500' },
  { name: '孙部长', company: '某市政工程公司', quote: '系统提前预警了资质过期问题，帮我们避免了一次重大废标事故，仅这一次就挽回了百万级损失。', metric: '挽回损失 ¥100w+', avatarBg: 'bg-gradient-to-br from-emerald-500 to-teal-500' },
  { name: '周经理', company: '某咨询事务所', quote: '智能报价策略功能帮助我们在多个项目中拿到了最优价格分，性价比非常高。', metric: '价格竞争力 +25%', avatarBg: 'bg-gradient-to-br from-rose-500 to-red-500' },
];

const steps = [
  { title: '注册账号', desc: '填写基本信息完成注册，即可获得免费试用额度', icon: UserPlus, bg: 'bg-gradient-to-br from-brandBlue to-brandPurple' },
  { title: '上传标书', desc: '上传招标文件和投标文件，系统自动解析识别', icon: Upload, bg: 'bg-gradient-to-br from-brandPurple to-brandCyan' },
  { title: '获取报告', desc: '3分钟内获得AI智能体检报告，含风险提示和优化建议', icon: FileCheck, bg: 'bg-gradient-to-br from-brandCyan to-success' },
];

const handleFreeTrial = () => {
  if (!isLoggedIn.value) { openLogin(); return; }
  router.push('/platform');
};

const handleShowVideo = () => { videoLoadFailed.value = false; showVideoModal.value = true; };
const closeVideoModal = () => {
  showVideoModal.value = false;
  if (videoPlayer.value) videoPlayer.value.pause();
};

const handleConsult = () => {
  showConsultModal.value = true;
  submitted.value = false;
  form.company = ''; form.name = ''; form.phone = ''; form.email = '';
};

const handleSubmit = async () => {
  if (loadingSubmit.value) return;
  if (!form.company || !form.name || !form.phone) { toast.error('请填写必要信息'); return; }
  loadingSubmit.value = true;
  await new Promise(resolve => setTimeout(resolve, 1000));
  addConsultForm({
    source: 'home', sourceLabel: '首页', company: form.company, name: form.name, phone: form.phone,
    email: form.email || undefined,
    ip: '192.168.1.' + Math.floor(Math.random() * 255),
    userEmail: isLoggedIn.value ? user.value?.email : undefined,
    userId: isLoggedIn.value ? user.value?.id : undefined
  });
  submitted.value = true;
  loadingSubmit.value = false;
  toast.success('提交成功！我们会尽快与您联系');
};

let observer: IntersectionObserver | null = null;
let statsObserver: IntersectionObserver | null = null;

function pauseMarquee(type: 'endorsement' | 'case') {
  const cls = type === 'endorsement' ? '.endorsement-track' : '.case-track';
  const el = document.querySelector(cls) as HTMLElement | null;
  if (el) el.style.animationPlayState = 'paused';
}
function resumeMarquee(type: 'endorsement' | 'case') {
  const cls = type === 'endorsement' ? '.endorsement-track' : '.case-track';
  const el = document.querySelector(cls) as HTMLElement | null;
  if (el) el.style.animationPlayState = 'running';
}

onMounted(() => {
  startScanAnimation();

  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.scroll-reveal').forEach(el => observer!.observe(el));

  statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) animateStats(); });
  }, { threshold: 0.2 });
  if (statsSection.value) statsObserver.observe(statsSection.value);
});

onUnmounted(() => {
  observer?.disconnect();
  statsObserver?.disconnect();
  if (scanTimer) { clearInterval(scanTimer); scanTimer = null; }
});
</script>

<style scoped>
.ai-scan-line {
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(59,130,246,0.5), rgba(6,182,212,0.4), transparent);
  box-shadow: 0 0 12px 2px rgba(59,130,246,0.15);
  animation: scanDown 3.5s ease-in-out infinite;
}
@keyframes scanDown {
  0%, 100% { top: 0; opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { top: 100%; opacity: 0; }
}

.finding-list-enter-active {
  transition: all 0.4s ease-out;
}
.finding-list-leave-active {
  transition: all 0.3s ease-in;
  position: absolute;
  width: 100%;
}
.finding-list-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}
.finding-list-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
.finding-list-move {
  transition: transform 0.4s ease;
}

/* ===== 无缝轮播 Marquee ===== */
.marquee-wrapper {
  position: relative;
  width: 100%;
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent, black 4%, black 96%, transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black 4%, black 96%, transparent);
}
.marquee-track {
  display: flex;
  gap: 24px;
  width: max-content;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
.endorsement-track {
  animation: marqueeScroll 40s linear infinite;
}
.case-track {
  animation: marqueeScroll 45s linear infinite;
}
.marquee-card {
  flex-shrink: 0;
}
@keyframes marqueeScroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
</style>
