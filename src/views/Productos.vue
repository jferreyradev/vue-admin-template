<script setup>
import { ref, computed } from 'vue'

const productos = ref([
  { id: 1, nombre: 'Laptop HP', precio: 899, stock: 15, categoria: 'Electrónicos' },
  { id: 2, nombre: 'Mouse Logitech', precio: 25, stock: 50, categoria: 'Accesorios' },
  { id: 3, nombre: 'Teclado Mecánico', precio: 120, stock: 30, categoria: 'Accesorios' },
  { id: 4, nombre: 'Monitor 4K', precio: 450, stock: 8, categoria: 'Electrónicos' },
])

const filtroCategoria = ref('')
const busqueda = ref('')

const productosFiltrados = computed(() => {
  return productos.value.filter(producto => {
    const matchCategoria = !filtroCategoria.value || producto.categoria === filtroCategoria.value
    const matchBusqueda = !busqueda.value || producto.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
    return matchCategoria && matchBusqueda
  })
})

const categorias = computed(() => {
  return [...new Set(productos.value.map(p => p.categoria))]
})
</script>

<template>
  <div>
    <!-- Breadcrumbs -->
    <div class="breadcrumbs mb-6">
      <ul>
        <li><router-link to="/" class="link link-primary">Inicio</router-link></li>
        <li>Productos</li>
      </ul>
    </div>

    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">📦 Gestión de Productos</h1>
      <button class="btn btn-primary">
        <span class="text-lg">+</span>
        Nuevo Producto
      </button>
    </div>

    <!-- Filtros -->
    <div class="card bg-base-200 shadow-lg mb-6">
      <div class="card-body">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="input input-bordered flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="h-4 w-4 opacity-70">
                <path fill-rule="evenodd" d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z" clip-rule="evenodd" />
              </svg>
              <input v-model="busqueda" type="text" class="grow" placeholder="Buscar productos..." />
            </label>
          </div>
          <select v-model="filtroCategoria" class="select select-bordered">
            <option value="">Todas las categorías</option>
            <option v-for="categoria in categorias" :key="categoria" :value="categoria">
              {{ categoria }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <!-- Tabla de productos -->
    <div class="card bg-base-200 shadow-lg">
      <div class="card-body">
        <div class="overflow-x-auto">
          <table class="table table-zebra">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="producto in productosFiltrados" :key="producto.id">
                <td>{{ producto.id }}</td>
                <td>{{ producto.nombre }}</td>
                <td>
                  <span class="badge badge-outline">{{ producto.categoria }}</span>
                </td>
                <td>${{ producto.precio }}</td>
                <td>
                  <span 
                    :class="producto.stock > 10 ? 'badge-success' : 'badge-warning'"
                    class="badge"
                  >
                    {{ producto.stock }}
                  </span>
                </td>
                <td>
                  <div class="flex gap-2">
                    <button class="btn btn-sm btn-outline">Editar</button>
                    <button class="btn btn-sm btn-outline btn-error">Eliminar</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>