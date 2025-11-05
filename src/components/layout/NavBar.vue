<template>
  <!-- Navbar superior -->
  <div class="navbar bg-base-100 border-b border-base-300">
    <!-- Mobile menu button -->
    <div class="navbar-start">
      <button 
        @click="$emit('toggle-drawer')"
        class="btn btn-square btn-ghost lg:hidden"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>
      
      <!-- Logo/Brand en desktop -->
      <div class="hidden lg:flex items-center space-x-2">
        <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <span class="text-primary-content font-bold text-lg">V</span>
        </div>
        <span class="font-bold text-xl">Vue Admin Template</span>
      </div>
    </div>

    <!-- Center section - Search -->
    <div class="navbar-center hidden md:flex">
      <div class="form-control">
        <input 
          type="text" 
          placeholder="Buscar..." 
          class="input input-bordered w-64" 
        />
      </div>
    </div>

    <!-- Right section -->
    <div class="navbar-end">
      <div class="flex items-center space-x-2">
        <!-- Dark mode toggle -->
        <DarkModeToggle />
        
        <!-- Theme selector -->
        <ThemeSelector />
        
        <!-- Notifications -->
        <div class="dropdown dropdown-end">
          <div tabindex="0" role="button" class="btn btn-ghost btn-circle">
            <div class="indicator">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5zM10.121 4.464a3 3 0 1 1 4.243 4.243L12 11.071l-2.364-2.364a3 3 0 0 1 4.485-4.243z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5z"/>
              </svg>
              <span class="badge badge-xs badge-primary indicator-item">{{ notifications.length }}</span>
            </div>
          </div>
          <div tabindex="0" class="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-80">
            <div class="font-semibold text-lg mb-2 px-2">Notificaciones</div>
            <div v-if="notifications.length === 0" class="text-base-content/70 p-4 text-center">
              No hay notificaciones
            </div>
            <div v-else class="space-y-1">
              <div 
                v-for="notification in notifications" 
                :key="notification.id"
                class="p-3 hover:bg-base-200 rounded-lg cursor-pointer"
              >
                <div class="font-medium">{{ notification.title }}</div>
                <div class="text-sm text-base-content/70">{{ notification.message }}</div>
                <div class="text-xs text-base-content/50 mt-1">{{ notification.time }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- User menu -->
        <div class="dropdown dropdown-end">
          <div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
            <div class="w-10 rounded-full">
              <img 
                :src="user.avatar || '/api/placeholder/40/40'" 
                :alt="user.name"
                class="rounded-full"
              />
            </div>
          </div>
          <ul tabindex="0" class="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
            <li class="menu-title">
              <span>{{ user.name }}</span>
              <span class="text-xs text-base-content/70">{{ user.email }}</span>
            </li>
            <li><router-link to="/profile">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
              Mi Perfil
            </router-link></li>
            <li><router-link to="/settings">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              Configuración
            </router-link></li>
            <li><router-link to="/help">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              Ayuda
            </router-link></li>
            <div class="divider my-1"></div>
            <li>
              <button @click="handleLogout" class="text-error">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                </svg>
                Cerrar Sesión
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import ThemeSelector from '@/components/layout/ThemeSelector.vue'
import DarkModeToggle from '@/components/layout/DarkModeToggle.vue'

// Emits
defineEmits(['toggle-drawer'])

// Router y auth
const router = useRouter()
const { user, logout } = useAuth()

// Notificaciones mock (puedes conectarlo a un API real)
const notifications = ref([
  {
    id: 1,
    title: 'Nuevo usuario registrado',
    message: 'Juan Pérez se ha registrado en el sistema',
    time: 'hace 5 minutos'
  },
  {
    id: 2,
    title: 'Producto actualizado',
    message: 'El producto #123 ha sido modificado',
    time: 'hace 1 hora'
  }
])

// Manejar logout
const handleLogout = async () => {
  try {
    await logout()
    router.push('/login')
  } catch (error) {
    console.error('Error al cerrar sesión:', error)
  }
}
</script>