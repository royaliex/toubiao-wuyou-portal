import { ref, computed } from 'vue';
import type { Admin } from '../types/admin';

const currentAdmin = ref<Admin | null>(null);

// 初始化
const savedAdmin = localStorage.getItem('admin_user');
if (savedAdmin) {
  try {
    currentAdmin.value = JSON.parse(savedAdmin);
  } catch (e) {
    localStorage.removeItem('admin_user');
  }
}

export function useAdmin() {
  const isLoggedIn = computed(() => currentAdmin.value !== null);
  
  const login = async (username: string, password: string): Promise<boolean> => {
    // 模拟登录验证
    // 实际应该调用后端API
    if (username === 'admin' && password === 'admin123') {
      currentAdmin.value = {
        id: 'admin_1',
        username: 'admin',
        name: '系统管理员',
        email: 'admin@toubiaowuyou.com',
        role: 'super_admin',
        roleLabel: '超级管理员',
        createdAt: new Date().toISOString()
      };
      
      localStorage.setItem('admin_user', JSON.stringify(currentAdmin.value));
      return true;
    }
    
    return false;
  };
  
  const logout = () => {
    currentAdmin.value = null;
    localStorage.removeItem('admin_user');
  };
  
  const hasPermission = (permission: string): boolean => {
    if (!currentAdmin.value) return false;
    
    // 超级管理员拥有所有权限
    if (currentAdmin.value.role === 'super_admin') return true;
    
    // 这里可以根据角色定义详细的权限控制
    // 普通管理员的权限
    if (currentAdmin.value.role === 'admin') {
      return ['view_users', 'view_orders', 'view_consults', 'process_consults'].includes(permission);
    }
    
    // 操作员的权限
    if (currentAdmin.value.role === 'operator') {
      return ['view_consults', 'process_consults'].includes(permission);
    }
    
    return false;
  };
  
  return {
    currentAdmin,
    isLoggedIn,
    login,
    logout,
    hasPermission
  };
}
