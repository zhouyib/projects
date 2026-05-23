import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页', showTabBar: true }
  },
  {
    path: '/encyclopedia',
    name: 'Encyclopedia',
    component: () => import('@/views/Encyclopedia.vue'),
    meta: { title: '中医百科', showTabBar: true }
  },
  {
    path: '/meridians',
    name: 'Meridians',
    component: () => import('@/views/Meridians.vue'),
    meta: { title: '经络总览', showTabBar: true }
  },
  {
    path: '/meridian/:id',
    name: 'MeridianDetail',
    component: () => import('@/views/MeridianDetail.vue'),
    meta: { title: '经络详情', showTabBar: false }
  },
  {
    path: '/meridian/:meridianId/acupoint/:acupointName',
    name: 'AcupointDetail',
    component: () => import('@/views/AcupointDetail.vue'),
    meta: { title: '穴位详情', showTabBar: false }
  },
  {
    path: '/ai-chat',
    name: 'AIChat',
    component: () => import('@/views/AIChat.vue'),
    meta: { title: 'AI问诊', showTabBar: true }
  },
  {
    path: '/cases',
    name: 'Cases',
    component: () => import('@/views/Cases.vue'),
    meta: { title: '病例', showTabBar: true }
  },
  {
    path: '/case/:id',
    name: 'CaseDetail',
    component: () => import('@/views/CaseDetail.vue'),
    meta: { title: '病例详情', showTabBar: false }
  },
  {
    path: '/case/new',
    name: 'CaseNew',
    component: () => import('@/views/CaseNew.vue'),
    meta: { title: '新增病例', showTabBar: false }
  },
  {
    path: '/diagnosis',
    name: 'Diagnosis',
    component: () => import('@/views/Diagnosis.vue'),
    meta: { title: '问诊', showTabBar: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/views/Profile.vue'),
    meta: { title: '我的', showTabBar: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, _from, next) => {
  document.title = (to.meta.title as string) || '中医诊疗助手'
  next()
})

export default router
