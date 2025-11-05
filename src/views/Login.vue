<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Estado del formulario
const loginForm = reactive({
  email: 'admin@demo.com',
  password: 'admin123'
})

const isLoading = ref(false)
const loginError = ref('')

// Función de login simple con validación básica
const handleLogin = async () => {
  loginError.value = ''
  
  // Validación básica
  if (!loginForm.email || !loginForm.password) {
    loginError.value = 'Por favor completa todos los campos'
    return
  }
  
  if (!loginForm.email.includes('@')) {
    loginError.value = 'Por favor ingresa un email válido'
    return
  }
  
  isLoading.value = true
  
  // Simular delay de login
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Ir directamente al dashboard
  router.push('/')
  
  isLoading.value = false
}

// Función para ir directamente al dashboard (para demo)
const goToDashboard = () => {
  router.push('/')
}
</script>

<template>
  <div class="min-h-screen bg-base-200 flex items-center justify-center">
    <div class="card w-96 bg-base-100 shadow-xl">
      <div class="card-body">
        <!-- Logo/Título -->
        <div class="text-center mb-6">
          <h1 class="text-3xl font-bold text-primary">Admin Simple</h1>
          <p class="text-base-content/60">Versión Mínima</p>
        </div>

        <!-- Formulario -->
        <form @submit.prevent="handleLogin" class="space-y-4">
          <!-- Email -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">Email</span>
            </label>
            <input 
              v-model="loginForm.email"
              type="email" 
              placeholder="email@ejemplo.com"
              class="input input-bordered w-full" 
              required 
            />
          </div>

          <!-- Password -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">Contraseña</span>
            </label>
            <input 
              v-model="loginForm.password"
              type="password" 
              placeholder="Tu contraseña"
              class="input input-bordered w-full" 
              required 
            />
          </div>

          <!-- Botón de login -->
          <div class="form-control mt-6">
            <button 
              type="submit" 
              class="btn btn-primary w-full"
              :class="{ 'loading': isLoading }"
              :disabled="isLoading"
            >
              <span v-if="!isLoading">Iniciar Sesión</span>
              <span v-else>Iniciando...</span>
            </button>
          </div>
          
          <!-- Mensaje de error -->
          <div v-if="loginError" class="alert alert-error mt-4">
            <span>{{ loginError }}</span>
          </div>
        </form>

        <!-- Botón para ir al dashboard directamente -->
        <div class="divider">O</div>
        <button @click="goToDashboard" class="btn btn-outline w-full">
          🏠 Ir al Dashboard (Demo)
        </button>

        <!-- Info de demo -->
        <div class="divider">Información</div>
        <div class="text-center text-sm text-base-content/60">
          <p><strong>Credenciales demo:</strong></p>
          <p>📧 admin@demo.com</p>
          <p>🔑 admin123</p>
          <p class="mt-2">O usa cualquier email y contraseña válidos</p>
        </div>
      </div>
    </div>
  </div>
</template>
