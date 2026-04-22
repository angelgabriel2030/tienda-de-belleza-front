import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'landing',
    component: () => import('@/views/public/LandingPage.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: { guestOnly: true },
  },
  {
    path: '/admin',
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'admin.products',
        component: () => import('@/views/admin/ProductsView.vue'),
      },
      {
        path: 'categories',
        name: 'admin.categories',
        component: () => import('@/views/admin/CategoriesView.vue'),
      },
      {
        path: 'hero',
        name: 'admin.hero',
        component: () => import('@/views/admin/HeroView.vue'),
      },
      {
        path: 'texts',
        name: 'admin.texts',
        component: () => import('@/views/admin/TextsView.vue'),
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return next({ name: 'login' })
  }

  if (to.meta.guestOnly && auth.isAuthenticated) {
    return next({ name: 'admin.products' })
  }

  next()
})

export default router