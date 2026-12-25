import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { projects } from '@/data/projects'
import {
  finishPageDwell,
  startPageDwell,
  trackPageView,
  trackProjectView,
} from '@/utils/analytics'

const projectIds = new Set(projects.map((project) => project.id))

function projectIdForRoute(to) {
  if (to.name !== 'project-detail') return null
  const raw = to.params.id
  const projectId = Array.isArray(raw) ? raw[0] : raw
  return typeof projectId === 'string' && projectIds.has(projectId) ? projectId : null
}

const router = createRouter({
  // 使用 HTML5 History 模式，URL 中不会有 #；部署时需要服务器做 SPA 回退（见 README）
  history: createWebHistory(import.meta.env.BASE_URL),
  // 换页回到顶部；浏览器前进/后退时还原离开时的位置
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // 路由级代码分割：访问到该页面时才加载对应组件
      component: () => import('@/views/AboutView.vue'),
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('@/views/ProjectsView.vue'),
    },
    {
      path: '/projects/:id',
      name: 'project-detail',
      component: () => import('@/views/ProjectsDetailView.vue'),
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('@/views/ContactView.vue'),
    },
    {
      path: '/console',
      name: 'console',
      component: () => import('@/views/AdminView.vue'),
    },
    {
      // 技能页已并入「关于我」，保留旧链接可用
      path: '/skills',
      redirect: '/about',
    },
    {
      // 兜底：未知路径回首页，避免 RouterView 渲染空白页
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.beforeEach((to, from) => {
  if (to.fullPath !== from.fullPath) finishPageDwell()
})

router.afterEach((to, _from, failure) => {
  if (failure || to.path.startsWith('/console')) return
  const projectId = projectIdForRoute(to)
  startPageDwell(projectId)
  trackPageView()
  if (projectId) trackProjectView(projectId)
})

export default router
