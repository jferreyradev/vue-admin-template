<script setup>
import { ref, onMounted } from 'vue'

const isDarkMode = ref(false)

// Función para alternar entre light y dark
const toggleDarkMode = () => {
  const newTheme = isDarkMode.value ? 'light' : 'dark'
  isDarkMode.value = !isDarkMode.value
  
  document.documentElement.setAttribute('data-theme', newTheme)
  localStorage.setItem('selected-theme', newTheme)
}

// Verificar tema actual al cargar
onMounted(() => {
  const currentTheme = localStorage.getItem('selected-theme') || 'light'
  isDarkMode.value = currentTheme === 'dark'
})
</script>

<template>
  <label class="flex cursor-pointer gap-2">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="5"/>
      <path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>
    </svg>
    <input 
      type="checkbox" 
      :checked="isDarkMode"
      @change="toggleDarkMode"
      class="toggle theme-controller" 
    />
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  </label>
</template>

<style scoped>
.theme-controller {
  --tglbg: hsl(var(--b3));
}

.theme-controller:checked {
  --tglbg: hsl(var(--b1));
}
</style>