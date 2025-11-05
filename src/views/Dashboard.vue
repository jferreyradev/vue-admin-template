<script setup>
import { ref } from 'vue'

const stats = ref([
  {
    title: 'Usuarios Totales',
    value: '31K',
    description: '21% más que el mes pasado',
    icon: '👥',
    color: 'text-info'
  },
  {
    title: 'Nuevos Registros',
    value: '4,200',
    description: '↗︎ 400 (22%)',
    icon: '📈',
    color: 'text-success'
  },
  {
    title: 'Nuevas Compras',
    value: '1,200',
    description: '↘︎ 90 (14%)',
    icon: '🛒',
    color: 'text-warning'
  }
])

const quickActions = ref([
  {
    title: 'Análisis de Datos',
    description: 'Visualiza y analiza tus datos en tiempo real con gráficos interactivos.',
    icon: '📊',
    route: '/reportes',
    color: 'btn-primary'
  },
  {
    title: 'Gestión de Usuarios',
    description: 'Administra usuarios, permisos y roles del sistema.',
    icon: '👥',
    route: '/usuarios',
    color: 'btn-secondary'
  },
  {
    title: 'Inventario',
    description: 'Controla y gestiona el inventario de productos.',
    icon: '📦',
    route: '/productos',
    color: 'btn-accent'
  },
  {
    title: 'Configuración',
    description: 'Ajusta las configuraciones del sistema según tus necesidades.',
    icon: '⚙️',
    route: '/configuracion',
    color: 'btn-info'
  }
])
</script>

<template>
  <div>
    <!-- Breadcrumbs -->
    <div class="breadcrumbs mb-6">
      <ul>
        <li><router-link to="/" class="link link-primary">Inicio</router-link></li>
        <li>Dashboard</li>
      </ul>
    </div>
    
    <!-- Hero Section -->
    <div class="hero bg-gradient-to-r from-primary to-secondary text-primary-content rounded-lg mb-8">
      <div class="hero-content text-center py-12">
        <div class="max-w-md">
          <h1 class="text-5xl font-bold mb-4">¡Bienvenido!</h1>
          <p class="text-lg mb-6">
            Panel de control principal de tu aplicación Vue con DaisyUI 5. 
            Navega por las diferentes secciones usando el menú lateral.
          </p>
          <router-link to="/productos" class="btn btn-accent btn-lg">
            Ver Productos
          </router-link>
        </div>
      </div>
    </div>
    
    <!-- Cards de estadísticas -->
    <div class="stats stats-vertical lg:stats-horizontal shadow w-full mb-8">
      <div v-for="stat in stats" :key="stat.title" class="stat">
        <div class="stat-figure" :class="stat.color">
          <span class="text-3xl">{{ stat.icon }}</span>
        </div>
        <div class="stat-title">{{ stat.title }}</div>
        <div class="stat-value">{{ stat.value }}</div>
        <div class="stat-desc">{{ stat.description }}</div>
      </div>
    </div>
    
    <!-- Acciones rápidas -->
    <div class="mb-6">
      <h2 class="text-2xl font-bold mb-4">Acciones Rápidas</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div 
          v-for="action in quickActions" 
          :key="action.title"
          class="card bg-base-200 shadow-xl hover:shadow-2xl transition-shadow"
        >
          <div class="card-body">
            <div class="flex items-center gap-3 mb-3">
              <span class="text-3xl">{{ action.icon }}</span>
              <h3 class="card-title text-lg">{{ action.title }}</h3>
            </div>
            <p class="text-sm mb-4">{{ action.description }}</p>
            <div class="card-actions justify-end">
              <router-link :to="action.route" :class="action.color" class="btn btn-sm">
                Ir →
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Actividad reciente -->
    <div class="card bg-base-200 shadow-xl">
      <div class="card-body">
        <h3 class="card-title mb-4">
          <span class="text-2xl">📝</span>
          Actividad Reciente
        </h3>
        <div class="space-y-3">
          <div class="flex items-center gap-3 p-3 bg-base-100 rounded-lg">
            <span class="text-xl">👤</span>
            <div>
              <p class="font-medium">Nuevo usuario registrado</p>
              <p class="text-sm opacity-70">Hace 5 minutos</p>
            </div>
          </div>
          <div class="flex items-center gap-3 p-3 bg-base-100 rounded-lg">
            <span class="text-xl">🛒</span>
            <div>
              <p class="font-medium">Nueva compra realizada</p>
              <p class="text-sm opacity-70">Hace 15 minutos</p>
            </div>
          </div>
          <div class="flex items-center gap-3 p-3 bg-base-100 rounded-lg">
            <span class="text-xl">📦</span>
            <div>
              <p class="font-medium">Producto actualizado en inventario</p>
              <p class="text-sm opacity-70">Hace 1 hora</p>
            </div>
          </div>
        </div>
        <div class="card-actions justify-end mt-4">
          <button class="btn btn-outline btn-sm">Ver todas</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hero {
  background: linear-gradient(135deg, hsl(var(--p)) 0%, hsl(var(--s)) 100%);
}
</style>