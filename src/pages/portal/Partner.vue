<template>
  <div class="min-h-screen bg-white font-sans">
    <Navbar />

    <!-- Hero -->
    <section class="relative pt-40 pb-20 overflow-hidden section-alt">
      <div class="absolute inset-0 bg-hero-mesh"></div>
      <div class="absolute inset-0 bg-dot-pattern opacity-30"></div>
      <ParticleCanvas
        :particle-count="40"
        color="rgba(59,130,246,0.25)"
        line-color="rgba(59,130,246,0.06)"
        :max-distance="120"
        :speed="0.25"
        :particle-size="1.5"
        :mouse-radius="160"
      />
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brandBlue-50 border border-brandBlue/10 mb-6">
          <Handshake class="w-4 h-4 text-brandBlue" />
          <span class="text-sm font-bold text-brandBlue">招商合作</span>
        </div>
        <h1 class="text-4xl md:text-5xl font-black text-slate-900 mb-4">
          招商合作，<span class="bg-gradient-to-r from-brandBlue to-brandPurple bg-clip-text text-transparent">共赢未来</span>
        </h1>
        <p class="text-lg text-slate-600 max-w-2xl mx-auto">
          加入投标无忧合作伙伴生态，共享数字化投标市场蓝海
        </p>
      </div>
    </section>

    <!-- 合作模式 -->
    <section class="py-24 section-light">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 scroll-reveal">
          <h2 class="text-3xl font-black text-slate-900 mb-3">灵活合作模式</h2>
          <p class="text-lg text-slate-600">三种合作模式，满足不同规模合作需求</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="mode in cooperationModes" :key="mode.title" class="bg-white rounded-2xl p-8 border border-slate-200 hover-lift scroll-reveal text-center relative overflow-hidden">
            <div v-if="mode.recommended" class="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-brandBlue to-brandPurple rounded-full text-xs font-bold text-white">推荐</div>
            <div class="w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center shadow-lg" :class="mode.iconBg">
              <component :is="mode.icon" class="w-8 h-8 text-white" />
            </div>
            <h3 class="text-xl font-black text-slate-900 mb-3">{{ mode.title }}</h3>
            <p class="text-sm text-slate-600 mb-6 leading-relaxed">{{ mode.desc }}</p>
            <ul class="space-y-3 text-left">
              <li v-for="item in mode.features" :key="item" class="flex items-start gap-2 text-sm text-slate-600">
                <Check class="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 合作优势 -->
    <section class="py-24 section-alt">
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 scroll-reveal">
          <h2 class="text-3xl font-black text-slate-900 mb-3">合作伙伴<span class="bg-gradient-to-r from-brandBlue to-brandPurple bg-clip-text text-transparent">专属优势</span></h2>
          <p class="text-lg text-slate-600">全方位赋能，助您快速拓展市场</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="adv in advantages" :key="adv.title" class="bg-white rounded-2xl p-6 border border-slate-200 hover-lift scroll-reveal">
            <div class="w-12 h-12 rounded-xl mb-4 flex items-center justify-center shadow-md" :class="adv.iconBg">
              <component :is="adv.icon" class="w-6 h-6 text-white" />
            </div>
            <h4 class="text-base font-black text-slate-900 mb-2">{{ adv.title }}</h4>
            <p class="text-sm text-slate-600">{{ adv.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 合作要求 -->
    <section class="py-24 section-light">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div class="scroll-reveal">
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brandBlue-50 border border-brandBlue/10 mb-6">
              <span class="text-sm font-bold text-brandBlue">合作门槛</span>
            </div>
            <h2 class="text-3xl font-black text-slate-900 mb-6">我们期望的合作伙伴</h2>
            <div class="space-y-5">
              <div v-for="req in requirements" :key="req.title" class="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 hover:border-brandBlue/20 transition-colors">
                <div class="w-10 h-10 rounded-xl bg-brandBlue-50 flex items-center justify-center flex-shrink-0">
                  <component :is="req.icon" class="w-5 h-5 text-brandBlue" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900 mb-1">{{ req.title }}</h4>
                  <p class="text-sm text-slate-600">{{ req.desc }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- 合作流程 -->
          <div class="scroll-reveal">
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brandPurple/10 border border-brandPurple/10 mb-6">
              <span class="text-sm font-bold text-brandPurple">合作流程</span>
            </div>
            <h2 class="text-3xl font-black text-slate-900 mb-6">四步成为合作伙伴</h2>
            <div class="space-y-6">
              <div v-for="(step, idx) in flowSteps" :key="step.title" class="flex items-start gap-4">
                <div class="flex flex-col items-center">
                  <div class="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm" :class="step.bg">
                    {{ idx + 1 }}
                  </div>
                  <div v-if="idx < flowSteps.length - 1" class="w-0.5 h-12 bg-gradient-to-b from-brandBlue/20 to-transparent mt-1"></div>
                </div>
                <div class="pt-1">
                  <h4 class="font-bold text-slate-900 mb-1">{{ step.title }}</h4>
                  <p class="text-sm text-slate-600">{{ step.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 招商政策 -->
    <section class="py-24 section-alt">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 scroll-reveal">
          <h2 class="text-3xl font-black text-slate-900 mb-3">招商核心政策</h2>
          <p class="text-lg text-slate-600">透明公正，利益共享</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div v-for="policy in policies" :key="policy.title" class="bg-white rounded-2xl p-6 border border-slate-200 hover-lift scroll-reveal">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center" :class="policy.iconBg">
                <component :is="policy.icon" class="w-5 h-5 text-white" />
              </div>
              <h4 class="font-black text-slate-900">{{ policy.title }}</h4>
            </div>
            <ul class="space-y-2">
              <li v-for="item in policy.items" :key="item" class="text-sm text-slate-600 flex items-start gap-2">
                <span class="text-brandBlue mt-1">•</span>
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 合作申请表单 -->
    <section class="py-24 section-light">
      <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 scroll-reveal">
          <h2 class="text-3xl font-black text-slate-900 mb-3">提交合作申请</h2>
          <p class="text-lg text-slate-600">填写以下信息，我们的招商经理将在24小时内与您联系</p>
        </div>

        <div v-if="!formSubmitted" class="bg-white rounded-2xl p-8 border border-slate-200 shadow-lg scroll-reveal">
          <div class="space-y-5">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label class="block text-sm font-bold text-slate-700 mb-1.5">公司名称 <span class="text-danger">*</span></label>
                <input v-model="partnerForm.company" type="text" class="w-full text-sm border border-slate-200 rounded-xl px-4 py-3 focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/10 outline-none transition-all" placeholder="请输入公司全称">
              </div>
              <div>
                <label class="block text-sm font-bold text-slate-700 mb-1.5">联系人 <span class="text-danger">*</span></label>
                <input v-model="partnerForm.name" type="text" class="w-full text-sm border border-slate-200 rounded-xl px-4 py-3 focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/10 outline-none transition-all" placeholder="您的姓名">
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label class="block text-sm font-bold text-slate-700 mb-1.5">联系电话 <span class="text-danger">*</span></label>
                <input v-model="partnerForm.phone" type="tel" class="w-full text-sm border border-slate-200 rounded-xl px-4 py-3 focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/10 outline-none transition-all" placeholder="手机号码">
              </div>
              <div>
                <label class="block text-sm font-bold text-slate-700 mb-1.5">电子邮箱</label>
                <input v-model="partnerForm.email" type="email" class="w-full text-sm border border-slate-200 rounded-xl px-4 py-3 focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/10 outline-none transition-all" placeholder="business@example.com">
              </div>
            </div>
            <div>
              <label class="block text-sm font-bold text-slate-700 mb-1.5">合作意向</label>
              <select v-model="partnerForm.type" class="w-full text-sm border border-slate-200 rounded-xl px-4 py-3 focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/10 outline-none transition-all bg-white">
                <option value="">请选择合作模式</option>
                <option value="agent">代理商合作</option>
                <option value="regional">区域合作</option>
                <option value="strategic">战略合作</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-bold text-slate-700 mb-1.5">补充说明</label>
              <textarea v-model="partnerForm.message" rows="3" class="w-full text-sm border border-slate-200 rounded-xl px-4 py-3 focus:border-brandBlue focus:ring-2 focus:ring-brandBlue/10 outline-none transition-all resize-none" placeholder="请简述您的资源优势或合作想法"></textarea>
            </div>
            <button 
              @click="handlePartnerSubmit"
              :disabled="submitting"
              class="w-full py-3.5 bg-gradient-to-r from-brandBlue to-brandPurple rounded-xl font-bold text-white hover:opacity-90 disabled:opacity-50 transition-all shadow-lg shadow-brandBlue/20"
            >
              {{ submitting ? '提交中...' : '提交合作申请' }}
            </button>
          </div>
        </div>

        <div v-else class="bg-white rounded-2xl p-12 border border-slate-200 shadow-lg text-center scroll-reveal">
          <div class="w-20 h-20 mx-auto mb-6 bg-success/10 rounded-full flex items-center justify-center">
            <Check class="w-10 h-10 text-success" />
          </div>
          <h3 class="text-2xl font-black text-slate-900 mb-2">申请已提交</h3>
          <p class="text-slate-600 mb-8">招商经理将在24小时内与您联系，请保持电话畅通</p>
          <div class="bg-slate-50 rounded-xl p-6 inline-block">
            <div class="text-sm text-slate-500 mb-2">招商热线</div>
            <div class="text-3xl font-black text-brandBlue font-mono">400-031-3366 / 13263283881</div>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue';
import { 
  Handshake, Check, Users, Globe, Zap, Award, Target, Building2,
  DollarSign, GraduationCap, Megaphone, HeartHandshake, ShieldCheck,
  BarChart3, BookOpen, Phone
} from 'lucide-vue-next';
import Navbar from '../../components/layout/Navbar.vue';
import Footer from '../../components/layout/Footer.vue';
import ParticleCanvas from '../../components/ui/ParticleCanvas.vue';
import { useToast } from '../../composables/useToast';
import { useConsultForm } from '../../composables/useConsultForm';

const toast = useToast();
const { addConsultForm } = useConsultForm();
const formSubmitted = ref(false);
const submitting = ref(false);
const partnerForm = reactive({ company: '', name: '', phone: '', email: '', type: '', message: '' });

const cooperationModes = [
  {
    title: '代理商合作', icon: Users, iconBg: 'bg-gradient-to-br from-brandBlue to-brandPurple',
    desc: '成为投标无忧在当地的授权代理商，享受区域保护政策和丰厚返利',
    recommended: false,
    features: ['区域独家授权保护', '阶梯式返利政策', '完整产品培训支持', '市场推广物料支持'],
  },
  {
    title: '区域合作', icon: Globe, iconBg: 'bg-gradient-to-br from-brandPurple to-pink-500',
    desc: '面向省级/市级区域的深度合作模式，共同开拓区域市场',
    recommended: true,
    features: ['省/市级独家经营权', '专属商务经理对接', '定制化解决方案', '联合品牌推广'],
  },
  {
    title: '战略合作', icon: Zap, iconBg: 'bg-gradient-to-br from-brandCyan to-brandBlue',
    desc: '面向行业协会、大型企业集团的战略级合作，实现资源互补',
    recommended: false,
    features: ['技术深度合作', '产品联合开发', '资源互换共享', '股权合作可谈'],
  },
];

const advantages = [
  { title: '产品技术支持', icon: ShieldCheck, iconBg: 'bg-gradient-to-br from-brandBlue to-brandPurple', desc: '专属技术团队提供实施部署、定制开发全方位技术保障' },
  { title: '品牌背书赋能', icon: Award, iconBg: 'bg-gradient-to-br from-brandPurple to-pink-500', desc: '共享中宏安科技品牌信誉和行业影响力，快速建立市场信任' },
  { title: '培训体系完善', icon: GraduationCap, iconBg: 'bg-gradient-to-br from-brandCyan to-brandBlue', desc: '产品知识、销售技巧、实施运维系统化培训，确保团队专业' },
  { title: '丰厚返利激励', icon: DollarSign, iconBg: 'bg-gradient-to-br from-success to-emerald-600', desc: '行业领先的分成比例，阶梯式激励政策，合作越深利润越高' },
];

const requirements = [
  { title: '行业资源', icon: Building2, desc: '拥有政企客户资源或相关行业人脉网络' },
  { title: '市场能力', icon: Megaphone, desc: '具备区域市场开拓和客户维护能力' },
  { title: '团队配置', icon: Users, desc: '有专职销售团队和基础技术支持人员' },
  { title: '合作意愿', icon: HeartHandshake, desc: '认同投标无忧产品理念，愿意长期合作发展' },
];

const flowSteps = [
  { title: '提交申请', desc: '填写合作申请表，介绍您的公司和资源优势', bg: 'bg-gradient-to-br from-brandBlue to-brandPurple' },
  { title: '资质审核', desc: '我们将在3个工作日内完成审核，进行初步沟通', bg: 'bg-gradient-to-br from-brandPurple to-pink-500' },
  { title: '签约培训', desc: '签署合作协议，参加系统化产品和销售培训', bg: 'bg-gradient-to-br from-brandCyan to-brandBlue' },
  { title: '正式运营', desc: '获取专属资源，开始区域市场拓展', bg: 'bg-gradient-to-br from-success to-emerald-600' },
];

const policies = [
  {
    title: '返利政策', icon: DollarSign, iconBg: 'bg-gradient-to-br from-success to-emerald-600',
    items: ['首年签约达标即享基础返利', '年度超额完成享阶梯式奖励', '新客户首单额外激励', '年终冲刺特别奖金池'],
  },
  {
    title: '区域保护', icon: ShieldCheck, iconBg: 'bg-gradient-to-br from-brandBlue to-brandPurple',
    items: ['签约区域内独家经营权', '禁止窜货跨区域销售', '区域冲突协调机制', '老客户续费保护权益'],
  },
  {
    title: '市场支持', icon: BarChart3, iconBg: 'bg-gradient-to-br from-brandPurple to-pink-500',
    items: ['联合举办行业活动/沙龙', '提供市场推广物料和方案', '线上线索分配', '大客户联合攻关支持'],
  },
  {
    title: '培训赋能', icon: BookOpen, iconBg: 'bg-gradient-to-br from-brandCyan to-brandBlue',
    items: ['新伙伴入门培训（线上/线下）', '季度产品更新培训', '销售话术与案例分享', '技术实施认证体系'],
  },
];

const cooperationTypeMap: Record<string, string> = {
  agent: '代理商合作', regional: '区域合作', tech: '技术合作', oem: 'OEM合作',
};

const handlePartnerSubmit = async () => {
  if (submitting.value) return;
  if (!partnerForm.company || !partnerForm.name || !partnerForm.phone) {
    toast.error('请填写必填信息（公司名称、联系人、联系电话）');
    return;
  }
  submitting.value = true;
  await new Promise(r => setTimeout(r, 1200));

  addConsultForm({
    source: 'partner',
    sourceLabel: '招商合作',
    company: partnerForm.company,
    name: partnerForm.name,
    phone: partnerForm.phone,
    ip: '192.168.1.' + Math.floor(Math.random() * 255),
    email: partnerForm.email || undefined,
    cooperationType: cooperationTypeMap[partnerForm.type] || partnerForm.type || undefined,
    message: partnerForm.message || undefined,
  });

  formSubmitted.value = true;
  submitting.value = false;
  toast.success('合作申请已提交！');
};

let observer: IntersectionObserver | null = null;
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.scroll-reveal').forEach(el => observer!.observe(el));
});
onUnmounted(() => { if (observer) observer.disconnect(); });
</script>
