<script setup>
import { ref } from 'vue'
import NavBar from './NavBar.vue'
import SideBar from './SideBar.vue'
import AppFooter from './AppFooter.vue'

// Estado para controlar el drawer
const isDrawerOpen = ref(false)

const toggleDrawer = () => {
  isDrawerOpen.value = !isDrawerOpen.value
}

const closeDrawer = () => {
  isDrawerOpen.value = false
}
</script>

<template>
  <div class="drawer lg:drawer-open">
    <!-- Toggle del drawer (checkbox oculto) -->
    <input 
      id="drawer-toggle" 
      type="checkbox" 
      class="drawer-toggle" 
      v-model="isDrawerOpen"
    />
    
    <!-- Contenido principal -->
    <div class="drawer-content flex flex-col">
      <!-- Navbar -->
      <NavBar @toggle-drawer="toggleDrawer" />
      
      <!-- Contenido principal -->
      <main class="flex-1 p-6 bg-base-100">
        <!-- Slot para el contenido de las vistas -->
        <router-view />
      </main>
      
      <!-- Footer -->
      <AppFooter />
    </div>
    
    <!-- Sidebar -->
    <SideBar 
      :is-open="isDrawerOpen" 
      @close="closeDrawer" 
    />
  </div>
</template>

<style scoped>
/* Estilos adicionales si son necesarios */
</style>