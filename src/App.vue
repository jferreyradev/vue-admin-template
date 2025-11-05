<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

// Verificar si estamos en la página de login para ocultar el header
const isLoginPage = computed(() => route.name === 'Login')

const logout = () => {
  router.push('/login')
}
</script>

<template>
  <div id="app" class="min-h-screen bg-base-100">
    <!-- Header simple - solo se muestra si NO estamos en login -->
    <header v-if="!isLoginPage" class="navbar bg-base-200 shadow-sm">
      <div class="flex-1">
        <router-link to="/" class="btn btn-ghost text-xl">Admin Simple</router-link>
      </div>
      <div class="flex-none gap-2">
        <span class="text-sm">Versión Mínima</span>
        <button @click="logout" class="btn btn-sm btn-outline">
          🚪 Cerrar Sesión
        </button>
      </div>
    </header>
    
    <!-- Contenido principal -->
    <main class="container mx-auto p-4" :class="{ 'pt-0': isLoginPage }">
      <router-view />
    </main>
    
    <!-- Footer simple - solo se muestra si NO estamos en login -->
    <footer v-if="!isLoginPage" class="footer footer-center p-4 bg-base-200 text-base-content">
      <p>&copy; 2025 Admin Template Mínimo</p>
    </footer>
  </div>
</template>

<style>
@import './style.css';
</style>
