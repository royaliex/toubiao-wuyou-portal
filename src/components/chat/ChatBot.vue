<template>
  <!-- Chat Bot Floating Button -->
  <div class="fixed bottom-6 right-6 z-50">
    <!-- Chat Window -->
    <Transition name="chat-window">
      <div 
        v-if="isOpen" 
        class="bg-white rounded-2xl shadow-2xl w-[380px] h-[600px] flex flex-col border border-slate-200 overflow-hidden mb-4"
      >
        <!-- Header -->
        <div class="bg-gradient-to-r from-brandBlue to-blue-600 p-4 text-white flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <MessageCircle class="w-6 h-6" />
            </div>
            <div>
              <div class="font-bold text-sm">智能客服</div>
              <div class="text-xs text-blue-100">在线服务</div>
            </div>
          </div>
          <button @click="isOpen = false" class="text-white/80 hover:text-white transition-colors">
            <X class="w-5 h-5" />
          </button>
        </div>

        <!-- Messages Container -->
        <div ref="messagesContainer" class="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
          <!-- Welcome Message -->
          <div v-if="messages.length === 0" class="space-y-3">
            <div class="flex items-start gap-3">
              <div class="w-8 h-8 bg-brandBlue rounded-full flex items-center justify-center flex-shrink-0">
                <MessageCircle class="w-4 h-4 text-white" />
              </div>
              <div class="flex-1">
                <div class="bg-white rounded-lg p-3 shadow-sm border border-slate-200">
                  <div class="text-sm text-slate-900 font-medium mb-2">您好！我是智能客服小智</div>
                  <div class="text-xs text-slate-600">我可以帮您解答以下问题：</div>
                </div>
              </div>
            </div>
            
            <!-- Quick Questions -->
            <div class="space-y-2">
              <button
                v-for="quick in quickQuestions"
                :key="quick"
                @click="sendQuickQuestion(quick)"
                class="w-full text-left bg-white hover:bg-brandBlue/5 border border-slate-200 hover:border-brandBlue/30 rounded-lg px-3 py-2 text-xs text-slate-700 hover:text-brandBlue transition-all"
              >
                {{ quick }}
              </button>
            </div>
          </div>

          <!-- Messages -->
          <div
            v-for="(msg, index) in messages"
            :key="index"
            class="flex items-start gap-3"
            :class="msg.type === 'user' ? 'flex-row-reverse' : ''"
          >
            <div 
              v-if="msg.type === 'bot'"
              class="w-8 h-8 bg-brandBlue rounded-full flex items-center justify-center flex-shrink-0"
            >
              <MessageCircle class="w-4 h-4 text-white" />
            </div>
            <div 
              v-else
              class="w-8 h-8 bg-slate-300 rounded-full flex items-center justify-center flex-shrink-0"
            >
              <User class="w-4 h-4 text-white" />
            </div>
            <div 
              class="flex-1 max-w-[80%]"
              :class="msg.type === 'user' ? 'text-right' : ''"
            >
              <div 
                class="rounded-lg p-3 text-sm shadow-sm"
                :class="msg.type === 'user' 
                  ? 'bg-brandBlue text-white ml-auto' 
                  : 'bg-white text-slate-900 border border-slate-200'"
              >
                <div v-html="msg.content"></div>
              </div>
              <div 
                class="text-[10px] text-slate-400 mt-1"
                :class="msg.type === 'user' ? 'text-right' : ''"
              >
                {{ formatTime(msg.timestamp) }}
              </div>
            </div>
          </div>

          <!-- Typing Indicator -->
          <div v-if="isTyping" class="flex items-start gap-3">
            <div class="w-8 h-8 bg-brandBlue rounded-full flex items-center justify-center flex-shrink-0">
              <MessageCircle class="w-4 h-4 text-white" />
            </div>
            <div class="bg-white rounded-lg p-3 shadow-sm border border-slate-200">
              <div class="flex gap-1">
                <div class="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0s"></div>
                <div class="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                <div class="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Input Area -->
        <div class="p-4 border-t border-slate-200 bg-white">
          <div class="flex gap-2">
            <input
              v-model="inputMessage"
              @keyup.enter="sendMessage"
              type="text"
              placeholder="输入您的问题..."
              class="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brandBlue/20 focus:border-brandBlue"
            />
            <button
              @click="sendMessage"
              :disabled="!inputMessage.trim() || isTyping"
              class="bg-brandBlue hover:bg-brandBlue-dark text-white rounded-lg px-4 py-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Floating Button -->
    <button
      @click="isOpen = !isOpen"
      class="w-14 h-14 bg-gradient-to-r from-brandBlue to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center relative group"
    >
      <MessageCircle v-if="!isOpen" class="w-6 h-6" />
      <X v-else class="w-6 h-6" />
      
      <!-- Pulse Animation -->
      <span class="absolute inset-0 rounded-full bg-brandBlue animate-ping opacity-20"></span>
      
      <!-- Notification Badge -->
      <span v-if="hasNewMessage && !isOpen" class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"></span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, watch } from 'vue';
import { MessageCircle, X, User, Send } from 'lucide-vue-next';
import { useRouter } from 'vue-router';

const router = useRouter();
const isOpen = ref(false);
const inputMessage = ref('');
const messages = ref<Array<{ type: 'user' | 'bot'; content: string; timestamp: Date }>>([]);
const isTyping = ref(false);
const hasNewMessage = ref(false);
const messagesContainer = ref<HTMLElement | null>(null);

// Quick Questions
const quickQuestions = [
  '价格方案有哪些？',
  '如何使用系统？',
  '支持哪些功能？',
  '如何购买额度？',
  '本地化部署方案',
  '发票如何申请？',
  '技术支持联系方式',
  '系统安全性如何？'
];

// Knowledge Base - Keyword matching with responses
const knowledgeBase = [
  {
    keywords: ['价格', '费用', '多少钱', '定价', '套餐', '价格方案', '多少钱', '收费'],
    response: `我们提供三种价格方案：<br/><br/>
    <strong>1. 单次"体检"版 - ¥600/标</strong><br/>
    适合个人/临时投标，即充即用，无长期成本。<br/><br/>
    <strong>2. 企业会员版 - ¥25,000/年</strong><br/>
    包含50次标书检查额度，支持1个并发，含所有单次版功能，赠送5次免费试用，专属客户经理服务。<br/><br/>
    <strong>3. 私有化部署版 - ¥498,000起</strong><br/>
    适合国企/集团/涉密单位，数据物理隔离，支持5个并发许可。<br/><br/>
    您可以在<a href="/pricing" class="text-brandBlue underline font-bold">价格方案页面</a>查看详细信息。`
  },
  {
    keywords: ['使用', '怎么用', '如何使用', '操作', '教程', '使用方法', '使用流程'],
    response: `使用流程非常简单：<br/><br/>
    <strong>第一步：</strong>注册/登录账号<br/>
    <strong>第二步：</strong>购买额度（单次版或企业版）<br/>
    <strong>第三步：</strong>上传招标文件<br/>
    <strong>第四步：</strong>系统自动分析，生成报告<br/>
    <strong>第五步：</strong>查看分析结果和优化建议<br/><br/>
    我们还提供<a href="/" class="text-brandBlue underline font-bold">演示视频</a>，您可以点击首页的"查看演示视频"按钮观看完整操作流程。`
  },
  {
    keywords: ['功能', '能力', '支持', '可以', '做什么', '核心能力'],
    response: `我们的系统提供以下核心能力：<br/><br/>
    <strong>1. 招标文件解析</strong> - 智能提取关键信息<br/>
    <strong>2. 合规体检</strong> - 自动检测标书合规性<br/>
    <strong>3. 风险清洗</strong> - 识别潜在风险点<br/>
    <strong>4. 报价策略</strong> - 智能报价建议<br/>
    <strong>5. 评分诊断</strong> - 预测评分结果<br/>
    <strong>6. 废标分析</strong> - 分析同类项目废标原因<br/><br/>
    更多详细信息请查看<a href="/solution" class="text-brandBlue underline font-bold">核心能力页面</a>。`
  },
  {
    keywords: ['购买', '充值', '额度', '支付', '购买额度', '如何购买'],
    response: `您可以通过以下方式购买：<br/><br/>
    <strong>方式一：</strong>在<a href="/pricing" class="text-brandBlue underline font-bold">价格方案页面</a>直接购买<br/>
    <strong>方式二：</strong>登录后进入<a href="/user/assets" class="text-brandBlue underline font-bold">个人中心-资产页面</a>购买<br/><br/>
    支持微信支付、支付宝、对公转账三种支付方式。支付成功后，额度即时到账。`
  },
  {
    keywords: ['本地化', '私有化', '部署', '本地部署', '私有化部署', '本地服务器', '内网'],
    response: `我们提供专业的私有化部署方案：<br/><br/>
    <strong>适用场景：</strong>大型国企、集团公司、涉密单位<br/>
    <strong>核心优势：</strong><br/>
    • 数据物理隔离，完全私有化<br/>
    • 支持本地服务器部署<br/>
    • 高并发支持（5个并发许可起）<br/>
    • 专属品牌定制<br/>
    • 包含所有SaaS功能<br/><br/>
    如需了解更多，我可以帮您<a href="#" @click.prevent="openConsultForm" class="text-brandBlue underline font-bold">填写咨询表单</a>，我们的售前专家将在4小时内与您联系。`
  },
  {
    keywords: ['发票', '开票', '申请发票', '发票申请', '增值税'],
    response: `发票申请流程：<br/><br/>
    <strong>1. 登录账号</strong>，进入<a href="/user/assets" class="text-brandBlue underline font-bold">个人中心-资产页面</a><br/>
    <strong>2. 点击"申请开票"按钮</strong><br/>
    <strong>3. 选择发票类型：</strong>增值税普通发票或增值税专用发票<br/>
    <strong>4. 填写开票信息</strong>（公司名称、税号等）<br/>
    <strong>5. 提交申请</strong><br/><br/>
    发票将在3-5个工作日内处理完成，电子发票将发送至您的邮箱。`
  },
  {
    keywords: ['联系', '客服', '电话', '邮箱', '支持', '技术支持', '联系方式', '咨询'],
    response: `您可以通过以下方式联系我们：<br/><br/>
    <strong>服务热线：</strong>400-888-6666<br/>
    <strong>企业微信：</strong>ZS_Tech_Service<br/>
    <strong>工作时间：</strong>周一至周五 9:00-18:00<br/><br/>
    您也可以访问<a href="/about" class="text-brandBlue underline font-bold">关于我们页面</a>查看详细联系方式。`
  },
  {
    keywords: ['安全', '安全性', '数据安全', '隐私', '保密', '数据保护'],
    response: `我们非常重视数据安全：<br/><br/>
    <strong>1. 数据加密：</strong>所有数据传输采用SSL加密<br/>
    <strong>2. 访问控制：</strong>严格的权限管理和身份验证<br/>
    <strong>3. 数据隔离：</strong>企业版数据完全隔离<br/>
    <strong>4. 私有化部署：</strong>支持本地部署，数据物理隔离<br/>
    <strong>5. 合规认证：</strong>通过ISO27001等安全认证<br/><br/>
    对于涉密单位，我们强烈推荐<a href="/private-deployment" class="text-brandBlue underline font-bold">私有化部署方案</a>。`
  },
  {
    keywords: ['注册', '登录', '账号', '账户', '如何注册'],
    response: `注册登录非常简单：<br/><br/>
    <strong>方式一：</strong>点击首页右上角"登录"按钮<br/>
    <strong>方式二：</strong>点击"免费试用"按钮，系统会引导您注册<br/><br/>
    支持手机号、邮箱、微信等多种登录方式。完成企业认证后即可获得5次使用额度。`
  },
  {
    keywords: ['试用', '免费', '体验', '免费试用', '试用额度'],
    response: `我们提供免费试用服务：<br/><br/>
    <strong>企业认证奖励：</strong>完成企业认证后赠送5次使用额度<br/>
    <strong>企业版用户：</strong>购买企业版赠送5次免费试用<br/><br/>
    点击首页的<a href="/" class="text-brandBlue underline font-bold">"免费试用"</a>按钮即可开始体验。试用额度可用于体验所有核心功能。`
  },
  {
    keywords: ['企业版', '企业会员', '年卡', '企业套餐'],
    response: `企业会员版是我们的推荐方案：<br/><br/>
    <strong>价格：</strong>¥25,000/年<br/>
    <strong>包含：</strong><br/>
    • 50次标书检查额度<br/>
    • 支持1个并发<br/>
    • 含所有单次版功能<br/>
    • 赠送5次免费试用<br/>
    • 专属客户经理服务<br/><br/>
    适合中小企业/高频投标用户，性价比超高。立即<a href="/pricing" class="text-brandBlue underline font-bold">查看详情</a>。`
  },
  {
    keywords: ['单次', '单次版', '单次体检', '临时'],
    response: `单次"体检"版适合临时投标需求：<br/><br/>
    <strong>价格：</strong>¥600/标<br/>
    <strong>特点：</strong><br/>
    • 即充即用，无长期成本<br/>
    • 单次全景体检<br/>
    • 含LLM废标条款分析<br/>
    • 模拟评分优化<br/>
    • 标书修改建议<br/><br/>
    适合个人用户或偶尔投标的企业。立即<a href="/pricing" class="text-brandBlue underline font-bold">购买</a>。`
  },
  {
    keywords: ['报告', '分析报告', '结果', '查看报告'],
    response: `系统会生成详细的分析报告：<br/><br/>
    <strong>报告内容包括：</strong><br/>
    • 合规性检查结果<br/>
    • 风险点识别<br/>
    • 评分预测<br/>
    • 优化建议<br/>
    • 同类项目对比<br/><br/>
    报告支持在线查看和PDF下载。登录后进入<a href="/platform" class="text-brandBlue underline font-bold">工作台</a>即可查看所有历史报告。`
  }
];

// Find matching response based on keywords
const findResponse = (message: string): string | null => {
  const lowerMessage = message.toLowerCase();
  
  for (const item of knowledgeBase) {
    const matched = item.keywords.some(keyword => lowerMessage.includes(keyword.toLowerCase()));
    if (matched) {
      return item.response;
    }
  }
  
  return null;
};

// Send message
const sendMessage = async () => {
  if (!inputMessage.value.trim() || isTyping.value) return;
  
  const userMessage = inputMessage.value.trim();
  inputMessage.value = '';
  
  // Add user message
  messages.value.push({
    type: 'user',
    content: userMessage,
    timestamp: new Date()
  });
  
  // Scroll to bottom
  await nextTick();
  scrollToBottom();
  
  // Show typing indicator
  isTyping.value = true;
  hasNewMessage.value = false;
  
  // Simulate thinking time
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Find response
  let response = findResponse(userMessage);
  
  // If no match, provide default response
  if (!response) {
    response = `感谢您的提问！关于"${userMessage}"，我理解您想了解相关信息。<br/><br/>
    您可以：<br/>
    1. 查看<a href="/solution" class="text-brandBlue underline font-bold">核心能力页面</a>了解更多功能<br/>
    2. 访问<a href="/pricing" class="text-brandBlue underline font-bold">价格方案页面</a>查看详细定价<br/>
    3. 直接拨打服务热线 <strong>400-888-6666</strong> 咨询<br/>
    4. 或告诉我您想了解的具体问题，我会尽力为您解答。`;
  }
  
  // Add bot response
  messages.value.push({
    type: 'bot',
    content: response,
    timestamp: new Date()
  });
  
  isTyping.value = false;
  
  // Scroll to bottom
  await nextTick();
  scrollToBottom();
};

// Send quick question
const sendQuickQuestion = (question: string) => {
  inputMessage.value = question;
  sendMessage();
};

// Scroll to bottom
const scrollToBottom = () => {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
  }
};

// Format time
const formatTime = (date: Date) => {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};

// Open consult form (for private deployment)
const openConsultForm = () => {
  isOpen.value = false;
  // Navigate to pricing page
  router.push('/pricing').then(() => {
    // Wait for page to load, then trigger consult button
    setTimeout(() => {
      const consultButton = document.querySelector('[data-consult-button]') as HTMLElement;
      if (consultButton) {
        consultButton.click();
      } else {
        // If button not found, scroll to private deployment section
        const privateSection = document.querySelector('[data-private-section]');
        if (privateSection) {
          privateSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => {
            const btn = document.querySelector('[data-consult-button]') as HTMLElement;
            if (btn) btn.click();
          }, 500);
        }
      }
    }, 500);
  });
};

// Watch for new messages when closed
watch(() => messages.value.length, (newLen, oldLen) => {
  if (newLen > oldLen && !isOpen.value) {
    hasNewMessage.value = true;
  }
});
</script>

<style scoped>
.chat-window-enter-active,
.chat-window-leave-active {
  transition: all 0.3s ease;
}

.chat-window-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.chat-window-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.perspective-1000 {
  perspective: 1000px;
}

.rotate-y-\[-12deg\] {
  transform: rotateY(-12deg);
}

.rotate-x-\[8deg\] {
  transform: rotateX(8deg);
}
</style>

