<script setup>
import { ref, onMounted } from 'vue'

const currentTheme = ref('light')

const popularThemes = ref([
  { name: 'light', label: 'Claro', icon: '☀️' },
  { name: 'dark', label: 'Oscuro', icon: '🌙' },
  { name: 'cupcake', label: 'Cupcake', icon: '🧁' },
  { name: 'synthwave', label: 'Synthwave', icon: '🌆' },
  { name: 'cyberpunk', label: 'Cyberpunk', icon: '🤖' },
  { name: 'valentine', label: 'Valentine', icon: '💝' },
  { name: 'aqua', label: 'Aqua', icon: '🌊' },
  { name: 'luxury', label: 'Luxury', icon: '✨' },
  { name: 'dracula', label: 'Dracula', icon: '🧛‍♂️' },
  { name: 'forest', label: 'Forest', icon: '🌲' }
])

// Función para cambiar el tema
const changeTheme = (themeName) => {
  currentTheme.value = themeName
  document.documentElement.setAttribute('data-theme', themeName)
  localStorage.setItem('selected-theme', themeName)
}

// Cargar tema guardado al montar el componente
onMounted(() => {
  const savedTheme = localStorage.getItem('selected-theme') || 'light'
  currentTheme.value = savedTheme
  document.documentElement.setAttribute('data-theme', savedTheme)
})

const getCurrentThemeInfo = () => {
  return popularThemes.value.find(theme => theme.name === currentTheme.value) || 
         { name: currentTheme.value, label: currentTheme.value, icon: '🎨' }
}
</script>

<template>
  <div class="dropdown dropdown-end">
    <div tabindex="0" role="button" class="btn btn-ghost btn-circle">
      <span class="text-xl">{{ getCurrentThemeInfo().icon }}</span>
    </div>
    <div tabindex="0" class="dropdown-content bg-base-200 rounded-box z-[1] w-72 p-4 shadow-lg">
      <div class="mb-3">
        <h3 class="font-bold text-sm mb-2">Tema Actual</h3>
        <div class="flex items-center gap-2 p-2 bg-base-100 rounded-lg">
          <span class="text-lg">{{ getCurrentThemeInfo().icon }}</span>
          <span class="font-medium">{{ getCurrentThemeInfo().label }}</span>
        </div>
      </div>
      
      <div class="divider my-2"></div>
      
      <div class="mb-3">
        <h3 class="font-bold text-sm mb-2">Temas Populares</h3>
        <div class="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
          <button
            v-for="theme in popularThemes"
            :key="theme.name"
            @click="changeTheme(theme.name)"
            class="btn btn-sm justify-start gap-2"
            :class="currentTheme === theme.name ? 'btn-primary' : 'btn-ghost'"
          >
            <span>{{ theme.icon }}</span>
            <span class="text-xs">{{ theme.label }}</span>
          </button>
        </div>
      </div>
      
      <div class="divider my-2"></div>
      
      <router-link to="/themes" class="btn btn-outline btn-sm w-full">
        <span class="text-lg">🎨</span>
        Ver Todos los Temas
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.dropdown-content {
  min-width: 16rem;
}

.btn {
  transition: all 0.2s ease;
}
</style>