# 投标无忧 - 后台管理系统

## 📋 项目说明

本项目为投标无忧门户网站配套的后台管理系统,用于管理所有业务数据,包括咨询表单、用户、订单、项目等。

## ✨ 核心功能

### 1. 咨询表单管理 ⭐
- **智能超时提醒**: 自动检测超过4小时未处理的表单,醒目标红提示
- **来源追踪**: 记录表单来源(首页/价格方案/私有化部署)
- **用户识别**: 区分登录用户和游客,记录IP地址
- **处理流程**: 标记处理状态,添加处理备注
- **多维筛选**: 按状态、来源快速筛选

### 2. 数据总览仪表盘
- 今日核心指标卡片(咨询、订单、收入、用户)
- 7天趋势图表(咨询趋势、收入趋势)
- 待处理事项提醒
- 快速操作入口

### 3. 用户管理
- 用户等级管理(普通/个人会员/企业会员)
- 企业认证状态查看
- 额度使用情况监控
- 搜索和筛选功能

### 4. 订单管理
- 订单状态跟踪
- 套餐类型分类
- 收入统计
- 订单详情查看

### 5. 项目管理
- 投标项目列表
- 处理状态跟踪
- 文件信息查看

### 6. 系统设置
- 管理员信息
- 联系方式配置
- 数据管理工具

## 🚀 快速开始

### 访问地址
```
后台登录: http://localhost:5173/admin/login
```

### 登录凭证
```
账号: admin
密码: admin123
```

## 📁 项目结构

```
src/
├── pages/admin/              # 后台管理页面
│   ├── Login.vue            # 登录页
│   ├── Layout.vue           # 布局组件
│   ├── Dashboard.vue        # 数据总览
│   ├── Consults.vue         # 咨询表单管理
│   ├── Users.vue            # 用户管理
│   ├── Orders.vue           # 订单管理
│   ├── Projects.vue         # 项目管理
│   └── Settings.vue         # 系统设置
├── composables/             # 组合式函数
│   ├── useAdmin.ts          # 管理员认证
│   ├── useConsultForm.ts    # 咨询表单管理
│   └── useAdminStats.ts     # 统计数据
├── types/
│   └── admin.ts             # 后台类型定义
└── router/index.ts          # 路由配置(已添加后台路由)
```

## 🎯 业务流程

### 咨询表单处理流程

1. **用户提交** 
   - 用户在门户页面(首页/价格/私有化)填写表单
   - 系统记录提交时间、IP、用户信息

2. **自动监控**
   - 系统每分钟检查一次超时状态
   - 超过4小时未处理自动标红

3. **管理员处理**
   - 查看表单详情
   - 标记处理并添加备注
   - 联系客户

4. **数据统计**
   - 实时统计待处理/已处理数量
   - 生成趋势报告

## 🔐 权限系统

### 角色定义
- **超级管理员**: 所有权限
- **管理员**: 大部分管理权限
- **操作员**: 仅处理咨询表单

### 路由守卫
- 未登录自动跳转登录页
- 已登录访问登录页跳转仪表盘
- 所有管理页面需要管理员权限

## 💾 数据存储

### LocalStorage 键值
- `admin_user`: 管理员登录信息
- `admin_consult_forms`: 咨询表单数据
- `user`: 用户信息(复用前台)
- `orders`: 订单信息(复用前台)

## 📊 数据模型

### ConsultForm (咨询表单)
```typescript
{
  id: string;              // 唯一标识
  source: string;          // 来源页面
  company: string;         // 企业名称
  name: string;            // 联系人
  phone: string;           // 电话
  ip: string;              // IP地址
  userEmail?: string;      // 登录用户邮箱
  userId?: string;         // 登录用户ID
  submittedAt: string;     // 提交时间
  isProcessed: boolean;    // 是否已处理
  processedAt?: string;    // 处理时间
  processedBy?: string;    // 处理人
  note?: string;           // 处理备注
  isOverdue: boolean;      // 是否超时(>4小时)
}
```

## 🎨 UI 设计特点

- **现代化玻璃态设计**: 使用 backdrop-blur 和半透明背景
- **渐变色彩系统**: 蓝色、紫色、青色为主色调
- **响应式布局**: 适配桌面和平板设备
- **状态颜色编码**: 
  - 🔵 蓝色 - 待处理
  - 🔴 红色 - 已超时/警告
  - 🟢 绿色 - 已完成/成功
  - 🟠 橙色 - 待支付/进行中

## 🔔 重要提醒

### 超时检测机制
- **检测周期**: 每60秒自动检查一次
- **超时阈值**: 提交后4小时
- **视觉提示**: 表格行背景变红,状态标签显示"已超时"
- **统计显示**: 仪表盘和表单管理页都会显示超时数量

### 表单来源标识
所有咨询表单都清晰标注来源:
- 🏠 首页 (home)
- 💰 价格方案 (pricing)  
- 🔒 私有化部署 (private_deployment)

## 🛠️ 技术栈

- Vue 3 + TypeScript
- Vue Router (路由管理)
- Composition API (状态管理)
- Lucide Vue Next (图标库)
- Tailwind CSS (样式框架)

## 📈 未来扩展

1. **接入真实后端API**
   - RESTful API 或 GraphQL
   - JWT 认证
   - 实时 WebSocket 通知

2. **数据导出功能**
   - Excel 导出
   - PDF 报表生成
   - 数据备份

3. **高级功能**
   - 邮件/短信通知
   - 自动分配客服
   - 智能客户标签
   - 数据可视化大屏

## 📝 开发日志

- ✅ 2026-02-08: 完成后台管理系统基础架构
- ✅ 实现咨询表单管理(含超时检测)
- ✅ 实现用户/订单/项目管理
- ✅ 实现数据统计仪表盘
- ✅ 集成门户表单提交功能

## 👨‍💻 开发者说明

### 修改默认账号
在 `src/composables/useAdmin.ts` 中修改 `login` 函数的验证逻辑。

### 添加新的管理页面
1. 在 `src/pages/admin/` 创建新页面
2. 在 `src/router/index.ts` 添加路由
3. 在 `src/pages/admin/Layout.vue` 的 `menuItems` 添加菜单项

### 自定义超时阈值
在 `src/composables/useConsultForm.ts` 的 `updateOverdueStatus` 函数中修改:
```typescript
const hoursDiff = (now.getTime() - submittedTime.getTime()) / (1000 * 60 * 60);
const shouldBeOverdue = hoursDiff > 4; // 修改这里的数字
```

## 📞 支持

如有问题,请联系开发团队或查阅完整使用文档。

---

**投标无忧团队** © 2026
