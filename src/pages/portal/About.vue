<template>
  <div class="min-h-screen bg-white font-sans">
    <Navbar />

    <!-- Hero -->
    <section class="relative pt-36 pb-20 overflow-hidden section-light">
      <div class="absolute inset-0 bg-hero-mesh"></div>
      <div class="absolute inset-0 bg-dot-pattern opacity-40"></div>
      <div class="absolute top-0 right-0 w-[600px] h-[600px] bg-brandBlue/5 rounded-full blur-[120px]"></div>
      <div class="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brandPurple/5 rounded-full blur-[100px]"></div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          <div class="lg:col-span-3 space-y-6 scroll-reveal">
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brandBlue-50 border border-brandBlue/10">
              <div class="w-2 h-2 bg-brandBlue rounded-full animate-pulse"></div>
              <span class="text-sm font-bold text-brandBlue uppercase tracking-wider">SINCE 2013</span>
            </div>
            <h1 class="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
              咨询行业的<br/>
              <span class="bg-gradient-to-r from-brandBlue via-brandPurple to-brandCyan bg-clip-text text-transparent">数字化赋能专家</span>
            </h1>
            <p class="text-xl text-slate-600 leading-relaxed max-w-xl">
              <span class="text-slate-900 font-semibold">北京中宏安科技发展有限公司</span>成立于2013年，以数字化智能工具与数据服务赋能咨询行业，助力客户在智能时代实现<span class="text-brandBlue font-semibold">能力升级与价值增长</span>。
            </p>
            <div class="flex flex-wrap gap-3">
              <span v-for="tag in ['AI智能体库', '专业数据库', '专业工具库', '人才库']" :key="tag"
                class="px-5 py-2 rounded-full bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:border-brandBlue/30 hover:text-brandBlue transition-all cursor-default">
                {{ tag }}
              </span>
            </div>
          </div>

          <!-- 右侧数据卡片 -->
          <div class="lg:col-span-2 scroll-reveal">
            <div class="grid grid-cols-2 gap-4">
              <div v-for="(d, i) in heroStats" :key="d.label"
                class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover-lift"
                :class="i === 2 ? 'col-span-2' : ''">
                <div class="text-4xl font-black mb-1" :class="d.gradient">{{ d.value }}</div>
                <div class="text-sm font-bold text-slate-500">{{ d.label }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 使命 & 愿景 & 价值观 -->
    <section class="py-20 section-alt">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 scroll-reveal">
          <div v-for="mv in missionVision" :key="mv.title"
            class="bg-white rounded-2xl p-8 border border-slate-200 hover-lift">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-12 h-12 rounded-xl flex items-center justify-center shadow-md" :class="mv.iconBg">
                <component :is="mv.icon" class="w-6 h-6 text-white" />
              </div>
              <h3 class="text-xl font-black text-slate-900">{{ mv.title }}</h3>
            </div>
            <p class="text-base text-slate-600 leading-relaxed">{{ mv.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 视频区 + 公司详情 -->
    <section class="py-20 section-light">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="relative group scroll-reveal">
            <div class="relative aspect-video bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <video ref="videoPlayer" class="w-full h-full object-cover" :poster="videoPoster" @click="toggleVideo" controls>
                <source src="/公司介绍.mp4" type="video/mp4">
              </video>
              <div v-if="!isVideoPlaying"
                class="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px] cursor-pointer" @click="toggleVideo">
                <div class="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <svg class="w-7 h-7 text-brandBlue ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div class="space-y-6 scroll-reveal">
            <h2 class="text-3xl md:text-4xl font-black text-slate-900 leading-snug">
              以技术创新驱动<br/>数据治理能力提升
            </h2>
            <p class="text-lg text-slate-600 leading-relaxed">
              公司致力于为咨询行业提供<span class="text-slate-900 font-semibold">"业务场景AI智能体库、专业业务数据库、专业工具库、专业人才库"</span>等产品矩阵，以数字化智能工具与数据服务赋能行业合作伙伴、政企客户和个人，<span class="text-brandBlue font-semibold">共同打造AI时代生态圈</span>。
            </p>
            <div class="flex flex-wrap gap-2">
              <span v-for="tag in ['审计', '财评', '信息化', '大数据', '数据资源']" :key="tag"
                class="px-4 py-2 rounded-lg bg-brandBlue-50 border border-brandBlue/10 text-sm font-bold text-brandBlue">
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 专业团队 -->
    <section class="py-20 section-alt">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 scroll-reveal">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brandBlue-50 border border-brandBlue/10 mb-4">
            <span class="text-sm font-bold text-brandBlue">核心团队</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">专业化复合型团队</h2>
          <p class="text-lg text-slate-600 max-w-3xl mx-auto">
            核心成员来自各大会计师事务所、工程管理公司、政企机构及科技企业，积累<span class="text-slate-900 font-semibold">十余年</span>行业实践经验
          </p>
        </div>
        <div class="grid grid-cols-3 md:grid-cols-5 gap-5 scroll-reveal">
          <div v-for="team in teamFields" :key="team.name"
            class="bg-white rounded-2xl p-6 border border-slate-200 text-center hover-lift">
            <div class="w-14 h-14 mx-auto mb-3 rounded-xl flex items-center justify-center shadow-md" :class="team.iconBg">
              <component :is="team.icon" class="w-6 h-6 text-white" />
            </div>
            <div class="text-sm font-black text-slate-900">{{ team.name }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 1+1+N+3 赋能体系 -->
    <section class="relative py-20 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 overflow-hidden">
      <ParticleCanvas
        :particle-count="60"
        color="rgba(96,165,250,0.4)"
        line-color="rgba(96,165,250,0.1)"
        :max-distance="150"
        :speed="0.3"
        :particle-size="1.5"
        :mouse-radius="200"
      />

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 scroll-reveal">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-4">
            <span class="text-sm font-bold text-blue-200">产品矩阵</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-black text-white mb-3">"1+1+N+3" 一体化赋能体系</h2>
          <p class="text-lg text-blue-200">自主研发智能化产品矩阵，全方位满足客户需求</p>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-5 scroll-reveal">
          <div v-for="item in systemItems" :key="item.num"
            class="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-center">
            <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl text-3xl font-black text-white mb-4 shadow-lg"
              :class="item.bg">
              {{ item.num }}
            </div>
            <h3 class="text-lg font-black text-white mb-1">{{ item.title }}</h3>
            <p class="text-sm text-blue-200 mb-4">{{ item.sub }}</p>
            <div class="flex flex-wrap gap-1.5 justify-center">
              <span v-for="t in item.tags" :key="t" class="px-3 py-1 bg-white/10 rounded-lg text-xs font-bold text-blue-100">{{ t }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 服务客户 -->
    <section class="py-20 section-light">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 scroll-reveal">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brandBlue-50 border border-brandBlue/10 mb-4">
            <span class="text-sm font-bold text-brandBlue">服务客户</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">多源数据融合，服务全业态客户</h2>
          <p class="text-lg text-slate-600 max-w-3xl mx-auto">
            与各部委机关、头部会计师事务所及工程管理公司达成深度合作
          </p>
        </div>
        <div class="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5 scroll-reveal">
          <div v-for="c in clients" :key="c.title"
            class="bg-white rounded-2xl p-5 border border-slate-200 text-center hover-lift">
            <div class="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center shadow-md" :class="c.iconBg">
              <component :is="c.icon" class="w-6 h-6 text-white" />
            </div>
            <div class="text-sm font-black text-slate-900 mb-0.5">{{ c.title }}</div>
            <div class="text-xs text-slate-500">{{ c.subtitle }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 全流程解决方案 -->
    <section class="py-20 section-alt">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 scroll-reveal">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brandBlue-50 border border-brandBlue/10 mb-4">
            <span class="text-sm font-bold text-brandBlue">解决方案</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">全流程综合解决方案</h2>
          <p class="text-lg text-slate-600 max-w-3xl mx-auto">
            构建了"业务智能体及工具、数字化平台、数据服务及数字人才培养"<span class="text-slate-900 font-semibold">四位一体</span>的综合解决方案
          </p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 scroll-reveal">
          <div v-for="sol in solutions" :key="sol.title"
            class="bg-white rounded-2xl p-8 border border-slate-200 hover-lift">
            <div class="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg mb-5" :class="sol.iconBg">
              <component :is="sol.icon" class="w-7 h-7 text-white" />
            </div>
            <h3 class="text-lg font-black text-slate-900 mb-2">{{ sol.title }}</h3>
            <p class="text-sm text-slate-500 mb-4">{{ sol.subtitle }}</p>
            <div class="space-y-2">
              <div v-for="item in sol.items" :key="item" class="flex items-center gap-2 text-sm text-slate-600">
                <div class="w-1.5 h-1.5 rounded-full" :class="sol.dotColor"></div>
                <span class="font-medium">{{ item }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 资质与荣誉 -->
    <section class="py-20 section-light">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 scroll-reveal">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brandBlue-50 border border-brandBlue/10 mb-4">
            <Award class="w-4 h-4 text-brandBlue" />
            <span class="text-sm font-bold text-brandBlue">资质荣誉</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">资质与荣誉</h2>
          <p class="text-lg text-slate-600">专业实力认证，行业信赖之选</p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 scroll-reveal">
          <div v-for="cert in certificates" :key="cert"
            class="bg-white rounded-2xl p-8 border border-slate-200 text-center hover-lift">
            <div class="w-20 h-20 mx-auto mb-4 rounded-2xl bg-brandBlue-50 border border-brandBlue/10 flex items-center justify-center group-hover:border-brandBlue/30 transition-colors">
              <Award class="w-10 h-10 text-brandBlue/30" :stroke-width="1.5" />
            </div>
            <p class="text-base font-bold text-slate-900">{{ cert }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 联系我们 -->
    <section class="py-20 section-alt">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-12 md:p-16 overflow-hidden shadow-xl">
          <ParticleCanvas
            :particle-count="40"
            color="rgba(96,165,250,0.35)"
            line-color="rgba(96,165,250,0.08)"
            :max-distance="120"
            :speed="0.2"
            :particle-size="1.2"
            :mouse-radius="160"
          />
          <div class="absolute inset-0 opacity-10">
            <div class="absolute inset-0" style="background-image: linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px); background-size: 30px 30px;"></div>
          </div>

          <div class="relative z-10">
            <div class="text-center mb-12">
              <h2 class="text-3xl md:text-4xl font-black text-white mb-3">随时准备为您服务</h2>
              <p class="text-lg text-blue-200">无论是产品咨询、技术支持还是商务合作，我们随时期待您的联络</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div v-for="c in contacts" :key="c.label"
                class="flex items-center gap-4 bg-white/5 backdrop-blur-sm rounded-2xl px-6 py-5 border border-white/10 hover:bg-white/10 transition-all">
                <div class="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" :class="c.iconBg">
                  <component :is="c.icon" class="w-6 h-6 text-white" />
                </div>
                <div>
                  <div class="text-xs text-blue-300 font-bold mb-0.5">{{ c.label }}</div>
                  <div class="text-base font-black text-white">{{ c.value }}</div>
                </div>
              </div>
            </div>

            <div class="flex justify-center gap-8">
              <div class="bg-white rounded-2xl p-6 text-center shadow-lg">
                <img src="/images/qrcode/wechat-official.png" alt="微信公众号" class="w-32 h-32 mx-auto rounded-xl border border-slate-200 mb-3 object-contain bg-slate-50" />
                <div class="text-sm font-bold text-slate-900">公司公众号</div>
                <div class="text-xs text-slate-500">扫码关注获取行业资讯</div>
              </div>
              <div class="bg-white rounded-2xl p-6 text-center shadow-lg">
                <img src="/images/qrcode/wechat-work.png" alt="企业微信" class="w-32 h-32 mx-auto rounded-xl border border-slate-200 mb-3 object-contain bg-slate-50" />
                <div class="text-sm font-bold text-slate-900">企业微信</div>
                <div class="text-xs text-slate-500">扫码添加专属顾问</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import Navbar from '../../components/layout/Navbar.vue';
import Footer from '../../components/layout/Footer.vue';
import ParticleCanvas from '../../components/ui/ParticleCanvas.vue';
import {
  Shield, Eye, Target, Award, Phone, Mail, MapPin,
  Building, Calculator, FileText, Factory, Settings, GraduationCap,
  BookOpen, Cpu, Layers, Database, Scale, BarChart3
} from 'lucide-vue-next';

const videoPlayer = ref<HTMLVideoElement | null>(null);
const isVideoPlaying = ref(false);
const videoPoster = ref('');

const toggleVideo = () => {
  if (videoPlayer.value) {
    if (isVideoPlaying.value) { videoPlayer.value.pause(); isVideoPlaying.value = false; }
    else { videoPlayer.value.play(); isVideoPlaying.value = true; }
  }
};

onMounted(() => {
  if (videoPlayer.value) {
    videoPlayer.value.addEventListener('play', () => { isVideoPlaying.value = true; });
    videoPlayer.value.addEventListener('pause', () => { isVideoPlaying.value = false; });
    videoPlayer.value.addEventListener('ended', () => { isVideoPlaying.value = false; });
  }
});

const heroStats = [
  { value: '10+', label: '年行业深耕', gradient: 'bg-gradient-to-r from-brandBlue to-brandCyan bg-clip-text text-transparent' },
  { value: '1万+', label: '服务客户', gradient: 'bg-gradient-to-r from-brandPurple to-brandBlue bg-clip-text text-transparent' },
  { value: '24万+', label: '项目数据积累', gradient: 'bg-gradient-to-r from-brandCyan to-brandBlue bg-clip-text text-transparent' },
];

const missionVision = [
  { title: '使命', desc: '为数字中国保驾护航', icon: Shield, iconBg: 'bg-gradient-to-br from-brandBlue to-brandPurple' },
  { title: '愿景', desc: '成为数据价值化进程中的领先型赋能平台，以技术创新驱动数据治理能力提升', icon: Eye, iconBg: 'bg-gradient-to-br from-brandCyan to-brandBlue' },
  { title: '价值观', desc: '专业、创新、协作、共赢 — 以客户价值为核心，推动数字化转型', icon: Target, iconBg: 'bg-gradient-to-br from-brandPurple to-pink-500' },
];

const teamFields = [
  { name: '审计专家', icon: Scale, iconBg: 'bg-gradient-to-br from-brandBlue to-brandCyan' },
  { name: '财会专家', icon: Calculator, iconBg: 'bg-gradient-to-br from-success to-emerald-600' },
  { name: '采购专家', icon: FileText, iconBg: 'bg-gradient-to-br from-brandPurple to-pink-500' },
  { name: '项目管理', icon: BarChart3, iconBg: 'bg-gradient-to-br from-orange-500 to-red-500' },
  { name: '数据科技', icon: Cpu, iconBg: 'bg-gradient-to-br from-brandCyan to-brandBlue' },
];

const systemItems = [
  { num: '1', title: '智能助手', sub: 'AI 赋能工具', tags: ['审小宝'], bg: 'bg-gradient-to-br from-brandBlue to-brandCyan' },
  { num: '1', title: '一体化平台', sub: '统一管理', tags: ['综合管理平台'], bg: 'bg-gradient-to-br from-brandPurple to-pink-500' },
  { num: 'N', title: '场景智能体', sub: '多场景覆盖', tags: ['审计', '清标', '造价', 'AI'], bg: 'bg-gradient-to-br from-success to-emerald-600' },
  { num: '3', title: '辅助业务', sub: '全方位支持', tags: ['投标', '标注', '培养'], bg: 'bg-gradient-to-br from-orange-500 to-red-500' },
];

const clients = [
  { title: '政府审计', subtitle: '监督检查机构', icon: Building, iconBg: 'bg-gradient-to-br from-brandBlue to-brandCyan' },
  { title: '工程造价', subtitle: '咨询服务机构', icon: Calculator, iconBg: 'bg-gradient-to-br from-success to-emerald-600' },
  { title: '财政发改', subtitle: '综合管理部门', icon: FileText, iconBg: 'bg-gradient-to-br from-brandPurple to-pink-500' },
  { title: '国有企业', subtitle: '大型集团公司', icon: Factory, iconBg: 'bg-gradient-to-br from-orange-500 to-amber-500' },
  { title: '数字化管理', subtitle: '机构', icon: Settings, iconBg: 'bg-gradient-to-br from-brandCyan to-brandBlue' },
  { title: '高校', subtitle: '培训机构', icon: GraduationCap, iconBg: 'bg-gradient-to-br from-indigo-500 to-brandBlue' },
  { title: '行业协会', subtitle: '研究机构', icon: BookOpen, iconBg: 'bg-gradient-to-br from-pink-500 to-rose-500' },
];

const solutions = [
  { title: '业务智能体', subtitle: '智能化工具赋能', icon: Cpu, iconBg: 'bg-gradient-to-br from-brandBlue to-brandCyan', dotColor: 'bg-brandBlue', items: ['AI助手', '场景智能体', '自动化工具'] },
  { title: '数字化工具', subtitle: '流程管控与协同', icon: Layers, iconBg: 'bg-gradient-to-br from-brandPurple to-pink-500', dotColor: 'bg-brandPurple', items: ['一体化平台', '协同管理', '数字化流程'] },
  { title: '数据服务', subtitle: '价值挖掘与建模', icon: Database, iconBg: 'bg-gradient-to-br from-success to-emerald-600', dotColor: 'bg-success', items: ['数据库服务', '智能分析', '价值建模'] },
  { title: '数字人才', subtitle: '能力培养与输出', icon: GraduationCap, iconBg: 'bg-gradient-to-br from-orange-500 to-red-500', dotColor: 'bg-orange-500', items: ['专业培训', '人才库', '能力输出'] },
];

const certificates = ['高新技术企业证书', 'ISO9001质量认证', '软件著作权登记', '行业协会理事单位'];

const contacts = [
  { label: '咨询电话', value: '400-031-3366 / 13263283881（周先生）', icon: Phone, iconBg: 'bg-brandBlue/20' },
  { label: '邮箱', value: 'stevenzhou0321@163.com', icon: Mail, iconBg: 'bg-brandCyan/20' },
  { label: '公司总部', value: '北京市丰台区南苑路5号', icon: MapPin, iconBg: 'bg-brandPurple/20' },
];

let observer: IntersectionObserver | null = null;

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.scroll-reveal').forEach(el => observer!.observe(el));
});

onUnmounted(() => { observer?.disconnect(); });
</script>
