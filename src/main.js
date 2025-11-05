import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'

// Inicializar tema al cargar la aplicación
const initTheme = () => {
  const savedTheme = localStorage.getItem('selected-theme') || 'light'
  document.documentElement.setAttribute('data-theme', savedTheme)
}

// Llamar la función antes de montar la app
initTheme()

const app = createApp(App)

app.use(router)
app.mount('#app')
