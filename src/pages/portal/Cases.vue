<template>
  <div class="min-h-screen bg-white font-sans">
    <Navbar />
    
    <!-- Hero -->
    <section class="relative pt-40 pb-20 overflow-hidden section-alt">
      <div class="absolute inset-0 bg-hero-mesh"></div>
      <div class="absolute inset-0 bg-dot-pattern opacity-30"></div>
      <ParticleCanvas
        :particle-count="45"
        color="rgba(59,130,246,0.25)"
        line-color="rgba(59,130,246,0.06)"
        :max-distance="120"
        :speed="0.25"
        :particle-size="1.5"
        :mouse-radius="160"
      />
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brandBlue-50 border border-brandBlue/10 mb-6">
          <Briefcase class="w-4 h-4 text-brandBlue" />
          <span class="text-sm font-bold text-brandBlue">成功案例</span>
        </div>
        <h1 class="text-4xl md:text-5xl font-black text-slate-900 mb-4">
          客户案例，<span class="bg-gradient-to-r from-brandBlue to-brandPurple bg-clip-text text-transparent">实力说话</span>
        </h1>
        <p class="text-lg text-slate-600 max-w-2xl mx-auto">
          看看我们如何帮助不同行业的客户提升中标率、降低废标风险
        </p>
      </div>
    </section>

    <!-- 分类筛选：有 TopBanner 时下移，无时贴导航栏 -->
    <section 
      class="sticky z-30 bg-white/95 backdrop-blur-lg border-b border-slate-100"
      :style="{ top: stickyFilterTop }"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center gap-3 overflow-x-auto scrollbar-hide">
          <button 
            v-for="cat in categories" :key="cat.key"
            @click="activeCategory = cat.key"
            class="px-5 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap"
            :class="activeCategory === cat.key 
              ? 'bg-gradient-to-r from-brandBlue to-brandPurple text-white shadow-lg shadow-brandBlue/20' 
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          >
            {{ cat.label }}
          </button>
        </div>
      </div>
    </section>

    <!-- 案例列表 -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="c in filteredCases" :key="c.id"
            class="bg-white rounded-2xl border border-slate-200 overflow-hidden hover-lift scroll-reveal cursor-pointer"
            @click="openCase(c)"
          >
              <div class="w-full h-48 bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center relative group overflow-hidden">
              <img :src="'/images/cases/case-' + c.id + '.png'" :alt="c.title" class="w-full h-full object-cover relative z-[1]" @error="($event.target as HTMLImageElement).style.display='none'" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent z-[2] pointer-events-none"></div>
              <div class="absolute top-4 left-4">
                <span class="px-3 py-1 text-xs font-bold rounded-full bg-white/90 text-brandBlue shadow-sm">{{ c.industry }}</span>
              </div>
            </div>

            <div class="p-6">
              <h3 class="text-lg font-black text-slate-900 mb-2">{{ c.title }}</h3>
              <p class="text-sm text-slate-600 mb-4 line-clamp-2">{{ c.summary }}</p>
              
              <div class="flex flex-wrap gap-2 mb-4">
                <div v-for="metric in c.metrics" :key="metric.label" class="px-3 py-1.5 bg-success/10 rounded-lg">
                  <span class="text-xs font-bold text-success">{{ metric.value }} {{ metric.label }}</span>
                </div>
              </div>

              <div class="flex items-center justify-between pt-4 border-t border-slate-100">
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" :class="c.avatarBg">{{ c.company.charAt(0) }}</div>
                  <span class="text-sm text-slate-500">{{ c.company }}</span>
                </div>
                <span class="text-xs font-bold text-brandBlue">查看详情 →</span>
              </div>
            </div>
          </div>
        </div>

        <div v-if="filteredCases.length === 0" class="py-20 text-center">
          <Search class="w-12 h-12 mx-auto text-slate-300 mb-4" />
          <p class="text-slate-500">该分类下暂无案例</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-20 section-alt">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center scroll-reveal">
        <h2 class="text-3xl font-black text-slate-900 mb-4">想成为下一个成功案例？</h2>
        <p class="text-lg text-slate-600 mb-8">立即开始免费试用，体验 AI 投标体检的强大能力</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link to="/pricing" class="px-8 py-3 bg-gradient-to-r from-brandBlue to-brandPurple rounded-xl font-bold text-white shadow-lg shadow-brandBlue/20 hover:shadow-xl hover:scale-105 transition-all">
            查看价格方案
          </router-link>
          <a href="tel:4000313366" class="px-8 py-3 bg-white rounded-xl font-bold text-slate-700 border border-slate-200 hover:border-brandBlue/30 hover:shadow-lg transition-all flex items-center justify-center gap-2">
            <Phone class="w-4 h-4 text-brandBlue" /> 400-031-3366 / 13263283881（周先生）
          </a>
        </div>
      </div>
    </section>

    <!-- 案例详情弹窗 -->
    <div v-if="selectedCase" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" @click.self="selectedCase = null">
      <div class="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div class="relative">
          <div class="w-full h-56 bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center relative overflow-hidden">
            <img :src="'/images/cases/case-' + selectedCase.id + '.png'" :alt="selectedCase.title" class="w-full h-full object-cover relative z-[1]" @error="($event.target as HTMLImageElement).style.display='none'" />
          </div>
          <button @click="selectedCase = null" class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-slate-600 shadow-md transition-all">
            <X class="w-5 h-5" />
          </button>
          <span class="absolute top-4 left-4 px-3 py-1 text-xs font-bold rounded-full bg-white/90 text-brandBlue shadow-sm">{{ selectedCase.industry }}</span>
        </div>

        <div class="p-8">
          <h2 class="text-2xl font-black text-slate-900 mb-2">{{ selectedCase.title }}</h2>
          <div class="flex items-center gap-3 mb-6">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" :class="selectedCase.avatarBg">{{ selectedCase.company.charAt(0) }}</div>
            <span class="text-slate-500">{{ selectedCase.company }}</span>
          </div>

          <div class="space-y-6">
            <div>
              <h3 class="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                <AlertCircle class="w-5 h-5 text-danger" /> 客户痛点
              </h3>
              <p class="text-slate-600 text-sm leading-relaxed pl-7">{{ selectedCase.pain }}</p>
            </div>
            <div>
              <h3 class="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                <Lightbulb class="w-5 h-5 text-brandBlue" /> 解决方案
              </h3>
              <p class="text-slate-600 text-sm leading-relaxed pl-7">{{ selectedCase.solution }}</p>
            </div>
            <div>
              <h3 class="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                <TrendingUp class="w-5 h-5 text-success" /> 实施效果
              </h3>
              <p class="text-slate-600 text-sm leading-relaxed pl-7 mb-4">{{ selectedCase.result }}</p>
              <div class="grid grid-cols-3 gap-3 pl-7">
                <div v-for="m in selectedCase.metrics" :key="m.label" class="bg-success/5 rounded-xl p-3 text-center border border-success/10">
                  <div class="text-xl font-black text-success">{{ m.value }}</div>
                  <div class="text-xs text-slate-500 mt-1">{{ m.label }}</div>
                </div>
              </div>
            </div>

            <div>
              <h3 class="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                <FileCheck class="w-5 h-5 text-brandPurple" /> 问题检查证明
              </h3>
              <div class="grid grid-cols-2 gap-3 pl-7">
                <div class="h-32 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-center text-sm text-slate-400 overflow-hidden relative">
                  <img :src="'/images/cases/case-' + selectedCase.id + '-proof-1.png'" alt="检查报告截图1" class="w-full h-full object-cover relative z-[1]" @error="($event.target as HTMLImageElement).style.display='none'" />
                  <span class="absolute inset-0 flex items-center justify-center z-0">检查报告截图1</span>
                </div>
                <div class="h-32 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-center text-sm text-slate-400 overflow-hidden relative">
                  <img :src="'/images/cases/case-' + selectedCase.id + '-proof-2.png'" alt="检查报告截图2" class="w-full h-full object-cover relative z-[1]" @error="($event.target as HTMLImageElement).style.display='none'" />
                  <span class="absolute inset-0 flex items-center justify-center z-0">检查报告截图2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { getBannerClosedRef } from '../../composables/useTopBanner';
import { 
  Briefcase, Phone, X, Image, Search, AlertCircle, Lightbulb, 
  TrendingUp, FileCheck 
} from 'lucide-vue-next';
import Navbar from '../../components/layout/Navbar.vue';
import Footer from '../../components/layout/Footer.vue';
import ParticleCanvas from '../../components/ui/ParticleCanvas.vue';

interface CaseMetric { value: string; label: string }
interface CaseItem {
  id: number; title: string; company: string; industry: string; summary: string;
  pain: string; solution: string; result: string; metrics: CaseMetric[];
  avatarBg: string;
}

const activeCategory = ref('all');
const selectedCase = ref<CaseItem | null>(null);
const bannerClosedRef = getBannerClosedRef();
const stickyFilterTop = computed(() => (bannerClosedRef.value ? '72px' : '154px'));

const categories = [
  { key: 'all', label: '全部案例' },
  { key: 'construction', label: '建筑工程' },
  { key: 'government', label: '政府采购' },
  { key: 'it', label: 'IT信息化' },
  { key: 'other', label: '其他行业' },
];

const caseData: (CaseItem & { category: string })[] = [
  {
    id: 1, category: 'construction', industry: '建筑工程',
    title: '某大型建筑集团投标合规体检全流程优化',
    company: '中建某局', avatarBg: 'bg-gradient-to-br from-brandBlue to-brandPurple',
    summary: '通过AI智能体检系统，全面排查标书合规性问题，成功消除废标风险，中标率大幅提升。',
    pain: '该集团每年参与上百个投标项目，人工审查标书效率低、容易遗漏关键条款，曾因资质证书过期等问题导致废标，年损失超过千万元。',
    solution: '部署投标无忧AI体检系统，实现标书自动化合规检测。系统自动识别废标条款、交叉引用资质有效期、检查评分项完整性，生成详细体检报告。',
    result: '上线后半年内，该集团废标事件降为0，平均每份标书审查时间从3天缩短到30分钟，中标率提升了30%。',
    metrics: [{ value: '0', label: '废标事件' }, { value: '30%↑', label: '中标率' }, { value: '30min', label: '审查时间' }],
  },
  {
    id: 2, category: 'government', industry: '政府采购',
    title: '某省级政府采购中心标书质量管控',
    company: '某省财政厅', avatarBg: 'bg-gradient-to-br from-brandPurple to-pink-500',
    summary: '为政府采购项目提供标书合规性审查服务，帮助供应商规范投标行为，提升采购效率。',
    pain: '省级采购中心每年处理数千个采购项目，供应商标书质量参差不齐，合规性审查压力巨大，评标效率低下。',
    solution: '引入投标无忧系统作为供应商投标前的自检工具，提供标书合规性预审功能，在正式投标前即可发现并修正问题。',
    result: '采购中心评标效率提升40%，供应商废标率下降60%，整体采购周期缩短20%。',
    metrics: [{ value: '40%↑', label: '评标效率' }, { value: '60%↓', label: '废标率' }, { value: '20%↓', label: '采购周期' }],
  },
  {
    id: 3, category: 'it', industry: 'IT信息化',
    title: '某科技公司IT服务投标全流程智能化',
    company: '某上市科技集团', avatarBg: 'bg-gradient-to-br from-brandCyan to-brandBlue',
    summary: '利用LLM条款分析功能精准识别风险，结合智能报价策略，显著提升IT服务类项目中标率。',
    pain: '公司IT服务投标频次高，招标文件条款复杂，技术评分标准变化快，传统人工分析难以及时跟进，报价策略缺乏数据支撑。',
    solution: '全面部署投标无忧系统，利用LLM深度分析技术需求与评分标准，结合历史中标数据生成最优报价建议。',
    result: '投标响应时间从5天缩短至1天，技术评分平均提升15分，年度IT服务项目中标率从35%提升至55%。',
    metrics: [{ value: '55%', label: '中标率' }, { value: '1天', label: '响应时间' }, { value: '+15分', label: '技术评分' }],
  },
  {
    id: 4, category: 'construction', industry: '建筑工程',
    title: '某市政工程公司标书串标风险防控',
    company: '某市政集团', avatarBg: 'bg-gradient-to-br from-orange-500 to-red-500',
    summary: '通过AI防串通清洗功能，有效防控串标围标风险，保护企业合法权益。',
    pain: '多个下属单位同时参与同一项目投标，存在串标围标嫌疑风险，一旦被查处将面临严厉处罚。',
    solution: '使用投标无忧的防串通清洗模块，自动检测关联企业、雷同内容、报价规律等串标特征，在投标前及时预警。',
    result: '系统上线后，成功预警3起潜在串标风险，避免了可能的行政处罚，保护了企业信誉。',
    metrics: [{ value: '3起', label: '风险预警' }, { value: '0', label: '处罚记录' }, { value: '100%', label: '合规率' }],
  },
  {
    id: 5, category: 'government', industry: '政府采购',
    title: '某区级公共资源交易中心数字化转型',
    company: '某区公共资源交易中心', avatarBg: 'bg-gradient-to-br from-success to-emerald-600',
    summary: '助力区级公共资源交易中心实现投标审查数字化，大幅提高交易监管效率。',
    pain: '交易中心面对大量投标文件需要人工审核，审查标准不统一，存在人为疏忽风险，监管效率亟待提升。',
    solution: '定制化部署投标无忧私有化版本，与现有交易系统对接，实现投标文件自动化审查和风险预警。',
    result: '审查效率提升300%，标准化审查覆盖率达100%，人工复核工作量减少70%。',
    metrics: [{ value: '300%↑', label: '审查效率' }, { value: '100%', label: '覆盖率' }, { value: '70%↓', label: '人工复核' }],
  },
  {
    id: 6, category: 'other', industry: '医疗行业',
    title: '某医疗器械公司投标管理升级',
    company: '某医疗科技', avatarBg: 'bg-gradient-to-br from-pink-500 to-purple-600',
    summary: '医疗器械行业投标合规性要求极高，通过AI系统实现资质管理和合规检测自动化。',
    pain: '医疗器械投标涉及大量资质证书管理，注册证、生产许可证等有效期管理混乱，曾因资质过期导致废标。',
    solution: '利用投标无忧系统建立资质数据库，自动跟踪有效期并在投标前自动检查所需资质是否齐全有效。',
    result: '资质管理效率提升200%，投标准备时间缩短50%，因资质问题导致的废标降为零。',
    metrics: [{ value: '0', label: '资质废标' }, { value: '50%↓', label: '准备时间' }, { value: '200%↑', label: '管理效率' }],
  },
  {
    id: 7, category: 'it', industry: 'IT信息化',
    title: '某软件企业投标报价策略优化',
    company: '某软件上市公司', avatarBg: 'bg-gradient-to-br from-amber-500 to-orange-600',
    summary: '基于历史中标数据的智能报价系统，帮助企业在价格竞争中占据优势。',
    pain: '软件项目投标报价主要依赖经验判断，缺乏数据支撑，报价过高失去竞争力，报价过低影响利润。',
    solution: '部署投标无忧智能报价模块，分析历史中标价格分布、竞争对手报价策略，生成最优报价建议区间。',
    result: '报价命中率提升45%，平均项目利润率提升8个百分点，年度新签合同额增长35%。',
    metrics: [{ value: '45%↑', label: '报价命中率' }, { value: '+8%', label: '利润率' }, { value: '35%↑', label: '合同额' }],
  },
  {
    id: 8, category: 'other', industry: '咨询行业',
    title: '某会计师事务所投标效率提升',
    company: '某Top20事务所', avatarBg: 'bg-gradient-to-br from-indigo-500 to-violet-600',
    summary: '帮助大型会计师事务所实现审计项目投标流程标准化和智能化。',
    pain: '事务所每年参与大量审计项目投标，标书编制耗时长、重复劳动多，合伙人审核压力大。',
    solution: '引入投标无忧系统标准化标书编制流程，AI自动生成符合要求的响应内容，合伙人只需审核关键节点。',
    result: '标书编制效率提升300%，合伙人审核时间减少60%，投标响应能力从每月5个提升至每月15个。',
    metrics: [{ value: '300%↑', label: '编制效率' }, { value: '3x', label: '响应能力' }, { value: '60%↓', label: '审核时间' }],
  },
];

const filteredCases = computed(() => {
  if (activeCategory.value === 'all') return caseData;
  return caseData.filter(c => c.category === activeCategory.value);
});

const openCase = (c: CaseItem) => { selectedCase.value = c; };

let observer: IntersectionObserver | null = null;
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.scroll-reveal').forEach(el => observer!.observe(el));
});
onUnmounted(() => { if (observer) observer.disconnect(); });
</script>
