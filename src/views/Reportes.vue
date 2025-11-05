<script setup>
import { ref } from 'vue'

const reportes = ref([
  { nombre: 'Ventas Mensuales', descripcion: 'Reporte de ventas del último mes', tipo: 'ventas' },
  { nombre: 'Usuarios Activos', descripcion: 'Estadísticas de usuarios activos', tipo: 'usuarios' },
  { nombre: 'Inventario', descripcion: 'Estado actual del inventario', tipo: 'inventario' },
])
</script>

<template>
  <div>
    <div class="breadcrumbs mb-6">
      <ul>
        <li><router-link to="/" class="link link-primary">Inicio</router-link></li>
        <li>Reportes</li>
      </ul>
    </div>

    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">📊 Reportes y Análisis</h1>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="reporte in reportes" :key="reporte.nombre" class="card bg-base-200 shadow-lg">
        <div class="card-body">
          <h2 class="card-title">{{ reporte.nombre }}</h2>
          <p>{{ reporte.descripcion }}</p>
          <div class="card-actions justify-end">
            <button class="btn btn-primary btn-sm">Generar</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Gráfico de ejemplo -->
    <div class="card bg-base-200 shadow-lg mt-6">
      <div class="card-body">
        <h2 class="card-title">📈 Gráfico de Ventas</h2>
        <div class="bg-base-100 h-64 rounded-lg flex items-center justify-center">
          <p class="text-gray-500">Aquí iría un gráfico de Chart.js o similar</p>
        </div>
      </div>
    </div>
  </div>
</template>