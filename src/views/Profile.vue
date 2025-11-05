<template>
  <div>
    <div class="breadcrumbs mb-6">
      <ul>
        <li><router-link to="/" class="link link-primary">Inicio</router-link></li>
        <li>Perfil</li>
      </ul>
    </div>
    <h1 class="text-3xl font-bold mb-6">👤 Mi Perfil</h1>
    <div class="card bg-base-200 shadow-lg">
      <div class="card-body">
        <div class="flex items-center gap-4 mb-6">
          <div class="avatar">
            <div class="w-24 rounded-full">
              <img src="https://picsum.photos/200/200?random=1" alt="Avatar" />
            </div>
          </div>
          <div>
            <h2 class="text-2xl font-bold">Usuario Demo</h2>
            <p class="text-gray-600">Administrador</p>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="form-control">
            <label class="label"><span class="label-text">Nombre</span></label>
            <input type="text" value="Usuario Demo" class="input input-bordered" />
          </div>
          <div class="form-control">
            <label class="label"><span class="label-text">Email</span></label>
            <input type="email" value="usuario@demo.com" class="input input-bordered" />
          </div>
        </div>
        <div class="card-actions justify-end mt-6">
          <button class="btn btn-primary">Guardar Cambios</button>
        </div>
      </div>
    </div>
  </div>
</template>