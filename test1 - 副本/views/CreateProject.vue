
<template>
  <div class="max-w-4xl mx-auto animate-fadeIn mt-10">
    <Card className="min-h-[500px] flex flex-col border-2 border-slate-200 bg-white shadow-xl relative overflow-hidden">
      
      <!-- 1. Initial State: Drop Zone -->
      <div v-if="status === 'IDLE'" class="flex-1 flex flex-col items-center justify-center p-12 transition-all">
         <div 
            class="relative w-64 h-64 flex items-center justify-center group cursor-pointer"
            @dragover.prevent="isDragging = true"
            @dragleave="isDragging = false"
            @drop.prevent="handleDrop"
            @click="handleManualSelect"
         >
            <!-- Pulsing Rings -->
            <div class="absolute inset-0 rounded-full border border-tech-primary/30 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
            <div class="absolute inset-4 rounded-full border border-tech-primary/20 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite_1.5s]"></div>
            <div class="absolute inset-0 rounded-full bg-tech-primary/10 group-hover:bg-tech-primary/20 transition-colors border-2 border-tech-primary/30 flex items-center justify-center scale-95 group-hover:scale-100 transition-transform duration-500">
               <UploadCloud :size="64" class="text-tech-primary group-hover:scale-110 transition-transform duration-300" />
            </div>
         </div>
         <h2 class="text-2xl font-bold text-slate-900 mt-8 mb-2">拖入招标文件 即可开始</h2>
         <p class="text-slate-600 text-sm max-w-md text-center">系统将自动识别项目名称、编号及核心评分标准。支持 .pdf, .doc, .docx 格式。</p>
      </div>

      <!-- 2. Scanning State: AI Processing Animation -->
      <div v-if="status === 'SCANNING'" class="flex-1 flex flex-col items-center justify-center p-12 relative">
         <!-- Scanning Effect Line -->
         <div class="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
            <div class="w-full h-1 bg-tech-primary shadow-[0_0_20px_#0ea5e9] absolute top-0 animate-[scan_2s_linear_infinite]"></div>
         </div>

         <div class="w-full max-w-md space-y-6">
            <div class="flex items-center gap-4 bg-white p-4 rounded-lg border-2 border-slate-200 shadow-sm">
               <div class="w-12 h-12 bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center">
                  <FileText :size="24" class="text-slate-600" />
               </div>
               <div class="flex-1 min-w-0">
                  <div class="text-sm text-slate-900 font-bold truncate">招标文件_20231025.pdf</div>
                  <div class="text-xs text-slate-500">4.2 MB</div>
               </div>
               <Loader2 :size="20" class="text-tech-primary animate-spin" />
            </div>

            <!-- Terminal Logs -->
            <div class="bg-slate-900 rounded-lg p-4 font-mono text-xs h-48 overflow-y-auto border-2 border-slate-700 flex flex-col-reverse shadow-inner">
               <div v-for="(log, i) in logs" :key="i" class="mb-1" :class="log.color || 'text-slate-300'">
                  <span class="opacity-50 mr-2">[{{ log.time }}]</span>
                  <span v-html="log.msg"></span>
               </div>
            </div>

            <!-- Progress Bar -->
            <div class="w-full bg-slate-200 h-2 rounded-full overflow-hidden border border-slate-300">
               <div class="h-full bg-tech-primary transition-all duration-300 ease-out shadow-sm" :style="{ width: `${progress}%` }"></div>
            </div>
            <div class="text-center text-sm text-tech-primary font-bold tracking-widest animate-pulse">
               AI ENGINE PROCESSING...
            </div>
         </div>
      </div>

      <!-- 3. Review State: Form Populated -->
      <div v-if="status === 'REVIEW'" class="flex-1 p-8 animate-fadeIn">
         <div class="flex items-center gap-3 mb-6">
            <div class="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 border border-green-500/30">
               <CheckCircle2 :size="24" />
            </div>
            <div>
               <h2 class="text-xl font-bold text-slate-900">解析完成</h2>
               <p class="text-sm text-slate-600">已自动提取以下关键信息，请确认</p>
            </div>
         </div>

         <div class="grid grid-cols-2 gap-6 mb-8">
            <div class="space-y-2 col-span-2">
               <label class="text-sm text-slate-700 font-bold flex items-center gap-2"><Sparkles :size="14" class="text-tech-primary"/> 项目名称</label>
               <input v-model="form.name" type="text" class="w-full bg-white border-2 border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-base focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/20 outline-none font-semibold shadow-sm" placeholder="请输入项目名称" />
            </div>
            <div class="space-y-2">
               <label class="text-sm text-slate-700 font-bold flex items-center gap-2"><Sparkles :size="14" class="text-tech-primary"/> 项目编号</label>
               <input v-model="form.code" type="text" class="w-full bg-white border-2 border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-base focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/20 outline-none font-mono shadow-sm" placeholder="例如：BJ-CY-2023-8821" />
            </div>
            <div class="space-y-2">
               <label class="text-sm text-slate-700 font-bold flex items-center gap-2"><Sparkles :size="14" class="text-tech-primary"/> 预算金额 (万元)</label>
               <input v-model="form.amount" type="text" class="w-full bg-white border-2 border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-base focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/20 outline-none font-mono shadow-sm" placeholder="例如：500.00" />
            </div>
         </div>

         <!-- 投标文件上传（可选） -->
         <div class="mb-8">
            <label class="text-sm text-slate-700 font-bold flex items-center gap-2 mb-3"><FileText :size="14" class="text-tech-primary"/> 投标文件（可选）</label>
            <div 
               class="border-2 border-dashed border-slate-300 rounded-lg p-6 bg-slate-50 hover:bg-slate-100 transition-all cursor-pointer"
               @click="handleBidFileSelect"
               @dragover.prevent="isBidDragging = true"
               @dragleave="isBidDragging = false"
               @drop.prevent="handleBidFileDrop"
               :class="{ 'border-tech-primary bg-tech-primary/5': isBidDragging || bidFile }"
            >
               <div v-if="!bidFile" class="flex flex-col items-center justify-center text-center">
                  <UploadCloud :size="32" class="text-slate-400 mb-2" />
                  <p class="text-sm text-slate-600 font-medium">点击或拖拽上传投标文件</p>
                  <p class="text-xs text-slate-500 mt-1">上传后可启用编标后和投标前功能模块</p>
               </div>
               <div v-else class="flex items-center gap-3">
                  <FileText :size="24" class="text-green-500" />
                  <div class="flex-1 min-w-0">
                     <div class="text-sm text-slate-900 font-bold truncate">{{ bidFile.name }}</div>
                     <div class="text-xs text-slate-600">{{ bidFile.size ? (bidFile.size / 1024 / 1024).toFixed(2) + ' MB' : '' }}</div>
                  </div>
                  <button @click.stop="removeBidFile" class="text-red-500 hover:text-red-600 text-sm font-medium">移除</button>
               </div>
            </div>
            <input ref="bidFileInput" type="file" @change="handleBidFileChange" accept=".pdf,.doc,.docx" class="hidden" />
         </div>

         <div class="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-8">
            <div class="text-sm font-bold text-blue-700 mb-3 flex items-center gap-2"><BrainCircuit :size="16"/> AI 识别到的关键控制点</div>
            <div class="flex flex-wrap gap-3 text-sm">
               <span class="bg-white px-3 py-1.5 rounded-lg border border-blue-200 text-slate-700 font-medium shadow-sm">评分办法：综合评分法</span>
               <span class="bg-white px-3 py-1.5 rounded-lg border border-blue-200 text-slate-700 font-medium shadow-sm">投标保证金：10万元</span>
               <span class="bg-white px-3 py-1.5 rounded-lg border border-blue-200 text-slate-700 font-medium shadow-sm">评分项：42项</span>
            </div>
         </div>

         <div class="flex justify-end gap-4 border-t-2 border-slate-200 pt-6">
            <button @click="reset" class="px-6 py-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors text-sm font-medium rounded-lg">重新上传</button>
            <button @click="handleSubmit" class="px-8 py-2.5 bg-tech-primary hover:bg-sky-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-tech-primary/30 transition-all flex items-center gap-2">
               确认并开始诊断 <ArrowRight :size="16"/>
            </button>
         </div>
      </div>

    </Card>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Card from '../components/Card.vue';
import { UploadCloud, FileText, Loader2, CheckCircle2, Sparkles, BrainCircuit, ArrowRight } from '../components/Icons.js';
import { consumeCredit, getCurrentUser } from '../userManager.js'; // Import
import { inject } from 'vue';

const showToast = inject('showToast');
const router = useRouter();
const emit = defineEmits(['submit']);

const status = ref('IDLE'); // IDLE, SCANNING, REVIEW
const isDragging = ref(false);
const isBidDragging = ref(false);
const progress = ref(0);
const logs = ref([]);
const form = ref({ name: '', code: '', amount: '' });
const bidFile = ref(null);
const bidFileInput = ref(null);

const addLog = (msg, color) => {
   const now = new Date();
   const time = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
   logs.value.unshift({ time, msg, color });
};

const handleManualSelect = () => {
   // Simulate file select
   startScanning();
};

const handleDrop = () => {
   isDragging.value = false;
   startScanning();
};

const startScanning = () => {
   status.value = 'SCANNING';
   progress.value = 0;
   logs.value = [];

   // Simulate AI Steps
   addLog('文件上传成功，开始预处理...', 'text-slate-300');
   
   setTimeout(() => { progress.value = 20; addLog('正在识别文档结构 (OCR)...', 'text-blue-400'); }, 800);
   setTimeout(() => { progress.value = 45; addLog('提取招标关键要素...', 'text-purple-400'); }, 1500);
   setTimeout(() => { progress.value = 70; addLog('识别到 <span class="text-white font-bold">42</span> 个评分标准项', 'text-green-400'); }, 2200);
   setTimeout(() => { progress.value = 90; addLog('识别到 <span class="text-white font-bold">12</span> 个潜在废标风险点', 'text-orange-400'); }, 2800);
   
   setTimeout(() => {
      progress.value = 100;
      // 如果没有填写，使用默认值；否则保持用户输入
      if (!form.value.name) {
         form.value.name = form.value.name || '新项目';
      }
      if (!form.value.code) {
         form.value.code = form.value.code || '';
      }
      if (!form.value.amount) {
         form.value.amount = form.value.amount || '';
      }
      status.value = 'REVIEW';
   }, 3500);
};

const handleBidFileSelect = () => {
   bidFileInput.value?.click();
};

const handleBidFileChange = (e) => {
   const file = e.target.files?.[0];
   if (file) {
      bidFile.value = { name: file.name, size: file.size, file: file };
   }
};

const handleBidFileDrop = (e) => {
   isBidDragging.value = false;
   const file = e.dataTransfer.files?.[0];
   if (file && (file.name.endsWith('.pdf') || file.name.endsWith('.doc') || file.name.endsWith('.docx'))) {
      bidFile.value = { name: file.name, size: file.size, file: file };
   }
};

const removeBidFile = () => {
   bidFile.value = null;
   if (bidFileInput.value) {
      bidFileInput.value.value = '';
   }
};

const handleSubmit = () => {
   // Check remaining credits before submitting
   const currentUser = getCurrentUser();
   const remainingCredits = (currentUser.totalCredits || 0) - (currentUser.usedCredits || 0);
   
   if (remainingCredits <= 0) {
      if (showToast) {
         showToast('账号审查额度用尽', '请前往个人中心充值审查额度', 'error');
      } else {
         alert('账号审查额度用尽，请前往个人中心充值审查额度');
      }
      // Navigate to user center
      setTimeout(() => {
         window.location.href = '/user/assets';
      }, 1500);
      return;
   }
   
   // Deduct Credit Logic
   const result = consumeCredit(1);
   if (!result.success) {
      if (showToast) showToast('额度不足', result.message, 'error');
      else alert(result.message);
      return;
   }
   
   if (showToast) showToast('额度已扣除', '剩余权益已更新', 'success');

   // 安全地获取 bidFile 值
   const bidFileData = bidFile.value || null;
   emit('submit', { ...form.value, bidFile: bidFileData });
};

const reset = () => {
   status.value = 'IDLE';
   form.value = { name: '', code: '', amount: '' };
   bidFile.value = null;
   if (bidFileInput.value) {
      bidFileInput.value.value = '';
   }
};
</script>

<style scoped>
@keyframes scan {
  0% { top: 0; opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { top: 100%; opacity: 0; }
}
</style>
