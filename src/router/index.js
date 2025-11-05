import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

// Importar las vistas
import Login from '@/views/Login.vue'
import Dashboard from '@/views/Dashboard.vue'
import Productos from '@/views/Productos.vue'
import Usuarios from '@/views/Usuarios.vue'
import Reportes from '@/views/Reportes.vue'
import Configuracion from '@/views/Configuracion.vue'
import Profile from '@/views/Profile.vue'
import Settings from '@/views/Settings.vue'
import Themes from '@/views/Themes.vue'
import Help from '@/views/Help.vue'
import About from '@/views/About.vue'
import Contact from '@/views/Contact.vue'
import Privacy from '@/views/Privacy.vue'
import Terms from '@/views/Terms.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { 
      title: 'Iniciar Sesión',
      layout: 'auth', // Layout diferente para auth
      requiresAuth: false 
    }
  },
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard,
    meta: { 
      title: 'Dashboard',
      requiresAuth: true 
    }
  },
  {
    path: '/productos',
    name: 'Productos',
    component: Productos,
    meta: { 
      title: 'Productos',
      requiresAuth: true,
      roles: ['admin', 'editor'] // Solo admin y editor pueden acceder
    }
  },
  {
    path: '/usuarios',
    name: 'Usuarios',
    component: Usuarios,
    meta: { 
      title: 'Usuarios',
      requiresAuth: true,
      roles: ['admin'] // Solo admin puede acceder
    }
  },
  {
    path: '/reportes',
    name: 'Reportes',
    component: Reportes,
    meta: { 
      title: 'Reportes',
      requiresAuth: true 
    }
  },
  {
    path: '/configuracion',
    name: 'Configuracion',
    component: Configuracion,
    meta: { 
      title: 'Configuración',
      requiresAuth: true,
      roles: ['admin'] // Solo admin puede acceder
    }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: { 
      title: 'Perfil',
      requiresAuth: true 
    }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: Settings,
    meta: { 
      title: 'Configuración',
      requiresAuth: true 
    }
  },
  {
    path: '/themes',
    name: 'Themes',
    component: Themes,
    meta: { 
      title: 'Temas',
      requiresAuth: true 
    }
  },
  {
    path: '/help',
    name: 'Help',
    component: Help,
    meta: { 
      title: 'Ayuda',
      requiresAuth: true 
    }
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: { 
      title: 'Acerca de',
      requiresAuth: false 
    }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: Contact,
    meta: { 
      title: 'Contacto',
      requiresAuth: false 
    }
  },
  {
    path: '/privacy',
    name: 'Privacy',
    component: Privacy,
    meta: { 
      title: 'Privacidad',
      requiresAuth: false 
    }
  },
  {
    path: '/terms',
    name: 'Terms',
    component: Terms,
    meta: { 
      title: 'Términos',
      requiresAuth: false 
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue'),
    meta: { 
      title: 'Página no encontrada',
      requiresAuth: false 
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Guard de navegación para autenticación
router.beforeEach(async (to, from, next) => {
  const { isAuthenticated, canAccessRoute, initAuth } = useAuth()
  
  // Inicializar auth si no está inicializado
  initAuth()
  
  // Actualizar título de la página
  document.title = to.meta.title ? `${to.meta.title} | Vue Admin Template` : 'Vue Admin Template'
  
  // Si la ruta requiere autenticación
  if (to.meta.requiresAuth) {
    if (!isAuthenticated.value) {
      // No autenticado, redireccionar al login
      next({
        name: 'Login',
        query: { redirect: to.fullPath } // Guardar URL de destino
      })
      return
    }
    
    // Verificar permisos de rol
    if (!canAccessRoute(to.meta)) {
      // No tiene permisos, redireccionar al dashboard
      next({ name: 'Dashboard' })
      return
    }
  }
  
  // Si ya está autenticado y trata de acceder al login
  if (to.name === 'Login' && isAuthenticated.value) {
    next({ name: 'Dashboard' })
    return
  }
  
  next()
})

export default router