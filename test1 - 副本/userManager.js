// 用户管理工具 - 使用localStorage存储用户数据

// 默认用户数据
const DEFAULT_USER = {
  username: 'admin',
  password: 'admin', // 默认密码
  name: '管理员',
  role: '普通用户',
  avatar: 'https://picsum.photos/100/100',
  company: '北京中宏安科技发展有限公司',
  phone: '138****8888',
  email: 'admin@zhongan.com',
  isEnterprise: false,
  enterprisePacks: 0,
  singlePacks: 0,
  totalCredits: 0,
  usedCredits: 0,
  expireDate: '',
  companyVerified: false
};

// 初始化用户数据（如果不存在）
export function initUserData() {
  const storedUser = localStorage.getItem('userData');
  if (!storedUser) {
    // 存储默认用户数据（密码需要单独存储）
    const userData = { ...DEFAULT_USER };
    delete userData.password; // 密码不存储在用户数据中
    localStorage.setItem('userData', JSON.stringify(userData));
    localStorage.setItem('userPassword', DEFAULT_USER.password);
  }
}

// 验证登录
export function validateLogin(username, password) {
  initUserData();
  
  const storedPassword = localStorage.getItem('userPassword');
  const storedUser = JSON.parse(localStorage.getItem('userData') || '{}');
  
  // 检查用户名和密码
  if (username === 'admin' && password === (storedPassword || 'admin')) {
    return {
      success: true,
      user: storedUser
    };
  }
  
  return {
    success: false,
    message: '用户名或密码错误'
  };
}

// 修改密码
export function changePassword(oldPassword, newPassword) {
  initUserData();
  
  const storedPassword = localStorage.getItem('userPassword') || 'admin';
  
  // 验证旧密码
  if (oldPassword !== storedPassword) {
    return {
      success: false,
      message: '旧密码不正确'
    };
  }
  
  // 验证新密码
  if (!newPassword || newPassword.length < 6) {
    return {
      success: false,
      message: '新密码长度至少为6位'
    };
  }
  
  // 更新密码
  localStorage.setItem('userPassword', newPassword);
  
  return {
    success: true,
    message: '密码修改成功'
  };
}

// 更新用户资料
export function updateUserProfile(profileData) {
  initUserData();
  
  const storedUser = JSON.parse(localStorage.getItem('userData') || '{}');
  const updatedUser = {
    ...storedUser,
    ...profileData
  };
  
  localStorage.setItem('userData', JSON.stringify(updatedUser));
  
  // Sync to Portal User
  const portalUser = JSON.parse(localStorage.getItem('user') || '{}');
  if (portalUser && portalUser.id) {
    if (profileData.companyVerified !== undefined) {
      portalUser.companyVerified = profileData.companyVerified;
    }
    if (profileData.company) {
      portalUser.company = profileData.company;
    }
    localStorage.setItem('user', JSON.stringify(portalUser));
  }
  
  return {
    success: true,
    user: updatedUser,
    message: '资料更新成功'
  };
}

// 消耗额度
export function consumeCredit(amount = 1) {
  initUserData();
  
  const storedUser = JSON.parse(localStorage.getItem('userData') || '{}');
  
  // 检查额度是否足够
  if (storedUser.usedCredits + amount > storedUser.totalCredits) {
     return {
        success: false,
        message: '剩余额度不足，请先充值'
     };
  }
  
  storedUser.usedCredits += amount;
  
  localStorage.setItem('userData', JSON.stringify(storedUser));
  
  // Sync back to Portal User
  const portalUser = JSON.parse(localStorage.getItem('user') || '{}');
  if (portalUser && portalUser.id) {
     portalUser.usedQuota = storedUser.usedCredits;
     // portalUser.quota = storedUser.totalCredits; // Generally quota doesn't change on consume, only usedQuota
     localStorage.setItem('user', JSON.stringify(portalUser));
  }
  
  return {
    success: true,
    user: storedUser,
    message: '额度扣除成功'
  };
}

// 获取当前用户数据
export function getCurrentUser() {
  initUserData();
  const userData = JSON.parse(localStorage.getItem('userData') || '{}');
  
  // Sync companyVerified from portal if exists
  const portalUser = JSON.parse(localStorage.getItem('user') || '{}');
  if (portalUser && portalUser.companyVerified !== undefined) {
    userData.companyVerified = portalUser.companyVerified;
    if (userData.companyVerified !== portalUser.companyVerified) {
      localStorage.setItem('userData', JSON.stringify(userData));
    }
  }
  
  return userData;
}

