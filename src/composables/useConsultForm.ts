import { ref, computed } from 'vue';
import type { ConsultForm } from '../types/admin';

const consultForms = ref<ConsultForm[]>([]);

// 初始化一些模拟数据
const initMockData = () => {
  const now = new Date();
  const forms: ConsultForm[] = [];
  
  // 生成一些测试数据
  const sources: Array<ConsultForm['source']> = ['home', 'pricing', 'private_deployment', 'partner'];
  const companies = ['某建筑集团', '某科技公司', '某国企单位', '某省建投', '某研究院'];
  const names = ['张经理', '李总监', '王主任', '刘总', '陈经理'];
  
  for (let i = 0; i < 15; i++) {
    const hoursAgo = Math.floor(Math.random() * 48);
    const submittedAt = new Date(now.getTime() - hoursAgo * 60 * 60 * 1000);
    const isProcessed = Math.random() > 0.4;
    const source = sources[Math.floor(Math.random() * sources.length)];
    
    const coopTypes = ['agent', 'regional', 'tech', 'oem'];
    const coopLabels: Record<string, string> = { agent: '代理商合作', regional: '区域合作', tech: '技术合作', oem: 'OEM合作' };
    const formData: ConsultForm = {
      id: `form_${Date.now()}_${i}`,
      source,
      sourceLabel: source === 'home' ? '首页' : source === 'pricing' ? '价格方案' : source === 'private_deployment' ? '私有化部署' : '招商合作',
      company: companies[Math.floor(Math.random() * companies.length)],
      name: names[Math.floor(Math.random() * names.length)],
      phone: `138${Math.floor(Math.random() * 100000000).toString().padStart(8, '0')}`,
      ip: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      userEmail: Math.random() > 0.5 ? `user${i}@example.com` : undefined,
      userId: Math.random() > 0.5 ? `user_${i}` : undefined,
      submittedAt: submittedAt.toISOString(),
      isProcessed,
      processedAt: isProcessed ? new Date(submittedAt.getTime() + 2 * 60 * 60 * 1000).toISOString() : undefined,
      processedBy: isProcessed ? '管理员' : undefined,
      note: isProcessed ? '已电话联系' : undefined,
      isOverdue: !isProcessed && hoursAgo > 4
    };
    if (source === 'partner') {
      const ct = coopTypes[Math.floor(Math.random() * coopTypes.length)];
      formData.email = `partner${i}@example.com`;
      formData.cooperationType = coopLabels[ct] || ct;
      formData.message = '希望在本地区开展合作，我们有丰富的行业资源。';
    } else if (Math.random() > 0.4) {
      formData.email = `contact${i}@company.com`;
    }
    forms.push(formData);
  }
  
  consultForms.value = forms.sort((a, b) => 
    new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
  );
};

// 初始化数据
if (consultForms.value.length === 0) {
  const savedForms = localStorage.getItem('admin_consult_forms');
  if (savedForms) {
    try {
      consultForms.value = JSON.parse(savedForms);
    } catch (e) {
      initMockData();
    }
  } else {
    initMockData();
  }
}

export function useConsultForm() {
  const saveForms = () => {
    localStorage.setItem('admin_consult_forms', JSON.stringify(consultForms.value));
  };
  
  const addConsultForm = (form: Omit<ConsultForm, 'id' | 'submittedAt' | 'isProcessed' | 'isOverdue'>) => {
    const newForm: ConsultForm = {
      ...form,
      id: `form_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      submittedAt: new Date().toISOString(),
      isProcessed: false,
      isOverdue: false
    };
    
    consultForms.value.unshift(newForm);
    saveForms();
    
    return newForm.id;
  };
  
  const processForm = (id: string, note?: string) => {
    const form = consultForms.value.find(f => f.id === id);
    if (form && !form.isProcessed) {
      form.isProcessed = true;
      form.processedAt = new Date().toISOString();
      form.processedBy = '管理员'; // 实际应该是当前登录管理员
      form.note = note || '已处理';
      form.isOverdue = false;
      saveForms();
    }
  };
  
  const deleteForm = (id: string) => {
    consultForms.value = consultForms.value.filter(f => f.id !== id);
    saveForms();
  };
  
  const updateOverdueStatus = () => {
    const now = new Date();
    let changed = false;
    
    consultForms.value.forEach(form => {
      if (!form.isProcessed) {
        const submittedTime = new Date(form.submittedAt);
        const hoursDiff = (now.getTime() - submittedTime.getTime()) / (1000 * 60 * 60);
        const shouldBeOverdue = hoursDiff > 4;
        
        if (form.isOverdue !== shouldBeOverdue) {
          form.isOverdue = shouldBeOverdue;
          changed = true;
        }
      }
    });
    
    if (changed) {
      saveForms();
    }
  };
  
  const pendingForms = computed(() => 
    consultForms.value.filter(f => !f.isProcessed)
  );
  
  const overdueForms = computed(() => 
    consultForms.value.filter(f => !f.isProcessed && f.isOverdue)
  );
  
  const processedForms = computed(() => 
    consultForms.value.filter(f => f.isProcessed)
  );
  
  const todayForms = computed(() => {
    const today = new Date().toISOString().split('T')[0];
    return consultForms.value.filter(f => 
      f.submittedAt.startsWith(today)
    );
  });
  
  // 定期更新超时状态
  setInterval(updateOverdueStatus, 60000); // 每分钟检查一次
  
  return {
    consultForms,
    pendingForms,
    overdueForms,
    processedForms,
    todayForms,
    addConsultForm,
    processForm,
    deleteForm,
    updateOverdueStatus
  };
}
