import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/Login.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/auth/Register.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    name: 'Layout',
    component: () => import('@/views/layout/Index.vue'),
    redirect: '/dashboard',
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue'),
        meta: { title: '首页' }
      },
      {
        path: 'document',
        name: 'Document',
        component: () => import('@/views/document/Upload.vue'),
        meta: { title: '文档管理' }
      },
      {
        path: 'graph',
        name: 'Graph',
        component: () => import('@/views/graph/Index.vue'),
        meta: { title: '能力图谱' }
      },
      {
        path: 'match',
        name: 'Match',
        component: () => import('@/views/match/Index.vue'),
        meta: { title: '智能匹配' }
      },
      {
        path: 'admin',
        name: 'Admin',
        component: () => import('@/views/admin/Index.vue'),
        meta: { title: '管理后台', roles: ['admin'] }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  
  if (to.meta.requiresAuth && !userStore.token) {
    next('/login')
    return
  }
  
  if (to.path === '/login' && userStore.token) {
    next('/')
    return
  }
  
  if (to.meta.roles && to.meta.roles.length > 0) {
    const hasRole = to.meta.roles.includes(userStore.userRole)
    if (!hasRole) {
      next('/dashboard')
      return
    }
  }
  
  next()
})

export default router
