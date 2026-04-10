import { createRouter, createWebHistory } from 'vue-router';
import PortalHome from '../pages/portal/Home.vue';
import Pricing from '../pages/portal/Pricing.vue';
import Solution from '../pages/portal/Solution.vue';
import About from '../pages/portal/About.vue';
import PrivateDeployment from '../pages/portal/PrivateDeployment.vue';
import Cases from '../pages/portal/Cases.vue';
import Partner from '../pages/portal/Partner.vue';
// import Login from '../pages/auth/Login.vue'; // Removed
// import Register from '../pages/auth/Register.vue'; // Removed
import UserDashboard from '../pages/user/Dashboard.vue';
import UserAssets from '../pages/user/Assets.vue';
import UserOrders from '../pages/user/Orders.vue';
import UserTeam from '../pages/user/Team.vue';
import UserLayout from '../pages/user/Layout.vue';
// Admin Routes
import AdminLogin from '../pages/admin/Login.vue';
import AdminLayout from '../pages/admin/Layout.vue';
import AdminDashboard from '../pages/admin/Dashboard.vue';
import AdminConsults from '../pages/admin/Consults.vue';
import AdminUsers from '../pages/admin/Users.vue';
import AdminOrders from '../pages/admin/Orders.vue';
import AdminProjects from '../pages/admin/Projects.vue';
import AdminSettings from '../pages/admin/Settings.vue';
import AdminPackages from '../pages/admin/Packages.vue';
import AdminNotifications from '../pages/admin/Notifications.vue';
import { useAdmin } from '../composables/useAdmin';

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    return { top: 0 }
  },
  routes: [
    // Portal Routes
    {
      path: '/',
      component: PortalHome,
    },
    {
      path: '/pricing',
      component: Pricing,
    },
    {
      path: '/solution',
      component: Solution,
    },
    {
      path: '/about',
      component: About,
    },
    {
      path: '/private-deployment',
      component: PrivateDeployment,
    },
    {
      path: '/cases',
      component: Cases,
    },
    {
      path: '/partner',
      component: Partner,
    },
    
    // Auth Routes - Redirect to home to use Modal
    {
      path: '/login',
      redirect: '/',
    },
    {
      path: '/register',
      redirect: '/',
    },

    // User Center Routes (Mid-Office)
    {
      path: '/user',
      component: UserLayout,
      children: [
        {
          path: '',
          redirect: '/user/dashboard',
        },
        {
          path: 'dashboard',
          component: UserDashboard,
        },
        {
          path: 'assets',
          component: UserAssets,
        },
        {
          path: 'orders',
          component: UserOrders,
        },
        {
          path: 'team',
          component: UserTeam,
        },
      ],
    },
    // Platform Integration Route
    {
      path: '/platform',
      component: () => import('../pages/platform/AppWrapper.vue'),
    },
    
    // Admin Routes
    {
      path: '/admin/login',
      component: AdminLogin,
      meta: { requiresGuest: true }
    },
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAdmin: true },
      children: [
        {
          path: '',
          redirect: '/admin/dashboard',
        },
        {
          path: 'dashboard',
          component: AdminDashboard,
        },
        {
          path: 'consults',
          component: AdminConsults,
        },
        {
          path: 'users',
          component: AdminUsers,
        },
        {
          path: 'orders',
          component: AdminOrders,
        },
        {
          path: 'projects',
          component: AdminProjects,
        },
        {
          path: 'packages',
          component: AdminPackages,
        },
        {
          path: 'notifications',
          component: AdminNotifications,
        },
        {
          path: 'settings',
          component: AdminSettings,
        },
      ],
    },
  ],
});

// 路由守卫
router.beforeEach((to, from, next) => {
  const { isLoggedIn } = useAdmin();
  
  // 如果需要管理员权限
  if (to.meta.requiresAdmin) {
    if (!isLoggedIn.value) {
      next('/admin/login');
    } else {
      next();
    }
  }
  // 如果是访客页面(已登录则跳转)
  else if (to.meta.requiresGuest) {
    if (isLoggedIn.value) {
      next('/admin/dashboard');
    } else {
      next();
    }
  }
  else {
    next();
  }
});

export default router;
