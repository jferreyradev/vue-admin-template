<script setup>
import { ref } from 'vue'

const usuarios = ref([
  { id: 1, nombre: 'Juan Pérez', email: 'juan@email.com', role: 'Admin', estado: 'activo' },
  { id: 2, nombre: 'María García', email: 'maria@email.com', role: 'Usuario', estado: 'activo' },
  { id: 3, nombre: 'Carlos López', email: 'carlos@email.com', role: 'Editor', estado: 'inactivo' },
])
</script>

<template>
  <div>
    <div class="breadcrumbs mb-6">
      <ul>
        <li><router-link to="/" class="link link-primary">Inicio</router-link></li>
        <li>Usuarios</li>
      </ul>
    </div>

    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">👥 Gestión de Usuarios</h1>
      <button class="btn btn-primary">+ Nuevo Usuario</button>
    </div>

    <div class="card bg-base-200 shadow-lg">
      <div class="card-body">
        <div class="overflow-x-auto">
          <table class="table table-zebra">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="usuario in usuarios" :key="usuario.id">
                <td>{{ usuario.id }}</td>
                <td>{{ usuario.nombre }}</td>
                <td>{{ usuario.email }}</td>
                <td><span class="badge badge-primary">{{ usuario.role }}</span></td>
                <td>
                  <span 
                    :class="usuario.estado === 'activo' ? 'badge-success' : 'badge-error'"
                    class="badge"
                  >
                    {{ usuario.estado }}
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