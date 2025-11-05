<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import MainLayout from '@/components/layout/MainLayout.vue'

const route = useRoute()

// Detectar si estamos en una página que requiere layout de auth
const isAuthLayout = computed(() => {
  return route.meta?.layout === 'auth'
})
</script>

<template>
  <div id="app">
    <!-- Layout de autenticación para login -->
    <template v-if="isAuthLayout">
      <router-view />
    </template>
    
    <!-- Layout principal para la aplicación -->
    <template v-else>
      <MainLayout />
    </template>
  </div>
</template>

<style>
@import './style.css';
</style>
