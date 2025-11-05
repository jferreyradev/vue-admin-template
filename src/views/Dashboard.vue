<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Datos mínimos para el dashboard
const welcomeMessage = ref('¡Bienvenido al Admin Simple!')
const currentTime = ref(new Date().toLocaleDateString())

// Funciones para los botones de acción
const goToLogin = () => router.push('/login')
const showAlert = (action) => {
  alert(`Función "${action}" - En una versión completa aquí iría la funcionalidad real.`)
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="card bg-base-200 shadow-sm">
      <div class="card-body">
        <h1 class="card-title text-2xl">{{ welcomeMessage }}</h1>
        <p class="text-base-content/60">Fecha: {{ currentTime }}</p>
        <div class="card-actions justify-end">
          <button @click="goToLogin" class="btn btn-sm btn-outline">
            🔄 Ir al Login
          </button>
        </div>
      </div>
    </div>

    <!-- Stats simples -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="stat bg-base-200 rounded-lg">
        <div class="stat-title">Usuarios</div>
        <div class="stat-value text-primary">150</div>
        <div class="stat-desc">Total registrados</div>
      </div>
      
      <div class="stat bg-base-200 rounded-lg">
        <div class="stat-title">Productos</div>
        <div class="stat-value text-secondary">89</div>
        <div class="stat-desc">En inventario</div>
      </div>
      
      <div class="stat bg-base-200 rounded-lg">
        <div class="stat-title">Ventas</div>
        <div class="stat-value text-accent">24</div>
        <div class="stat-desc">Esta semana</div>
      </div>
    </div>

    <!-- Acciones rápidas -->
    <div class="card bg-base-200 shadow-sm">
      <div class="card-body">
        <h2 class="card-title">Acciones Rápidas</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <button @click="showAlert('Ver Reportes')" class="btn btn-primary">
            📊 Ver Reportes
          </button>
          <button @click="showAlert('Gestionar Usuarios')" class="btn btn-secondary">
            👥 Gestionar Usuarios
          </button>
          <button @click="showAlert('Inventario')" class="btn btn-accent">
            📦 Inventario
          </button>
          <button @click="showAlert('Configuración')" class="btn btn-info">
            ⚙️ Configuración
          </button>
        </div>
        <div class="mt-4 text-sm text-base-content/60">
          💡 <strong>Tip:</strong> En una versión completa, estos botones llevarían a vistas específicas.
        </div>
      </div>
    </div>
  </div>
</template>
