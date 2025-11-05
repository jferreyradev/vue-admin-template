<script setup>
import { ref, defineProps, defineEmits } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])
const router = useRouter()
const route = useRoute()

const currentUser = {
  name: 'Usuario Demo',
  avatar: 'https://picsum.photos/200/200?random=1',
  role: 'Administrador'
}

const navigationItems = ref([
  { name: 'Dashboard', icon: '🏠', route: '/' },
  { name: 'Productos', icon: '📦', route: '/productos' },
  { name: 'Usuarios', icon: '👥', route: '/usuarios' },
  { name: 'Reportes', icon: '📊', route: '/reportes' },
  { name: 'Configuración', icon: '⚙️', route: '/configuracion' }
])

const helpItems = ref([
  { name: 'Temas', icon: '🎨', route: '/themes' },
  { name: 'Ayuda', icon: '❓', route: '/help' }
])

const isActiveRoute = (routePath) => {
  return route.path === routePath
}

const navigateTo = (routePath) => {
  router.push(routePath)
  emit('close')
}

const closeSidebar = () => {
  emit('close')
}
</script>

<template>
  <div class="drawer-side">
    <label 
      for="drawer-toggle" 
      aria-label="close sidebar" 
      class="drawer-overlay"
      @click="closeSidebar"
    ></label>
    
    <aside class="bg-base-200 text-base-content min-h-full w-80 p-4">
    <!-- Logo del sidebar -->
    <div class="flex items-center space-x-2 p-4 border-b border-base-300">
      <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
        <span class="text-primary-content font-bold text-lg">V</span>
      </div>
      <span class="font-bold text-xl">Vue Admin Template</span>
    </div>      <!-- Navegación principal -->
      <ul class="menu w-full">
        <li v-for="item in navigationItems" :key="item.name">
          <a 
            @click="navigateTo(item.route)"
            :class="{ 'active': isActiveRoute(item.route) }"
            class="flex items-center gap-3 text-base cursor-pointer"
          >
            <span class="text-xl">{{ item.icon }}</span>
            <span>{{ item.name }}</span>
          </a>
        </li>
        
        <!-- Divider -->
        <div class="divider"></div>
        
        <!-- Sección de configuración -->
        <li class="menu-title">
          <span>Configuración</span>
        </li>
        <li v-for="item in helpItems" :key="item.name">
          <a 
            @click="navigateTo(item.route)"
            :class="{ 'active': isActiveRoute(item.route) }"
            class="flex items-center gap-3 text-base cursor-pointer"
          >
            <span class="text-xl">{{ item.icon }}</span>
            <span>{{ item.name }}</span>
          </a>
        </li>
      </ul>
      
      <!-- Card de usuario en el sidebar -->
      <div class="card bg-base-100 shadow-lg mt-8">
        <div class="card-body items-center text-center p-4">
          <div class="avatar">
            <div class="w-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
              <img :src="currentUser.avatar" :alt="currentUser.name" />
            </div>
          </div>
          <h3 class="card-title text-sm">{{ currentUser.name }}</h3>
          <p class="text-xs opacity-70">{{ currentUser.role }}</p>
          <div class="card-actions">
            <button 
              @click="navigateTo('/profile')" 
              class="btn btn-primary btn-sm"
            >
              Perfil
            </button>
          </div>
        </div>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.menu .active {
  background-color: hsl(var(--p));
  color: hsl(var(--pc));
}
</style>