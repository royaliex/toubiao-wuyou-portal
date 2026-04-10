import { ref } from 'vue';
import type { ConsultForm, CustomerService } from '../types/admin';

// 模拟的客服人员列表
const customerServices = ref<CustomerService[]>([
  {
    id: 'cs_001',
    name: '张小美',
    wechatId: 'zhangxiaomei',
    department: '销售一部',
    phone: '13800138001',
    email: 'zhangxm@company.com',
    status: 'online',
    workload: 3,
    avatar: ''
  },
  {
    id: 'cs_002',
    name: '李华',
    wechatId: 'lihua',
    department: '销售一部',
    phone: '13800138002',
    email: 'lihua@company.com',
    status: 'online',
    workload: 5,
    avatar: ''
  },
  {
    id: 'cs_003',
    name: '王刚',
    wechatId: 'wanggang',
    department: '销售二部',
    phone: '13800138003',
    email: 'wanggang@company.com',
    status: 'busy',
    workload: 8,
    avatar: ''
  },
  {
    id: 'cs_004',
    name: '赵敏',
    wechatId: 'zhaomin',
    department: '销售二部',
    phone: '13800138004',
    email: 'zhaomin@company.com',
    status: 'online',
    workload: 2,
    avatar: ''
  },
  {
    id: 'cs_005',
    name: '孙丽',
    wechatId: 'sunli',
    department: '大客户部',
    phone: '13800138005',
    email: 'sunli@company.com',
    status: 'offline',
    workload: 0,
    avatar: ''
  }
]);

// 企业微信配置（模拟）
const wechatConfig = {
  corpId: 'ww1234567890abcdef', // 企业ID
  agentId: '1000001', // 应用AgentId
  secret: 'mock_secret_key', // 应用Secret
  apiUrl: 'https://qyapi.weixin.qq.com/cgi-bin' // 企业微信API地址
};

// 模拟发送企业微信消息
async function sendWechatMessage(
  wechatId: string,
  message: string,
  form: ConsultForm
): Promise<boolean> {
  // 在实际项目中，这里应该调用后端API，后端再调用企业微信API
  // 这里模拟API调用
  
  console.log('📤 发送企业微信消息:');
  console.log('收件人:', wechatId);
  console.log('消息内容:', message);
  console.log('表单信息:', form);
  
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // 模拟90%成功率
  const success = Math.random() > 0.1;
  
  if (success) {
    console.log('✅ 企业微信消息发送成功');
  } else {
    console.log('❌ 企业微信消息发送失败');
  }
  
  return success;
}

// 生成企业微信消息内容
function generateWechatMessage(form: ConsultForm, csName: string): string {
  const priorityLabel = form.isOverdue ? '🔴 紧急' : form.userEmail ? '🟡 重要' : '🟢 普通';
  
  return `
【新客户分配通知】

优先级: ${priorityLabel}
${form.isOverdue ? '⚠️ 该客户已超过4小时未处理，请尽快联系！' : ''}

📋 客户信息:
• 企业名称: ${form.company}
• 联系人: ${form.name}
• 联系电话: ${form.phone}
• 咨询来源: ${form.sourceLabel}
${form.userEmail ? `• 用户邮箱: ${form.userEmail}` : '• 客户类型: 游客'}

⏰ 提交时间: ${new Date(form.submittedAt).toLocaleString('zh-CN')}
👤 负责客服: ${csName}

请及时跟进处理！
`.trim();
}

export function useCustomerService() {
  // 分配客服给表单
  const assignCustomerService = async (
    form: ConsultForm,
    customerId: string
  ): Promise<{ success: boolean; message: string }> => {
    const customer = customerServices.value.find(cs => cs.id === customerId);
    
    if (!customer) {
      return {
        success: false,
        message: '客服不存在'
      };
    }
    
    try {
      // 生成消息内容
      const message = generateWechatMessage(form, customer.name);
      
      // 发送企业微信消息
      const sendSuccess = await sendWechatMessage(
        customer.wechatId,
        message,
        form
      );
      
      if (!sendSuccess) {
        return {
          success: false,
          message: '企业微信消息推送失败'
        };
      }
      
      // 更新客服工作负载
      customer.workload++;
      
      return {
        success: true,
        message: `已成功分配给 ${customer.name}，企业微信通知已发送`
      };
    } catch (error) {
      console.error('分配客服失败:', error);
      return {
        success: false,
        message: '分配客服失败，请重试'
      };
    }
  };
  
  // 自动分配客服（根据工作负载自动分配）
  const autoAssignCustomerService = async (
    form: ConsultForm
  ): Promise<{ success: boolean; message: string; customerId?: string }> => {
    // 筛选在线的客服
    const onlineServices = customerServices.value.filter(
      cs => cs.status === 'online'
    );
    
    if (onlineServices.length === 0) {
      return {
        success: false,
        message: '当前没有在线客服，请手动分配'
      };
    }
    
    // 找到工作负载最少的客服
    const selectedService = onlineServices.reduce((prev, curr) => 
      prev.workload < curr.workload ? prev : curr
    );
    
    const result = await assignCustomerService(form, selectedService.id);
    
    return {
      ...result,
      customerId: selectedService.id
    };
  };
  
  // 批量分配客服
  const batchAssignCustomerService = async (
    forms: ConsultForm[],
    customerId: string
  ): Promise<{ total: number; success: number; failed: number }> => {
    let successCount = 0;
    let failedCount = 0;
    
    for (const form of forms) {
      const result = await assignCustomerService(form, customerId);
      if (result.success) {
        successCount++;
      } else {
        failedCount++;
      }
      
      // 添加延迟，避免频繁调用API
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    return {
      total: forms.length,
      success: successCount,
      failed: failedCount
    };
  };
  
  // 获取推荐的客服（根据表单特征智能推荐）
  const getRecommendedService = (form: ConsultForm): CustomerService | null => {
    // 超时或重要客户分配给大客户部
    if (form.isOverdue || form.userEmail) {
      const vipService = customerServices.value.find(
        cs => cs.department === '大客户部' && cs.status === 'online'
      );
      if (vipService) return vipService;
    }
    
    // 否则分配给工作负载最少的在线客服
    const onlineServices = customerServices.value.filter(
      cs => cs.status === 'online'
    );
    
    if (onlineServices.length === 0) return null;
    
    return onlineServices.reduce((prev, curr) => 
      prev.workload < curr.workload ? prev : curr
    );
  };
  
  return {
    customerServices,
    assignCustomerService,
    autoAssignCustomerService,
    batchAssignCustomerService,
    getRecommendedService
  };
}
