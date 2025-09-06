import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/home',
      name: 'home',
      component: () => import('../pages/HomePage.vue'),
    },
    {
      path: '/info/:id',
      name: 'ProductInfo',
      component: () => import('../pages/ProductInfoPage.vue'),
    },
    {
      path: '/favorite',
      name: 'ProductFavorite',
      component: () => import('../pages/ProductFavorite.vue'),
    },
    {
      path: '/cart',
      name: 'Cart',
      component: () => import('../pages/CartPage.vue'),
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('../pages/auth/LoginPage.vue'),
    },
    {
      path: '/registration',
      name: 'Registration',
      component: () => import('../pages/auth/RegisterPage.vue'),
    },
    {
      path: '/:catchAll(.*)',
      name: 'NotFound',
      component: () => import('../pages/not_found/NotFoundPage.vue'),
    },
  ],
})

export default router
