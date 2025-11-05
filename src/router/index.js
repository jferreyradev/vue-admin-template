import { createRouter, createWebHistory } from 'vue-router'

// Importar solo las vistas esenciales
import Dashboard from '@/views/Dashboard.vue'
import Login from '@/views/Login.vue'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard,
    meta: { title: 'Dashboard' }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { title: 'Login' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Guard simple para actualizar el título
router.beforeEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} | Admin Simple` : 'Admin Simple'
})

export default router
