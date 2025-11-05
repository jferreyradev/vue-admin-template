<template>
  <div>
    <div class="breadcrumbs mb-6">
      <ul>
        <li><router-link to="/" class="link link-primary">Inicio</router-link></li>
        <li>Configuración</li>
      </ul>
    </div>

    <h1 class="text-3xl font-bold mb-6">⚙️ Configuración del Sistema</h1>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="card bg-base-200 shadow-lg">
        <div class="card-body">
          <h2 class="card-title">Configuración General</h2>
          <div class="form-control">
            <label class="label">
              <span class="label-text">Nombre de la aplicación</span>
            </label>
            <input type="text" value="Front Liq Lib" class="input input-bordered" />
          </div>
          <div class="form-control">
            <label class="cursor-pointer label">
              <span class="label-text">Modo oscuro</span>
              <input type="checkbox" class="toggle toggle-primary" />
            </label>
          </div>
        </div>
      </div>

      <div class="card bg-base-200 shadow-lg">
        <div class="card-body">
          <h2 class="card-title">Notificaciones</h2>
          <div class="form-control">
            <label class="cursor-pointer label">
              <span class="label-text">Notificaciones por email</span>
              <input type="checkbox" class="toggle toggle-secondary" checked />
            </label>
          </div>
          <div class="form-control">
            <label class="cursor-pointer label">
              <span class="label-text">Notificaciones push</span>
              <input type="checkbox" class="toggle toggle-accent" />
            </label>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>