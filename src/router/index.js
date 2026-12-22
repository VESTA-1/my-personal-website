// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Profile from '../views/Profile.vue'
import Projects from '../views/Projects.vue'

// 定義網址路徑 (path) 與對應的元件 (component)
const routes = [
  {
    path: '/',
    name: 'Profile',
    component: Profile,
    meta: { title: '個人簡介 | 個人網站' }
  },
  {
    path: '/projects',
    name: 'Projects',
    component: Projects,
    meta: { title: '專案介紹 | 個人網站' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

router.afterEach((to) => {
  document.title = to.meta?.title || '個人網站'
})

export default router