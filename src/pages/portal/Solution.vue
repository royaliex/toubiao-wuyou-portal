<template>
  <div class="min-h-screen bg-white font-sans overflow-x-hidden">
    <Navbar />
    
    <!-- Hero Section -->
    <section class="smooth-section relative min-h-screen flex items-center pt-44 pb-20 overflow-hidden section-light">
      <div class="absolute inset-0 bg-hero-mesh"></div>
      <div class="absolute inset-0 bg-dot-pattern opacity-30"></div>
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-brandBlue/5 rounded-full blur-3xl animate-pulse-slow"></div>
      <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brandPurple/5 rounded-full blur-3xl animate-pulse-slower"></div>

      <ParticleCanvas
        :particle-count="55"
        color="rgba(59,130,246,0.3)"
        line-color="rgba(59,130,246,0.07)"
        :max-distance="140"
        :speed="0.3"
        :particle-size="1.8"
        :mouse-radius="180"
      />

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center space-y-8 scroll-reveal">
          <div class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brandBlue-50 border border-brandBlue/10">
            <span class="w-2 h-2 rounded-full bg-brandBlue animate-pulse"></span>
            <span class="text-sm font-black text-brandBlue tracking-wider">核心能力</span>
          </div>

          <h1 class="text-5xl md:text-7xl font-black text-slate-900 leading-tight">
            全流程智能投标
            <br/>
            <span class="bg-gradient-to-r from-brandBlue via-brandPurple to-brandCyan bg-clip-text text-transparent">
              解决方案
            </span>
          </h1>

          <p class="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            从编标前的解析规划，到编标后的深度体检，再到投标前的最终核查
            <br/>
            <span class="text-brandBlue font-bold">AI 全程护航，让投标更专业</span>
          </p>

          <div class="grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-8">
            <div class="relative group hover-lift">
              <div class="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div class="text-4xl font-black bg-gradient-to-r from-brandBlue to-brandCyan bg-clip-text text-transparent mb-2">98%</div>
                <div class="text-sm font-bold text-slate-500">检测准确率</div>
              </div>
            </div>
            <div class="relative group hover-lift">
              <div class="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div class="text-4xl font-black bg-gradient-to-r from-brandPurple to-pink-500 bg-clip-text text-transparent mb-2">3分钟</div>
                <div class="text-sm font-bold text-slate-500">平均响应</div>
              </div>
            </div>
            <div class="relative group hover-lift">
              <div class="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div class="text-4xl font-black bg-gradient-to-r from-brandCyan to-brandBlue bg-clip-text text-transparent mb-2">10万+</div>
                <div class="text-sm font-bold text-slate-500">服务项目</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div class="w-6 h-10 rounded-full border-2 border-slate-300 flex items-start justify-center p-2">
          <div class="w-1 h-2 bg-slate-400 rounded-full"></div>
        </div>
      </div>
    </section>

    <!-- 功能模块 - 编标前 -->
    <section class="smooth-section relative min-h-screen flex items-center py-32 overflow-hidden section-alt">
      <div class="absolute inset-0 bg-dot-pattern opacity-20"></div>
      <div class="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div class="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
          <div class="lg:col-span-2 space-y-6 scroll-reveal">
            <div class="space-y-4">
              <div class="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-brandBlue-50 border border-brandBlue/20">
                <span class="w-8 h-8 rounded-lg bg-gradient-to-br from-brandBlue to-brandCyan text-white flex items-center justify-center text-sm font-black shadow-lg">01</span>
                <span class="text-sm font-black text-brandBlue">编标前阶段</span>
              </div>
              <h2 class="text-4xl md:text-5xl font-black text-slate-900">
                编标前
                <br/>
                <span class="bg-gradient-to-r from-brandBlue to-brandCyan bg-clip-text text-transparent">
                  全域监控雷达
                </span>
              </h2>
              <p class="text-lg text-slate-600 leading-relaxed">
                在动笔之前，先看清"雷区"和"得分点"。系统自动拆解招标文件，生成作战地图
              </p>
            </div>

            <div class="space-y-4">
              <div class="group relative hover-lift">
                <div class="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-brandBlue to-brandCyan flex items-center justify-center shadow-lg flex-shrink-0">
                      <FileText class="w-6 h-6 text-white" />
                    </div>
                    <div class="flex-1">
                      <h3 class="text-lg font-black text-slate-900 mb-2">招标文件解析与指引</h3>
                      <p class="text-sm text-slate-600 leading-relaxed">
                        自动抽取最高限价、保证金、合同期限等基础要素；提取投标人资格要求与评分标准，生成投标文件编制指引矩阵
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="group relative hover-lift">
                <div class="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg flex-shrink-0">
                      <AlertOctagon class="w-6 h-6 text-white" />
                    </div>
                    <div class="flex-1">
                      <h3 class="text-lg font-black text-slate-900 mb-2">同类废标清单推送</h3>
                      <p class="text-sm text-slate-600 leading-relaxed">
                        基于历史大数据，自动匹配同类项目的常见废标原因，生成避坑清单
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="group relative hover-lift">
                <div class="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center shadow-lg flex-shrink-0">
                      <Search class="w-6 h-6 text-white" />
                    </div>
                    <div class="flex-1">
                      <h3 class="text-lg font-black text-slate-900 mb-2">违法失信自筛</h3>
                      <p class="text-sm text-slate-600 leading-relaxed">
                        一键查询工商经营异常、失信被执行人、重大税收违法及行政处罚记录，关联企业风险排查
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-3 relative group scroll-reveal">
            <div class="relative bg-white rounded-2xl p-2 border border-slate-200 shadow-xl">
              <div class="rounded-xl overflow-hidden bg-slate-50">
                <img :src="imgParsing" class="w-full h-auto object-contain" alt="招标文件解析与编制指引" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 功能模块 - 编标后 -->
    <section class="smooth-section relative min-h-screen flex items-center py-32 overflow-hidden section-light">
      <div class="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div class="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
          <div class="lg:col-span-3 relative group scroll-reveal lg:order-1">
            <div class="relative bg-white rounded-2xl p-2 border border-slate-200 shadow-xl">
              <div class="rounded-xl overflow-hidden bg-slate-50">
                <img :src="imgScore" class="w-full h-auto object-contain" alt="智能诊断报告与风险排查" />
              </div>
            </div>
          </div>

          <div class="lg:col-span-2 space-y-6 scroll-reveal lg:order-2">
            <div class="space-y-4">
              <div class="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-brandPurple/10 border border-brandPurple/20">
                <span class="w-8 h-8 rounded-lg bg-gradient-to-br from-brandPurple to-pink-500 text-white flex items-center justify-center text-sm font-black shadow-lg">02</span>
                <span class="text-sm font-black text-brandPurple">编标后阶段</span>
              </div>
              <h2 class="text-4xl md:text-5xl font-black text-slate-900">
                编标后
                <br/>
                <span class="bg-gradient-to-r from-brandPurple to-pink-500 bg-clip-text text-transparent">
                  智能诊断报告
                </span>
              </h2>
              <p class="text-lg text-slate-600 leading-relaxed">
                写完标书后，AI 担任"魔鬼评委"，从得分到合规进行全面体检
              </p>
            </div>

            <div class="space-y-4">
              <div class="group relative hover-lift">
                <div class="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-brandPurple to-pink-500 flex items-center justify-center shadow-lg flex-shrink-0">
                      <CheckCircle2 class="w-6 h-6 text-white" />
                    </div>
                    <div class="flex-1">
                      <h3 class="text-lg font-black text-slate-900 mb-2">综合得分与空分诊断</h3>
                      <p class="text-sm text-slate-600 leading-relaxed">
                        展示评分模块的预估得分；自动识别"空分"项（即未响应或响应不全的得分点），并提供优化建议
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="group relative hover-lift">
                <div class="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg flex-shrink-0">
                      <ShieldAlert class="w-6 h-6 text-white" />
                    </div>
                    <div class="flex-1">
                      <h3 class="text-lg font-black text-slate-900 mb-2">废标排查（高危）</h3>
                      <p class="text-sm text-slate-600 leading-relaxed">
                        针对资格审查和符合性审查，自动排查异常项，支持文本溯源，直接定位问题段落
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="group relative hover-lift">
                <div class="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-brandCyan to-brandBlue flex items-center justify-center shadow-lg flex-shrink-0">
                      <Radar class="w-6 h-6 text-white" />
                    </div>
                    <div class="flex-1">
                      <h3 class="text-lg font-black text-slate-900 mb-2">围标探测器</h3>
                      <p class="text-sm text-slate-600 leading-relaxed">
                        利用查重算法，检测文档内容的重复率，防止因内容雷同被判定为围标串标
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 功能模块 - 投标前 -->
    <section class="smooth-section relative min-h-screen flex items-center py-32 overflow-hidden section-alt">
      <div class="absolute inset-0 bg-dot-pattern opacity-20"></div>
      <div class="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div class="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
          <div class="lg:col-span-2 space-y-6 scroll-reveal">
            <div class="space-y-4">
              <div class="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-success/10 border border-success/20">
                <span class="w-8 h-8 rounded-lg bg-gradient-to-br from-success to-emerald-600 text-white flex items-center justify-center text-sm font-black shadow-lg">03</span>
                <span class="text-sm font-black text-success">投标前阶段</span>
              </div>
              <h2 class="text-4xl md:text-5xl font-black text-slate-900">
                投标前
                <br/>
                <span class="bg-gradient-to-r from-success to-emerald-600 bg-clip-text text-transparent">
                  电子标前检查
                </span>
              </h2>
              <p class="text-lg text-slate-600 leading-relaxed">
                封标前的最后一道防线，确保电子文件符合递交要求
              </p>
            </div>

            <div class="space-y-4">
              <div class="group relative hover-lift">
                <div class="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-success to-emerald-600 flex items-center justify-center shadow-lg flex-shrink-0">
                      <FileCheck class="w-6 h-6 text-white" />
                    </div>
                    <div class="flex-1">
                      <h3 class="text-lg font-black text-slate-900 mb-2">形式合规性检查</h3>
                      <div class="space-y-2 text-sm text-slate-600">
                        <div class="flex items-center gap-2">
                          <div class="w-1.5 h-1.5 rounded-full bg-success"></div>
                          <span><strong class="text-slate-900">文件大小检查：</strong>防止超大文件上传失败</span>
                        </div>
                        <div class="flex items-center gap-2">
                          <div class="w-1.5 h-1.5 rounded-full bg-success"></div>
                          <span><strong class="text-slate-900">PMP证书有效性：</strong>核查关键证书是否过期</span>
                        </div>
                        <div class="flex items-center gap-2">
                          <div class="w-1.5 h-1.5 rounded-full bg-success"></div>
                          <span><strong class="text-slate-900">中小企业声明函：</strong>检查格式与内容是否规范</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="group relative hover-lift">
                <div class="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-brandBlue to-brandCyan flex items-center justify-center shadow-lg flex-shrink-0">
                      <Link class="w-6 h-6 text-white" />
                    </div>
                    <div class="flex-1">
                      <h3 class="text-lg font-black text-slate-900 mb-2">演示资源可用性</h3>
                      <p class="text-sm text-slate-600 leading-relaxed">
                        检测标书中的演示链接是否可用，软件著作权扫描件是否清晰完整
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-3 relative group scroll-reveal">
            <div class="relative bg-white rounded-2xl p-2 border border-slate-200 shadow-xl">
              <div class="rounded-xl overflow-hidden bg-slate-50">
                <img :src="imgAnalysis" class="w-full h-auto object-contain" alt="电子标前检查清单" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 投标效能分析 -->
    <section class="smooth-section relative min-h-screen flex items-center py-32 overflow-hidden section-light">
      <div class="absolute inset-0 bg-hero-mesh"></div>
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 scroll-reveal">
          <div class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brandBlue-50 border border-brandBlue/10 mb-6">
            <span class="text-sm font-black text-brandBlue tracking-wider">数据驾驶舱</span>
          </div>
          <h2 class="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            投标效能分析
            <br/>
            <span class="bg-gradient-to-r from-brandBlue via-brandPurple to-pink-500 bg-clip-text text-transparent">
              大屏决策驾驶舱
            </span>
          </h2>
          <p class="text-xl text-slate-600 max-w-2xl mx-auto">
            用数据驱动决策。从中标率到失分归因，全方位复盘团队表现
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="group relative scroll-reveal hover-lift">
            <div class="relative bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
              <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-6 shadow-lg">
                <BarChart3 class="w-8 h-8 text-white" />
              </div>
              <h3 class="text-2xl font-black text-slate-900 mb-3">中标漏斗转化</h3>
              <p class="text-slate-600 leading-relaxed">
                可视化展示"报名→入围→中标"的全过程转化率，识别效能瓶颈
              </p>
            </div>
          </div>

          <div class="group relative scroll-reveal hover-lift">
            <div class="relative bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
              <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-brandCyan to-brandBlue flex items-center justify-center mb-6 shadow-lg">
                <PieChart class="w-8 h-8 text-white" />
              </div>
              <h3 class="text-2xl font-black text-slate-900 mb-3">失分归因分析</h3>
              <p class="text-slate-600 leading-relaxed">
                针对技术方案、商务报价、资质业绩等维度进行归因，精准补短板
              </p>
            </div>
          </div>

          <div class="group relative scroll-reveal hover-lift">
            <div class="relative bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
              <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-success to-emerald-600 flex items-center justify-center mb-6 shadow-lg">
                <Activity class="w-8 h-8 text-white" />
              </div>
              <h3 class="text-2xl font-black text-slate-900 mb-3">核心竞争胜率</h3>
              <p class="text-slate-600 leading-relaxed">
                对比主要竞争对手的胜率百分比，知己知彼，百战不殆
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import { 
  FileText, AlertOctagon, Search, CheckCircle2, ShieldAlert, 
  Radar, FileCheck, Link, BarChart3, PieChart, Activity 
} from 'lucide-vue-next';
import Navbar from '../../components/layout/Navbar.vue';
import Footer from '../../components/layout/Footer.vue';
import ParticleCanvas from '../../components/ui/ParticleCanvas.vue';

import imgParsing from '../../../1.招标文件解析.jpeg';
import imgScore from '../../../2.评分.jpeg';
import imgAnalysis from '../../../3.投标能效分析.jpeg';

let observer: IntersectionObserver | null = null;

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.smooth-section, .scroll-reveal').forEach(el => {
    el.classList.add('scroll-reveal');
    observer!.observe(el);
  });
});

onUnmounted(() => {
  if (observer) observer.disconnect();
});
</script>

<style scoped>
/* Apple 风格的高端滚动体验 */
html {
  scroll-behavior: auto;
  overflow-y: scroll;
}

body {
  overscroll-behavior-y: none;
}

.smooth-section {
  opacity: 1 !important;
  transform: none !important;
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 0.2;
  }
  50% {
    opacity: 0.3;
  }
}

@keyframes pulse-slower {
  0%, 100% {
    opacity: 0.15;
  }
  50% {
    opacity: 0.25;
  }
}

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-pulse-slow {
  animation: pulse-slow 4s ease-in-out infinite;
}

.animate-pulse-slower {
  animation: pulse-slower 6s ease-in-out infinite;
}

.animate-fade-in-up {
  animation: fade-in-up 0.8s ease-out forwards;
}

.animation-delay-200 {
  animation-delay: 200ms;
}

.animation-delay-400 {
  animation-delay: 400ms;
}

@media (prefers-reduced-motion: reduce) {
  .smooth-section {
    transition: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  
  html {
    scroll-behavior: smooth !important;
  }
}
</style>
