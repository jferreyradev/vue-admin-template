<script setup>
import { ref, defineEmits } from 'vue'
import ThemeSelector from './ThemeSelector.vue'
import DarkModeToggle from './DarkModeToggle.vue'

const emit = defineEmits(['toggle-drawer'])

const currentUser = {
  name: 'Usuario Demo',
  avatar: 'https://picsum.photos/200/200?random=1'
}

const notifications = ref([
  { id: 1, message: 'Nuevo mensaje', icon: '📧' },
  { id: 2, message: 'Tarea completada', icon: '✅' },
  { id: 3, message: 'Nuevo usuario registrado', icon: '🎉' }
])

const toggleDrawer = () => {
  emit('toggle-drawer')
}
</script>

<template>
  <div class="navbar bg-base-200 shadow-lg">
    <!-- Botón del menú para móviles -->
    <div class="flex-none lg:hidden">
      <button @click="toggleDrawer" class="btn btn-square btn-ghost">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block w-6 h-6 stroke-current">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>
    </div>
    
    <!-- Logo y título -->
    <div class="flex-1">
      <router-link to="/" class="btn btn-ghost text-xl">
        🚀 Front Liq Lib
      </router-link>
    </div>
    
    <!-- Acciones del navbar -->
    <div class="flex-none gap-2">
      <!-- Toggle modo oscuro rápido -->
      <DarkModeToggle />
      
      <!-- Selector de temas -->
      <ThemeSelector />
      
      <!-- Notificaciones -->
      <div class="dropdown dropdown-end">
        <div tabindex="0" role="button" class="btn btn-ghost btn-circle">
          <div class="indicator">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-3.5-3.5a5.5 5.5 0 1 0-1.414 1.414L15 17z" />
            </svg>
            <span class="badge badge-xs badge-primary indicator-item">{{ notifications.length }}</span>
          </div>
        </div>
        <ul tabindex="0" class="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
          <li v-for="notification in notifications" :key="notification.id">
            <a>{{ notification.icon }} {{ notification.message }}</a>
          </li>
        </ul>
      </div>
      
      <!-- Perfil del usuario -->
      <div class="dropdown dropdown-end">
        <div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
          <div class="w-10 rounded-full">
            <img :src="currentUser.avatar" :alt="currentUser.name" />
          </div>
        </div>
        <ul tabindex="0" class="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
          <li>
            <router-link to="/profile" class="justify-between">
              Perfil
              <span class="badge">Nuevo</span>
            </router-link>
          </li>
          <li>
            <router-link to="/settings">Configuración</router-link>
          </li>
          <li><a @click="logout">Cerrar sesión</a></li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    logout() {
      // Implementar lógica de logout
      console.log('Cerrando sesión...')
    }
  }
}
</script>