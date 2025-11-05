import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

// Estado global de autenticación
const user = ref(null)
const token = ref(null)
const isAuthenticated = computed(() => !!token.value && !!user.value)

export function useAuth() {
  const router = useRouter()

  // Inicializar datos de autenticación desde localStorage
  const initAuth = () => {
    const storedToken = localStorage.getItem('auth-token')
    const storedUser = localStorage.getItem('user-data')
    const expiresAt = localStorage.getItem('auth-expires')

    if (storedToken && storedUser && expiresAt) {
      // Verificar si el token no ha expirado
      if (Date.now() < parseInt(expiresAt)) {
        token.value = storedToken
        user.value = JSON.parse(storedUser)
      } else {
        // Token expirado, limpiar datos
        logout()
      }
    }
  }

  // Función de login
  const login = (authData) => {
    token.value = authData.token
    user.value = authData.user
    
    // Guardar en localStorage
    localStorage.setItem('auth-token', authData.token)
    localStorage.setItem('user-data', JSON.stringify(authData.user))
    localStorage.setItem('auth-expires', authData.expiresAt.toString())
  }

  // Función de logout
  const logout = () => {
    token.value = null
    user.value = null
    
    // Limpiar localStorage
    localStorage.removeItem('auth-token')
    localStorage.removeItem('user-data')
    localStorage.removeItem('auth-expires')
    localStorage.removeItem('remember-login')
    localStorage.removeItem('remembered-email')
    
    // Redireccionar al login
    router.push('/login')
  }

  // Verificar si el usuario tiene un rol específico
  const hasRole = (role) => {
    return user.value?.role === role
  }

  // Verificar si el usuario tiene uno de varios roles
  const hasAnyRole = (roles) => {
    return roles.includes(user.value?.role)
  }

  // Verificar si el token está próximo a expirar (30 minutos antes)
  const isTokenExpiringSoon = () => {
    const expiresAt = localStorage.getItem('auth-expires')
    if (!expiresAt) return false
    
    const thirtyMinutes = 30 * 60 * 1000
    return (parseInt(expiresAt) - Date.now()) < thirtyMinutes
  }

  // Renovar token (simulado)
  const refreshToken = async () => {
    if (!token.value) return false

    try {
      // Simular renovación de token
      const newExpiresAt = Date.now() + (24 * 60 * 60 * 1000) // 24 horas más
      localStorage.setItem('auth-expires', newExpiresAt.toString())
      return true
    } catch (error) {
      console.error('Error renovando token:', error)
      logout()
      return false
    }
  }

  // Actualizar datos del usuario
  const updateUser = (userData) => {
    user.value = { ...user.value, ...userData }
    localStorage.setItem('user-data', JSON.stringify(user.value))
  }

  // Obtener headers de autorización para requests
  const getAuthHeaders = () => {
    return token.value ? { Authorization: `Bearer ${token.value}` } : {}
  }

  // Verificar permisos para rutas
  const canAccessRoute = (routeMeta) => {
    if (!routeMeta.requiresAuth) return true
    if (!isAuthenticated.value) return false
    
    if (routeMeta.roles && routeMeta.roles.length > 0) {
      return hasAnyRole(routeMeta.roles)
    }
    
    return true
  }

  return {
    // Estado
    user: computed(() => user.value),
    token: computed(() => token.value),
    isAuthenticated,
    
    // Métodos
    initAuth,
    login,
    logout,
    hasRole,
    hasAnyRole,
    isTokenExpiringSoon,
    refreshToken,
    updateUser,
    getAuthHeaders,
    canAccessRoute
  }
}