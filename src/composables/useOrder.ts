import { ref } from 'vue';

export type OrderStatus = '待支付' | '已支付';

export interface Order {
  id: number;
  createdAt: string;
  orderNo: string;
  planType: 'single' | 'enterprise' | 'discount';
  title: string;
  amount: string; // 金额字符串，例：'600' 或 '25,000'
  status: OrderStatus;
  expireAt?: string; // 套餐到期时间
  validity?: string; // 有效期描述
}

const ORDER_STORAGE_KEY = 'user_orders';

// 初始化模拟订单数据
function initMockOrders(): Order[] {
  const now = new Date();
  const today = now.toISOString();
  
  return [
    {
      id: Date.now() - 1000,
      createdAt: today,
      orderNo: `ORD${Date.now()}001`,
      planType: 'enterprise',
      title: '企业年费会员',
      amount: '25000',
      status: '已支付',
      expireAt: new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      validity: '1年'
    },
    {
      id: Date.now() - 2000,
      createdAt: today,
      orderNo: `ORD${Date.now()}002`,
      planType: 'discount',
      title: '马年特惠套餐（20次）',
      amount: '399',
      status: '已支付',
      expireAt: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      validity: '30天'
    },
    {
      id: Date.now() - 3000,
      createdAt: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(),
      orderNo: `ORD${Date.now()}003`,
      planType: 'single',
      title: '单次清标体验',
      amount: '600',
      status: '已支付',
      validity: '单次'
    },
    {
      id: Date.now() - 4000,
      createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      orderNo: `ORD${Date.now()}004`,
      planType: 'enterprise',
      title: '企业年费会员',
      amount: '25000',
      status: '待支付',
      validity: '1年'
    },
    {
      id: Date.now() - 5000,
      createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      orderNo: `ORD${Date.now()}005`,
      planType: 'discount',
      title: '马年特惠套餐（20次）',
      amount: '399',
      status: '已支付',
      expireAt: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      validity: '30天'
    }
  ];
}

function getStoredOrders(): Order[] {
  const stored = localStorage.getItem(ORDER_STORAGE_KEY);
  if (!stored) {
    // 如果没有存储的数据，初始化模拟数据
    const mockOrders = initMockOrders();
    saveOrders(mockOrders);
    return mockOrders;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    // 解析失败时返回模拟数据
    const mockOrders = initMockOrders();
    saveOrders(mockOrders);
    return mockOrders;
  }
}

function saveOrders(orders: Order[]) {
  localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
}

export function addOrder(order: Omit<Order, 'id'>): Order {
  const orders = getStoredOrders();
  const newOrder: Order = {
    id: Date.now(),
    ...order,
  };
  orders.unshift(newOrder);
  saveOrders(orders);
  return newOrder;
}

export function updateOrderStatus(id: number, status: OrderStatus) {
  const orders = getStoredOrders();
  const index = orders.findIndex(o => o.id === id);
  if (index !== -1) {
    orders[index].status = status;
    saveOrders(orders);
  }
}

export function useOrder() {
  const orderList = ref<Order[]>(getStoredOrders());

  const refreshOrderList = () => {
    orderList.value = getStoredOrders();
  };

  const addOrderRecord = (order: Omit<Order, 'id'>) => {
    const newOrder = addOrder(order);
    refreshOrderList();
    return newOrder;
  };

  const updateOrder = (id: number, status: OrderStatus) => {
    updateOrderStatus(id, status);
    refreshOrderList();
  };

  return {
    orderList,
    refreshOrderList,
    addOrderRecord,
    updateOrder,
  };
}


