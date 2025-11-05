<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Estado del formulario
const loginForm = reactive({
  email: '',
  password: '',
  remember: false
})

// Estados de la UI
const isLoading = ref(false)
const showPassword = ref(false)
const loginError = ref('')

// Credenciales de demo
const demoCredentials = [
  { email: 'admin@demo.com', password: 'admin123', role: 'admin', name: 'Administrador' },
  { email: 'user@demo.com', password: 'user123', role: 'user', name: 'Usuario Demo' },
  { email: 'editor@demo.com', password: 'editor123', role: 'editor', name: 'Editor' }
]

// Función de login
const handleLogin = async () => {
  loginError.value = ''
  
  // Validación básica
  if (!loginForm.email || !loginForm.password) {
    loginError.value = 'Por favor completa todos los campos'
    return
  }

  isLoading.value = true

  try {
    // Simular delay de API
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Verificar credenciales
    const user = demoCredentials.find(
      cred => cred.email === loginForm.email && cred.password === loginForm.password
    )

    if (user) {
      // Simular token y guardar datos de usuario
      const authData = {
        token: 'demo-jwt-token-' + Date.now(),
        user: {
          id: Date.now(),
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: 'https://picsum.photos/200/200?random=' + user.role
        },
        expiresAt: Date.now() + (24 * 60 * 60 * 1000) // 24 horas
      }

      // Guardar en localStorage
      localStorage.setItem('auth-token', authData.token)
      localStorage.setItem('user-data', JSON.stringify(authData.user))
      localStorage.setItem('auth-expires', authData.expiresAt.toString())

      // Recordar sesión si está marcado
      if (loginForm.remember) {
        localStorage.setItem('remember-login', 'true')
      }

      // Redireccionar al dashboard
      router.push('/')
      
    } else {
      loginError.value = 'Credenciales incorrectas'
    }

  } catch (error) {
    loginError.value = 'Error de conexión. Intenta nuevamente.'
  } finally {
    isLoading.value = false
  }
}

// Función para llenar credenciales de demo
const fillDemoCredentials = (credentials) => {
  loginForm.email = credentials.email
  loginForm.password = credentials.password
}

// Auto-llenar si hay datos recordados
const checkRememberedLogin = () => {
  const remembered = localStorage.getItem('remember-login')
  if (remembered === 'true') {
    loginForm.email = localStorage.getItem('remembered-email') || ''
    loginForm.remember = true
  }
}

// Verificar si ya está logueado
const checkExistingAuth = () => {
  const token = localStorage.getItem('auth-token')
  const expires = localStorage.getItem('auth-expires')
  
  if (token && expires && Date.now() < parseInt(expires)) {
    router.push('/')
  }
}

// Ejecutar verificaciones al montar
checkExistingAuth()
checkRememberedLogin()
</script>

<template>
  <div class="min-h-screen bg-base-200 flex items-center justify-center p-4">
    <div class="max-w-md w-full">
      
      <!-- Logo y título -->
      <div class="text-center mb-8">
        <div class="text-6xl mb-4">🚀</div>
        <h1 class="text-3xl font-bold text-base-content">Front Liq Lib</h1>
        <p class="text-base-content/70 mt-2">Accede a tu panel de administración</p>
      </div>

      <!-- Formulario de login -->
      <div class="card bg-base-100 shadow-xl">
        <div class="card-body">
          <h2 class="card-title justify-center mb-6">Iniciar Sesión</h2>

          <!-- Alerta de error -->
          <div v-if="loginError" class="alert alert-error mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{{ loginError }}</span>
          </div>

          <form @submit.prevent="handleLogin" class="space-y-4">
            <!-- Email -->
            <div class="form-control">
              <label class="label">
                <span class="label-text">Email</span>
              </label>
              <label class="input input-bordered flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="w-4 h-4 opacity-70">
                  <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
                  <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
                </svg>
                <input 
                  v-model="loginForm.email"
                  type="email" 
                  class="grow" 
                  placeholder="usuario@ejemplo.com"
                  required
                  :disabled="isLoading"
                />
              </label>
            </div>

            <!-- Password -->
            <div class="form-control">
              <label class="label">
                <span class="label-text">Contraseña</span>
              </label>
              <label class="input input-bordered flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="w-4 h-4 opacity-70">
                  <path fill-rule="evenodd" d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z" clip-rule="evenodd" />
                </svg>
                <input 
                  v-model="loginForm.password"
                  :type="showPassword ? 'text' : 'password'" 
                  class="grow" 
                  placeholder="••••••••"
                  required
                  :disabled="isLoading"
                />
                <button 
                  type="button"
                  @click="showPassword = !showPassword"
                  class="btn btn-ghost btn-sm btn-circle"
                  :disabled="isLoading"
                >
                  <span v-if="showPassword">👁️</span>
                  <span v-else>🙈</span>
                </button>
              </label>
            </div>

            <!-- Recordar sesión -->
            <div class="form-control">
              <label class="cursor-pointer label">
                <span class="label-text">Recordar sesión</span>
                <input 
                  v-model="loginForm.remember"
                  type="checkbox" 
                  class="checkbox checkbox-primary"
                  :disabled="isLoading"
                />
              </label>
            </div>

            <!-- Botón de login -->
            <button 
              type="submit" 
              class="btn btn-primary w-full"
              :class="{ 'loading': isLoading }"
              :disabled="isLoading"
            >
              <span v-if="!isLoading">Iniciar Sesión</span>
              <span v-else>Iniciando sesión...</span>
            </button>
          </form>

          <!-- Divider -->
          <div class="divider">Cuentas de prueba</div>

          <!-- Credenciales de demo -->
          <div class="space-y-2">
            <div 
              v-for="demo in demoCredentials" 
              :key="demo.email"
              class="card bg-base-200 cursor-pointer hover:bg-base-300 transition-colors"
              @click="fillDemoCredentials(demo)"
            >
              <div class="card-body p-3">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="font-medium text-sm">{{ demo.name }}</p>
                    <p class="text-xs opacity-70">{{ demo.email }}</p>
                  </div>
                  <div class="badge badge-outline badge-sm">{{ demo.role }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Enlaces adicionales -->
          <div class="text-center mt-6">
            <a href="#" class="link link-primary text-sm">¿Olvidaste tu contraseña?</a>
          </div>
        </div>
      </div>

      <!-- Información adicional -->
      <div class="text-center mt-6 text-sm opacity-70">
        <p>🚀 Vue 3 + DaisyUI 5 + Vue Router</p>
        <p>Demo de autenticación funcional</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Animaciones suaves */
.card {
  transition: all 0.3s ease;
}

.alert {
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Loading state */
.loading::after {
  content: "";
  width: 20px;
  height: 20px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>