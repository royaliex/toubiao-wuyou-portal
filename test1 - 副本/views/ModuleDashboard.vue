
<template>
  <div class="h-full flex flex-col animate-fadeIn text-slate-900 bg-slate-50 min-h-0 overflow-hidden">
    
    <!-- 1. CASE LIBRARY MODE (SIMILAR_WASTE) - ENHANCED LAYOUT -->
    <div v-if="type === 'SIMILAR_WASTE'" class="flex h-full gap-0 overflow-hidden max-w-full w-full bg-white shadow-xl rounded-xl border border-slate-200">
        <!-- LEFT: List Navigation -->
        <div class="w-[450px] shrink-0 flex flex-col border-r border-slate-200 bg-white">
           <!-- Header & Search -->
           <div class="p-4 border-b border-slate-200 space-y-3">
              <h2 class="text-lg font-bold text-slate-900 flex items-center gap-2">
                 <Database :size="20" class="text-tech-primary"/> 废标案例库
                 <span class="text-xs font-normal text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">{{ filteredWasteCases.length }} 份档案</span>
              </h2>
              
              <div class="flex gap-2">
                 <div class="flex-1 relative">
                    <Search :size="14" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"/>
                    <input type="text" v-model="caseSearch" placeholder="搜索关键词..." class="w-full bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-900 focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/20 outline-none transition-colors placeholder-slate-400" />
                 </div>
                 <button class="px-3 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-tech-primary shadow-sm"><Filter :size="14"/></button>
              </div>

              <!-- Category Pills -->
              <div class="flex flex-wrap gap-2">
                 <button 
                    v-for="cat in wasteCategories" 
                    :key="cat.id"
                    @click="activeWasteCategory = cat.id"
                    class="px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all"
                    :class="activeWasteCategory === cat.id ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-200'"
                 >
                    {{ cat.name }}
                 </button>
              </div>
           </div>

           <!-- List Items -->
           <div class="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-2 bg-white">
              <div 
                 v-for="item in filteredWasteCases" 
                 :key="item.id"
                 @click="selectedCase = item"
                 class="p-4 rounded-xl border cursor-pointer transition-all hover:bg-slate-50 group relative"
                 :class="selectedCase?.id === item.id ? 'bg-tech-primary/5 border-tech-primary/40 shadow-sm' : 'bg-transparent border-transparent hover:border-slate-200'"
              >
                 <!-- Left Highlight Bar -->
                 <div class="absolute left-0 top-3 bottom-3 w-1 rounded-r-full transition-colors" :class="getRiskColor(item.severity)"></div>

                 <div class="pl-3">
                    <div class="flex justify-between items-start mb-1">
                       <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">{{ item.projectType }}</span>
                       <span class="text-[10px] font-mono text-slate-500">{{ item.date }}</span>
                    </div>
                    <h3 class="text-sm font-bold text-slate-900 leading-snug mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">{{ item.title }}</h3>
                    <div class="flex items-center gap-2 text-[10px] text-slate-500">
                       <Map :size="10"/> <span class="text-slate-700">{{ item.region }}</span>
                       <span class="w-px h-3 bg-slate-200"></span>
                       <Coins :size="10"/> <span class="text-slate-700">{{ item.amount }}</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        <!-- RIGHT: Detail Preview -->
        <div class="flex-1 flex flex-col bg-white relative border-l border-slate-200">
           <div v-if="selectedCase" class="flex-1 overflow-y-auto custom-scrollbar p-8 animate-fadeIn">
              
              <!-- Case Header -->
              <div class="border-b border-slate-200 pb-6 mb-6">
                 <div class="flex items-center gap-3 mb-4">
                    <span class="px-3 py-1 rounded text-xs font-bold border" :class="getRiskBadge(selectedCase.severity)">
                       {{ selectedCase.severity === 'FATAL' ? '直接废标' : '严重扣分' }}
                    </span>
                    <span class="text-xs text-slate-500">档案编号: {{ selectedCase.id }}</span>
                 </div>
                 <h1 class="text-2xl font-bold text-slate-900 leading-tight mb-4">{{ selectedCase.title }}</h1>
                 <div class="flex flex-wrap gap-6 text-xs text-slate-500">
                    <div class="flex items-center gap-2"><Building2 :size="14"/> 招标单位：{{ selectedCase.purchaser }}</div>
                    <div class="flex items-center gap-2"><Gavel :size="14"/> 代理机构：{{ selectedCase.agency }}</div>
                    <div class="flex items-center gap-2"><Map :size="14"/> 地区：{{ selectedCase.region }}</div>
                 </div>
              </div>

              <!-- Main Content Grid -->
              <div class="grid grid-cols-1 gap-6">
                 <!-- 1. The Reason (Highlighted) -->
                 <div class="bg-red-50 border border-red-100 rounded-xl p-5">
                    <h3 class="text-sm font-bold text-red-600 mb-3 flex items-center gap-2">
                       <AlertTriangle :size="16"/> 废标/失分核心原因
                    </h3>
                    <p class="text-sm text-slate-800 leading-relaxed">{{ selectedCase.reason }}</p>
                 </div>

                 <!-- 2. Original Clause vs Response -->
                 <div class="grid grid-cols-2 gap-4">
                    <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                       <h3 class="text-xs font-bold text-slate-500 mb-3 flex items-center gap-2 uppercase tracking-wider">
                          <FileText :size="14"/> 招标文件原文
                       </h3>
                       <div class="text-xs text-slate-700 font-mono bg-slate-50 p-3 rounded border border-slate-200 leading-relaxed">
                          {{ selectedCase.clause }}
                       </div>
                    </div>
                    <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                       <h3 class="text-xs font-bold text-slate-500 mb-3 flex items-center gap-2 uppercase tracking-wider">
                          <FileWarning :size="14"/> 投标文件错误响应
                       </h3>
                       <div class="text-xs text-red-600 font-mono bg-red-50 p-3 rounded border border-red-100 leading-relaxed">
                          {{ selectedCase.response }}
                       </div>
                    </div>
                 </div>

                 <!-- 3. Expert Comment & Analysis -->
                 <div class="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <h3 class="text-sm font-bold text-blue-600 mb-3 flex items-center gap-2">
                       <BrainCircuit :size="16"/> AI 深度复盘与建议
                    </h3>
                    <p class="text-sm text-slate-800 leading-relaxed mb-2">{{ selectedCase.analysis }}</p>
                    <ul class="list-disc list-inside text-xs text-slate-600 space-y-1 ml-1">
                       <li v-for="(tip, tIdx) in selectedCase.tips" :key="tIdx">{{ tip }}</li>
                    </ul>
                 </div>
              </div>

           </div>
           
           <!-- Empty State -->
           <div v-else class="flex-1 flex flex-col items-center justify-center text-slate-400">
              <Database :size="48" class="opacity-50 mb-4"/>
              <p>请在左侧选择案例查看详情</p>
           </div>
        </div>
    </div>

    <!-- 2. CREDIT CHECK MODE (CREDIT) -->
    <div v-else-if="type === 'CREDIT'" class="flex flex-col h-full max-w-5xl mx-auto w-full p-6 text-slate-900">
       <!-- Search Hero -->
       <div class="flex flex-col items-center justify-center min-h-[300px] transition-all duration-500" :class="hasSearched ? 'min-h-[120px] flex-row justify-between mb-8' : 'flex-1'">
          <div :class="hasSearched ? 'text-left' : 'text-center mb-8'">
             <h1 class="font-bold text-slate-900 flex items-center gap-3 transition-all" :class="hasSearched ? 'text-2xl' : 'text-4xl'">
                <Scale :size="hasSearched ? 28 : 48" class="text-green-500"/> 企业信用风险穿透
             </h1>
             <p v-if="!hasSearched" class="text-slate-500 mt-4 text-lg">整合工商、司法、税务等多维数据，一键排查投标主体资格风险。</p>
          </div>
          
          <div class="relative transition-all" :class="hasSearched ? 'w-[400px]' : 'w-[600px]'">
             <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search :size="20" class="text-slate-500"/>
             </div>
             <input 
               v-model="creditSearch"
               @keydown.enter="doCreditSearch"
               type="text" 
               class="block w-full pl-11 pr-24 py-4 rounded-xl leading-5 bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/30 transition-all shadow-md"
               placeholder="请输入企业全称或统一社会信用代码"
             />
             <div class="absolute inset-y-0 right-0 flex items-center">
                <button @click="doCreditSearch" class="h-full px-6 text-sm font-bold text-white bg-green-600 hover:bg-green-500 rounded-r-xl transition-colors shadow-md">
                   查询
                </button>
             </div>
          </div>
       </div>

       <!-- Search Results -->
          <div v-if="hasSearched" class="animate-fadeIn pb-10">
          <div class="mb-6 border-l-4 border-l-green-500 bg-white border border-slate-200 rounded-lg p-6 shadow-md">
             <div class="flex justify-between items-start">
                <div class="flex gap-4">
                   <div class="w-16 h-16 rounded bg-white text-green-700 text-2xl font-bold flex items-center justify-center shrink-0 border border-slate-200 shadow-sm">钢</div>
                   <div>
                      <h2 class="text-xl font-bold text-slate-900 flex items-center gap-2">
                         北京钢之杰智控技术有限公司 
                         <span class="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded border border-green-200">存续</span>
                      </h2>
                      <div class="text-sm text-slate-600 mt-1">法定代表人：张三 | 注册资本：5000万人民币 | 成立日期：2010-05-20</div>
                      <div class="flex gap-4 mt-3 text-xs text-slate-600">
                         <div class="px-3 py-1 bg-white border border-slate-200 rounded">统一社会信用代码：91110108MA00xxxxxx</div>
                         <div class="px-3 py-1 bg-white border border-slate-200 rounded">行业：科技推广和应用服务业</div>
                      </div>
                   </div>
                </div>
                <div class="text-center px-6 py-2 bg-green-50 rounded-lg border border-green-200">
                   <div class="text-xs text-green-600 mb-1">综合信用评分</div>
                   <div class="text-3xl font-bold text-green-700 font-mono">92</div>
                </div>
             </div>
          </div>

          <div class="grid grid-cols-3 gap-6">
             <div class="space-y-4">
                <h3 class="font-bold text-slate-900 flex items-center gap-2"><Gavel :size="18" class="text-orange-500"/> 司法风险</h3>
                <div class="p-4 rounded-lg flex justify-between items-center group cursor-pointer hover:border-orange-500/40 bg-white border border-slate-200 shadow-sm">
                   <span class="text-sm text-slate-600">失信被执行人</span>
                   <span class="font-bold text-slate-900">0</span>
                </div>
                <div class="p-4 rounded-lg flex justify-between items-center group cursor-pointer hover:border-orange-500/40 bg-white border border-slate-200 shadow-sm">
                   <span class="text-sm text-slate-600">被执行人</span>
                   <span class="font-bold text-slate-900">0</span>
                </div>
                <div class="p-4 rounded-lg flex justify-between items-center group cursor-pointer hover:border-orange-500/40 bg-white border border-slate-200 shadow-sm">
                   <span class="text-sm text-slate-600">裁判文书</span>
                   <span class="font-bold text-slate-700">2</span>
                </div>
             </div>

             <div class="space-y-4">
                <h3 class="font-bold text-slate-900 flex items-center gap-2"><Building2 :size="18" class="text-blue-500"/> 经营风险</h3>
                <div class="p-4 rounded-lg flex justify-between items-center group cursor-pointer hover:border-blue-500/40 bg-white border border-slate-200 shadow-sm">
                   <span class="text-sm text-slate-600">经营异常</span>
                   <span class="font-bold text-slate-900">0</span>
                </div>
                <div class="p-4 rounded-lg flex justify-between items-center group cursor-pointer hover:border-blue-500/40 bg-white border border-slate-200 shadow-sm">
                   <span class="text-sm text-slate-600">行政处罚</span>
                   <span class="font-bold text-orange-500">1</span>
                </div>
                <div class="p-4 rounded-lg flex justify-between items-center group cursor-pointer hover:border-blue-500/40 bg-white border border-slate-200 shadow-sm">
                   <span class="text-sm text-slate-600">税收违法</span>
                   <span class="font-bold text-slate-900">0</span>
                </div>
             </div>

             <div class="space-y-4">
                <h3 class="font-bold text-slate-900 flex items-center gap-2"><FileWarning :size="18" class="text-red-500"/> 招投标专项风险</h3>
                <div class="p-4 rounded-lg flex justify-between items-center group cursor-pointer hover:border-red-500/40 border border-red-200 bg-red-50 shadow-sm">
                   <span class="text-sm text-slate-700">政府采购严重违法失信</span>
                   <span class="font-bold text-green-600">无记录</span>
                </div>
                <div class="p-4 rounded-lg flex justify-between items-center group cursor-pointer hover:border-red-500/40 border border-red-200 bg-red-50 shadow-sm">
                   <span class="text-sm text-slate-700">工程建设黑名单</span>
                   <span class="font-bold text-green-600">无记录</span>
                </div>
             </div>
          </div>
       </div>
    </div>

    <!-- 3. DEFAULT/OTHER MODES (Original List View) -->
    <div v-else class="max-w-6xl mx-auto w-full p-6">
        <!-- Hero Header -->
        <div class="bg-white rounded-xl p-8 mb-8 shadow-lg relative overflow-hidden border border-slate-200">
          <div class="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-500/10 blur-[80px] rounded-full pointer-events-none"></div>

          <div class="flex flex-col relative z-10">
            <div class="flex items-start gap-6 mb-8">
               <div 
                 class="w-16 h-16 rounded-xl flex items-center justify-center shrink-0 border shadow-sm"
                 :class="type === 'RISK' ? 'bg-red-500/10 text-red-500 border-red-500/30' : 'bg-blue-500/10 text-blue-600 border-blue-500/30'"
               >
                 <component :is="iconComponent" :size="32" />
               </div>
               <div class="flex-1">
                 <h1 class="text-3xl font-bold text-slate-900 mb-2 tracking-tight">{{ info.title }}</h1>
                 <p class="text-slate-600 max-w-2xl leading-relaxed text-sm">{{ info.desc }}</p>
               </div>
            </div>

            <!-- Stats (Original logic preserved) -->
            <div v-if="type === 'RISK'" class="flex items-center gap-6 mt-6 bg-red-500/5 border border-red-500/20 p-4 rounded-lg">
               <div class="p-3 bg-red-500/15 rounded-full text-red-500 animate-pulse"><Siren :size="24" /></div>
               <div>
                  <div className="text-red-600 font-bold text-lg">发现 2 个高危风险项目</div>
                  <div className="text-red-500 text-sm">建议立即处理，避免直接废标。</div>
               </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <div 
             v-for="project in projects" 
             :key="project.id" 
             class="flex flex-col p-5 group relative overflow-hidden bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-lg transition-all cursor-pointer hover:border-blue-500/30 hover:-translate-y-1"
             @click="emit('selectProject', project.id)"
           >
             <div class="flex justify-between items-start mb-3">
               <div class="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs" :class="project.status === 'RISK_HIGH' ? 'bg-red-600' : 'bg-blue-600'">{{ project.name.charAt(0) }}</div>
               <span class="text-xs font-mono text-slate-500 bg-white px-2 py-1 rounded border border-slate-200">{{ project.code.split('-').pop() }}</span>
             </div>
             <h4 class="font-bold text-slate-900 text-sm leading-snug group-hover:text-blue-600 transition-colors line-clamp-2 h-10">{{ project.name }}</h4>
             <button class="mt-4 w-full py-2 bg-white border border-slate-200 text-slate-600 rounded text-xs font-medium group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-sm">
               进入诊断 <ChevronRight :size="12" />
             </button>
           </div>
        </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, inject, onMounted } from 'vue';
import { MOCK_PROJECTS } from '../constants.js'; 
import Card from '../components/Card.vue';
import { 
  FileSearch, ShieldAlert, BarChart3, Briefcase, SearchCheck, History, CalendarClock, Scale, LayoutDashboard,
  Siren, Loader2, CheckCircle2, Zap, ListTodo, ChevronRight, Search, PieChart, Wand2, Database, FileText, AlertTriangle, Gavel, Building2, FileWarning, Filter, Map, Coins, BrainCircuit
} from '../components/Icons.js';

const emit = defineEmits(['selectProject']);
const type = inject('currentModuleType', ref('DEFAULT'));
const info = inject('currentModuleInfo', ref({ title: '模块', desc: '' }));
const showToast = inject('showToast');

const projects = computed(() => MOCK_PROJECTS || []);

// --- Logic for WASTE LIBRARY ---
const activeWasteCategory = ref('ALL');
const caseSearch = ref('');
const selectedCase = ref(null);

const wasteCategories = [
   { id: 'ALL', name: '全部' },
   { id: 'QUAL', name: '资格审查' },
   { id: 'TECH', name: '技术参数' },
   { id: 'BIZ', name: '商务评分' },
   { id: 'FORMAT', name: '格式规范' },
];

// Rich Mock Data (10+ Items)
const wasteCasesMock = [
    { 
        id: 'CAS-230901', type: 'QUAL', severity: 'FATAL', 
        title: '项目经理社保缴纳单位不一致导致废标', 
        projectType: '安防监控', date: '2023-09-15', region: '北京市', amount: '850万',
        purchaser: '北京市某区公安分局', agency: '中招国际招标有限公司',
        clause: '拟派项目经理需提供在本单位缴纳的近半年社保证明。', 
        response: '提供的社保缴纳证明单位为“XX集团有限公司”（上级母公司），而非投标主体“XX集团北京分公司”。',
        reason: '项目经理社保缴纳单位为上级集团公司，而非投标主体分公司，被判定为资格不符。根据招标文件“投标人资格要求”第3条，此为实质性偏离。',
        analysis: '虽然母子公司存在隶属关系，但在招投标法律关系中，独立法人主体必须严格对应。未提供借调证明或社保代缴协议通常会被判定无效。',
        tips: ['核对社保缴纳主体是否完全一致', '如由总公司代缴，需提前咨询并在标书中附带相关证明']
    },
    { 
        id: 'CAS-230812', type: 'QUAL', severity: 'FATAL', 
        title: '安全生产许可证过期未续期', 
        projectType: '建筑工程', date: '2023-08-20', region: '上海市', amount: '1200万',
        purchaser: '上海市教育基建管理中心', agency: '上海国际招标有限公司',
        clause: '具备有效的安全生产许可证。', 
        response: '证书有效期截止到开标前一天（2023-08-19），投标文件中仅附带了“延期申请受理单”。',
        reason: '证书有效期截止到开标前一天，且招标文件未明确说明“受理单”可作为有效凭证，评标委员会认定证书失效。',
        analysis: '证书有效期是硬性指标。受理单在法律效力上不等同于证书原件，除非招标文件有特殊宽限说明。',
        tips: ['建立证书到期预警机制', '提前至少3个月办理续期']
    },
    { 
        id: 'CAS-230705', type: 'TECH', severity: 'FATAL', 
        title: '核心参数负偏离（分布式事务支持）', 
        projectType: '信息化', date: '2023-07-05', region: '浙江省', amount: '560万',
        purchaser: '杭州市大数据局', agency: '浙江省成套工程有限公司',
        clause: '★数据库必须支持分布式事务（Global Transaction）。', 
        response: '技术偏离表中应答为“部分支持（通过应用层实现）”，且未提供数据库层面的功能截图。',
        reason: '技术偏离表中应答为“部分支持”，被认定为实质性条款不满足。招标要求的是数据库内核级支持，而非应用层封装。',
        analysis: '带★号条款为“一票否决”项，必须逐字逐句响应，且技术支撑材料（截图、官网链接）必须闭环。',
        tips: ['对★号条款进行逐项复核', '避免使用“部分支持”、“基本满足”等模糊词汇']
    },
    { 
        id: 'CAS-231011', type: 'FORMAT', severity: 'FATAL', 
        title: '电子签章缺失导致无效投标', 
        projectType: '通用', date: '2023-10-11', region: '江苏省', amount: '220万',
        purchaser: '南京市鼓楼区政府', agency: '江苏省设备采购中心',
        clause: '投标文件所有页面需加盖电子公章，法定代表人签字页需加盖法人名章。', 
        response: '技术标附件（检测报告扫描件）共50页，仅首页盖章，后续页面未加盖骑缝章或单页章。',
        reason: '技术标附件（检测报告扫描件）未加盖投标人电子公章。虽然主体文件已盖章，但附件作为标书组成部分，同样受格式约束。',
        analysis: '电子招投标系统中，通常有一键签章功能，但附件上传往往需要手动操作，容易遗漏。',
        tips: ['使用PDF编辑器的批量盖章功能', '封标前逐页人工翻阅检查']
    },
    { 
        id: 'CAS-230620', type: 'TECH', severity: 'SCORE_LOSS', 
        title: '演示环境崩溃导致技术归零', 
        projectType: '软件开发', date: '2023-06-20', region: '广东省', amount: '450万',
        purchaser: '深圳市福田区科创局', agency: '深圳市国际招标中心',
        clause: '需现场演示系统功能，演示时间不超过20分钟。', 
        response: '演示过程中，因现场网络波动，系统登录页面无法加载，重试3次失败。',
        reason: '演示过程中出现无法登陆情况，技术演示分（10分）归零。虽然标书写得很好，但现场事故导致总分落后。',
        analysis: '现场演示环境不可控因素多（网络、投影、电源）。',
        tips: ['准备离线版演示环境（本地部署）', '录制备用视频以防万一']
    },
    { 
        id: 'CAS-230515', type: 'BIZ', severity: 'FATAL', 
        title: '投标报价超过最高限价', 
        projectType: '服务采购', date: '2023-05-15', region: '四川省', amount: '80万',
        purchaser: '成都市文旅集团', agency: '四川国际招标',
        clause: '最高投标限价为 800,000.00 元。', 
        response: '投标报价一览表中填写金额为 800,001.00 元。',
        reason: '仅超出限价 1 元，但触犯了“超过最高限价无效”的红线，直接废标。',
        analysis: '低级计算错误或手误。可能是Excel公式自动进位导致，也可能是输入错误。',
        tips: ['报价表金额需三人交叉复核', '注意Excel保留小数位的显示与实际值差异']
    },
    { 
        id: 'CAS-230402', type: 'FORMAT', severity: 'FATAL', 
        title: '联合体协议书格式错误', 
        projectType: '工程建设', date: '2023-04-02', region: '湖北省', amount: '2.5亿',
        purchaser: '武汉地铁集团', agency: '湖北设备招标',
        clause: '联合体牵头人需在协议书中明确，并由所有成员法定代表人签字盖章。', 
        response: '联合体成员方的签字处，仅盖了公章，未见法定代表人签字或人名章。',
        reason: '协议书签字盖章不全，法律效力不足，联合体资格被否决。',
        analysis: '联合体投标涉及多方主体，文件流转周期长，签字盖章环节最易出纰漏。',
        tips: ['提前一周完成联合体协议签署', '明确牵头人与成员方的责权']
    },
    { 
        id: 'CAS-230310', type: 'QUAL', severity: 'FATAL', 
        title: '同类业绩金额不达标', 
        projectType: 'IT运维', date: '2023-03-10', region: '湖南省', amount: '300万',
        purchaser: '长沙市税务局', agency: '湖南国联招标',
        clause: '近三年至少具有一个合同金额在 200 万元及以上的类似业绩。', 
        response: '提供了一份合同，总金额为 300 万，但包含硬件采购 150 万，运维服务费仅 150 万。',
        reason: '招标文件要求的是“类似业绩”（运维），需剔除硬件采购部分。运维部分金额 150万 < 200万，业绩无效。',
        analysis: '对于混合型合同，评审专家会依据分项报价表拆解认定。',
        tips: ['仔细甄别业绩的“有效部分”金额', '提供能佐证金额构成的补充材料']
    },
    { 
        id: 'CAS-230228', type: 'TECH', severity: 'SCORE_LOSS', 
        title: '非核心参数负偏离过多', 
        projectType: '设备采购', date: '2023-02-28', region: '陕西省', amount: '150万',
        purchaser: '西安交通大学', agency: '陕西省采购招标',
        clause: '一般技术参数（非★），每项负偏离扣 2 分。', 
        response: '共有 5 项一般参数（如设备尺寸、噪音分贝）出现了细微负偏离。',
        reason: '虽未废标，但技术分累计扣除 10 分，导致综合排名跌至第三，错失中标机会。',
        analysis: '不要忽视非关键指标。积少成多，同样致命。',
        tips: ['逐条应答所有技术参数', '尽量争取正偏离或无偏离']
    },
    { 
        id: 'CAS-230115', type: 'BIZ', severity: 'FATAL', 
        title: '中小企业声明函填写不实', 
        projectType: '政府采购', date: '2023-01-15', region: '山东省', amount: '60万',
        purchaser: '青岛市海洋局', agency: '海逸恒安',
        clause: '本项目专门面向中小企业采购，需提供声明函。', 
        response: '填写了《中小企业声明函》，但从业人员数量填报为 500 人（超过了“软件和信息技术服务业”300人的小型标准）。',
        reason: '填报数据与《中小企业划型标准规定》冲突，被认定为不符合中小企业资格，且涉嫌虚假应标。',
        analysis: '中小企业划型标准各行业不同，需严格对照工信部文件填写。',
        tips: ['对照《统计上大中小微型企业划分办法》', '切勿随意填写数据']
    }
];

const filteredWasteCases = computed(() => {
    let list = wasteCasesMock;
    if (activeWasteCategory.value !== 'ALL') {
        list = list.filter(c => c.type === activeWasteCategory.value);
    }
    if (caseSearch.value) {
        const k = caseSearch.value.toLowerCase();
        list = list.filter(c => c.title.toLowerCase().includes(k) || c.reason.toLowerCase().includes(k));
    }
    return list;
});

// Auto select first
onMounted(() => {
    if (wasteCasesMock.length > 0) selectedCase.value = wasteCasesMock[0];
});

const getRiskColor = (sev) => sev === 'FATAL' ? 'bg-red-500' : 'bg-orange-500';
const getRiskBadge = (sev) => sev === 'FATAL' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-orange-500/10 text-orange-400 border-orange-500/20';

// --- Logic for CREDIT CHECK ---
const creditSearch = ref('');
const hasSearched = ref(false);

const doCreditSearch = () => {
    if(!creditSearch.value) return;
    showToast('查询中...', '正在连接工商大数据中心', 'loading', 1000);
    setTimeout(() => {
        hasSearched.value = true;
    }, 1000);
};

// --- General Icon Logic ---
const iconComponent = computed(() => {
  switch(type.value) {
    case 'PARSING': return FileSearch;
    case 'RISK': return ShieldAlert;
    case 'SCORE': return BarChart3;
    case 'GUIDANCE': return Wand2;
    case 'CHECK': return SearchCheck;
    case 'SIMILAR_WASTE': return Database;
    case 'PLANNING': return CalendarClock;
    case 'CREDIT': return Scale;
    default: return LayoutDashboard;
  }
});
</script>