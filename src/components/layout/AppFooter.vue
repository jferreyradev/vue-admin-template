<script setup>
import { ref } from 'vue'

const currentYear = new Date().getFullYear()
const companyName = 'Vue Admin Template'

const footerLinks = ref([
  { name: 'Acerca de', route: '/about' },
  { name: 'Contacto', route: '/contact' },
  { name: 'Privacidad', route: '/privacy' },
  { name: 'Términos', route: '/terms' }
])
</script>

<template>
  <footer class="footer footer-center bg-base-200 text-base-content p-4">
    <aside>
      <div class="flex flex-wrap justify-center gap-4 mb-2">
        <router-link 
          v-for="link in footerLinks" 
          :key="link.name"
          :to="link.route"
          class="link link-hover text-sm"
        >
          {{ link.name }}
        </router-link>
      </div>
      <p class="text-sm">
        Copyright © {{ currentYear }} - Todos los derechos reservados por {{ companyName }}
      </p>
    </aside>
  </footer>
</template>