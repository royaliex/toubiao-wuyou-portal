import { ref } from 'vue';

export interface Invoice {
  id: number;
  date: string;
  title: string;
  amount: string;
  status: '待开票' | '审核中' | '已开票';
  type?: 'single' | 'enterprise'; // 购买类型
}

const INVOICE_STORAGE_KEY = 'user_invoices';

// 获取发票列表
export function getInvoiceList(): Invoice[] {
  const stored = localStorage.getItem(INVOICE_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return [];
    }
  }
  // 返回默认的示例数据
  return [
    { id: 1, date: '2024-03-20', title: '北京中宏安科技发展有限公司', amount: '25,000', status: '已开票', type: 'enterprise' },
    { id: 2, date: '2024-02-15', title: '北京中宏安科技发展有限公司', amount: '600', status: '已开票', type: 'single' },
    { id: 3, date: '2024-01-10', title: '个人', amount: '600', status: '已开票', type: 'single' },
  ];
}

// 保存发票列表
export function saveInvoiceList(invoices: Invoice[]) {
  localStorage.setItem(INVOICE_STORAGE_KEY, JSON.stringify(invoices));
}

// 添加发票记录
export function addInvoice(invoice: Omit<Invoice, 'id'>): Invoice {
  const invoices = getInvoiceList();
  const newInvoice: Invoice = {
    id: Date.now(),
    ...invoice,
  };
  invoices.unshift(newInvoice);
  saveInvoiceList(invoices);
  return newInvoice;
}

// 更新发票状态
export function updateInvoiceStatus(id: number, status: Invoice['status']) {
  const invoices = getInvoiceList();
  const index = invoices.findIndex(inv => inv.id === id);
  if (index !== -1) {
    invoices[index].status = status;
    saveInvoiceList(invoices);
  }
}

// 创建发票管理的 composable
export function useInvoice() {
  const invoiceList = ref<Invoice[]>(getInvoiceList());

  // 刷新发票列表
  const refreshInvoiceList = () => {
    invoiceList.value = getInvoiceList();
  };

  // 添加发票
  const addInvoiceRecord = (invoice: Omit<Invoice, 'id'>) => {
    const newInvoice = addInvoice(invoice);
    refreshInvoiceList();
    return newInvoice;
  };

  // 更新发票状态
  const updateInvoice = (id: number, status: Invoice['status']) => {
    updateInvoiceStatus(id, status);
    refreshInvoiceList();
  };

  return {
    invoiceList,
    refreshInvoiceList,
    addInvoiceRecord,
    updateInvoice,
  };
}

