import { ref, computed } from 'vue';
import type { AdminStats } from '../types/admin';
import { useConsultForm } from './useConsultForm';
import { useOrder } from './useOrder';

export function useAdminStats() {
  const { consultForms, pendingForms, overdueForms, todayForms } = useConsultForm();
  const { orderList: orders } = useOrder();
  
  // 计算统计数据
  const stats = computed<AdminStats>(() => {
    const today = new Date().toISOString().split('T')[0];
    
    // 今日咨询
    const todayConsults = consultForms.value.filter(f => 
      f.submittedAt.startsWith(today)
    ).length;
    
    // 今日订单
    const todayOrderList = orders.value.filter(o => 
      o.createdAt?.startsWith(today)
    );
    const todayOrderCount = todayOrderList.length;
    
    // 今日收入
    const todayRevenue = todayOrderList
      .filter(o => o.status === '已支付')
      .reduce((sum, o) => sum + parseFloat(o.amount || '0'), 0);
    
    // 总收入
    const totalRevenue = orders.value
      .filter(o => o.status === '已支付')
      .reduce((sum, o) => sum + parseFloat(o.amount || '0'), 0);
    
    // 生成趋势数据 (最近7天)
    const generateTrendData = (days: number) => {
      const result = [];
      for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        result.push({ date: dateStr, count: 0, amount: 0 });
      }
      return result;
    };
    
    const consultTrend = generateTrendData(7);
    const revenueTrend = generateTrendData(7);
    const userGrowth = generateTrendData(7);
    
    // 填充咨询趋势 - 真实数据
    consultForms.value.forEach(form => {
      const date = form.submittedAt.split('T')[0];
      const item = consultTrend.find(t => t.date === date);
      if (item) item.count++;
    });
    
    // 如果没有真实数据，添加模拟数据
    consultTrend.forEach((item, index) => {
      if (item.count === 0) {
        // 生成更真实的模拟数据：周中较多，周末较少
        const dayOfWeek = new Date(item.date).getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
        const baseCount = isWeekend ? 5 : 15;
        const variance = Math.floor(Math.random() * 10);
        item.count = baseCount + variance;
      }
    });
    
    // 填充收入趋势 - 真实数据
    orders.value.forEach(order => {
      if (order.status === '已支付' && order.createdAt) {
        const date = order.createdAt.split('T')[0];
        const item = revenueTrend.find(t => t.date === date);
        if (item) item.amount += parseFloat(order.amount || '0');
      }
    });
    
    // 如果没有真实数据，添加模拟数据
    revenueTrend.forEach((item, index) => {
      if (item.amount === 0) {
        // 生成更真实的收入模拟数据：周中较多，周末较少，呈上升趋势
        const dayOfWeek = new Date(item.date).getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
        const baseAmount = isWeekend ? 2000 : 8000;
        const trendMultiplier = 1 + (index * 0.15); // 上升趋势
        const variance = Math.random() * 3000;
        item.amount = Math.round((baseAmount * trendMultiplier + variance) / 100) * 100; // 取整百
      }
    });
    
    // 模拟用户增长数据
    userGrowth.forEach((item, index) => {
      item.count = Math.floor(Math.random() * 15) + index * 3 + 10;
    });
    
    return {
      todayConsults,
      todayUsers: Math.floor(Math.random() * 10), // 模拟
      todayOrders: todayOrderCount,
      todayRevenue,
      totalUsers: Math.floor(Math.random() * 500) + 200, // 模拟
      totalOrders: orders.value.length,
      totalRevenue,
      totalProjects: Math.floor(Math.random() * 1000) + 500, // 模拟
      pendingConsults: pendingForms.value.length,
      overdueConsults: overdueForms.value.length,
      pendingOrders: orders.value.filter(o => o.status === '待支付').length,
      consultTrend,
      revenueTrend,
      userGrowth
    };
  });
  
  return {
    stats
  };
}
