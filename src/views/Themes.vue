<script setup>
import { ref, onMounted } from 'vue'

// Lista de temas disponibles en DaisyUI 5
const availableThemes = ref([
  { name: 'light', label: 'Claro', description: 'Tema claro por defecto' },
  { name: 'dark', label: 'Oscuro', description: 'Tema oscuro elegante' },
  { name: 'cupcake', label: 'Cupcake', description: 'Colores suaves y pasteles' },
  { name: 'bumblebee', label: 'Bumblebee', description: 'Amarillo vibrante' },
  { name: 'emerald', label: 'Emerald', description: 'Verde esmeralda' },
  { name: 'corporate', label: 'Corporate', description: 'Profesional y limpio' },
  { name: 'synthwave', label: 'Synthwave', description: 'Retro futurista' },
  { name: 'retro', label: 'Retro', description: 'Vintage y nostálgico' },
  { name: 'cyberpunk', label: 'Cyberpunk', description: 'Neón y high-tech' },
  { name: 'valentine', label: 'Valentine', description: 'Romántico y suave' },
  { name: 'halloween', label: 'Halloween', description: 'Naranja y negro' },
  { name: 'garden', label: 'Garden', description: 'Verde natural' },
  { name: 'forest', label: 'Forest', description: 'Verde bosque profundo' },
  { name: 'aqua', label: 'Aqua', description: 'Azul océano' },
  { name: 'lofi', label: 'Lofi', description: 'Colores apagados' },
  { name: 'pastel', label: 'Pastel', description: 'Colores pasteles' },
  { name: 'fantasy', label: 'Fantasy', description: 'Mágico y colorido' },
  { name: 'wireframe', label: 'Wireframe', description: 'Minimalista' },
  { name: 'black', label: 'Black', description: 'Negro puro' },
  { name: 'luxury', label: 'Luxury', description: 'Dorado y elegante' },
  { name: 'dracula', label: 'Dracula', description: 'Púrpura y oscuro' },
  { name: 'cmyk', label: 'CMYK', description: 'Colores de impresión' },
  { name: 'autumn', label: 'Autumn', description: 'Colores otoñales' },
  { name: 'business', label: 'Business', description: 'Profesional oscuro' },
  { name: 'acid', label: 'Acid', description: 'Verde ácido' },
  { name: 'lemonade', label: 'Lemonade', description: 'Amarillo limón' },
  { name: 'night', label: 'Night', description: 'Azul nocturno' },
  { name: 'coffee', label: 'Coffee', description: 'Marrón café' },
  { name: 'winter', label: 'Winter', description: 'Azul invernal' },
  { name: 'dim', label: 'Dim', description: 'Atenuado' },
  { name: 'nord', label: 'Nord', description: 'Colores nórdicos' },
  { name: 'sunset', label: 'Sunset', description: 'Atardecer cálido' }
])

const currentTheme = ref('light')

// Función para cambiar el tema
const changeTheme = (themeName) => {
  currentTheme.value = themeName
  document.documentElement.setAttribute('data-theme', themeName)
  localStorage.setItem('selected-theme', themeName)
}

// Cargar tema guardado al montar el componente
onMounted(() => {
  const savedTheme = localStorage.getItem('selected-theme') || 'light'
  currentTheme.value = savedTheme
  document.documentElement.setAttribute('data-theme', savedTheme)
})

// Agrupar temas por categorías
const themeCategories = ref({
  'Básicos': ['light', 'dark', 'cupcake', 'corporate'],
  'Coloridos': ['bumblebee', 'emerald', 'valentine', 'garden', 'aqua'],
  'Oscuros': ['synthwave', 'cyberpunk', 'halloween', 'forest', 'black', 'luxury', 'dracula', 'business', 'night', 'dim'],
  'Especiales': ['retro', 'lofi', 'pastel', 'fantasy', 'wireframe', 'cmyk', 'autumn', 'acid', 'lemonade', 'coffee', 'winter', 'nord', 'sunset']
})

const getThemeInfo = (themeName) => {
  return availableThemes.value.find(theme => theme.name === themeName)
}
</script>

<template>
  <div>
    <!-- Breadcrumbs -->
    <div class="breadcrumbs mb-6">
      <ul>
        <li><router-link to="/" class="link link-primary">Inicio</router-link></li>
        <li>Temas</li>
      </ul>
    </div>

    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">🎨 Gestión de Temas</h1>
      <div class="badge badge-info">{{ availableThemes.length }} temas disponibles</div>
    </div>

    <!-- Tema actual -->
    <div class="alert alert-info mb-6">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-current shrink-0 w-6 h-6">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
      <div>
        <h3 class="font-bold">Tema Actual: {{ getThemeInfo(currentTheme)?.label }}</h3>
        <div class="text-xs">{{ getThemeInfo(currentTheme)?.description }}</div>
      </div>
    </div>

    <!-- Preview del tema actual -->
    <div class="card bg-base-200 shadow-lg mb-8">
      <div class="card-body">
        <h2 class="card-title mb-4">Vista Previa del Tema Actual</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <!-- Colores primarios -->
          <div class="text-center">
            <div class="w-full h-20 bg-primary rounded-lg mb-2"></div>
            <span class="text-sm">Primary</span>
          </div>
          <div class="text-center">
            <div class="w-full h-20 bg-secondary rounded-lg mb-2"></div>
            <span class="text-sm">Secondary</span>
          </div>
          <div class="text-center">
            <div class="w-full h-20 bg-accent rounded-lg mb-2"></div>
            <span class="text-sm">Accent</span>
          </div>
          <div class="text-center">
            <div class="w-full h-20 bg-neutral rounded-lg mb-2"></div>
            <span class="text-sm">Neutral</span>
          </div>
        </div>
        
        <!-- Componentes de ejemplo -->
        <div class="divider">Componentes</div>
        <div class="flex flex-wrap gap-4 items-center">
          <button class="btn btn-primary">Primary</button>
          <button class="btn btn-secondary">Secondary</button>
          <button class="btn btn-accent">Accent</button>
          <div class="badge badge-primary">Badge</div>
          <div class="alert alert-success">
            <span>¡Tema aplicado correctamente!</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Selector de temas por categorías -->
    <div v-for="(themes, category) in themeCategories" :key="category" class="mb-8">
      <h2 class="text-2xl font-bold mb-4">{{ category }}</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <div 
          v-for="themeName in themes" 
          :key="themeName"
          class="card bg-base-200 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
          :class="{ 'ring-2 ring-primary': currentTheme === themeName }"
          @click="changeTheme(themeName)"
        >
          <div class="card-body p-4">
            <div class="flex justify-between items-start mb-3">
              <h3 class="card-title text-lg">{{ getThemeInfo(themeName)?.label }}</h3>
              <div v-if="currentTheme === themeName" class="badge badge-primary badge-sm">Activo</div>
            </div>
            <p class="text-sm opacity-70 mb-3">{{ getThemeInfo(themeName)?.description }}</p>
            
            <!-- Mini preview de colores -->
            <div class="flex gap-1">
              <div 
                class="w-4 h-4 rounded-full" 
                :style="`background: var(--p); view-transition-name: ${themeName}-primary`"
              ></div>
              <div 
                class="w-4 h-4 rounded-full" 
                :style="`background: var(--s); view-transition-name: ${themeName}-secondary`"
              ></div>
              <div 
                class="w-4 h-4 rounded-full" 
                :style="`background: var(--a); view-transition-name: ${themeName}-accent`"
              ></div>
              <div 
                class="w-4 h-4 rounded-full" 
                :style="`background: var(--n); view-transition-name: ${themeName}-neutral`"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Información adicional -->
    <div class="card bg-base-200 shadow-lg">
      <div class="card-body">
        <h2 class="card-title mb-4">
          <span class="text-2xl">ℹ️</span>
          Información sobre Temas
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 class="font-bold mb-2">¿Cómo funciona?</h3>
            <ul class="list-disc list-inside space-y-1 text-sm">
              <li>Los temas se aplican usando el atributo <code class="bg-base-300 px-1 rounded">data-theme</code></li>
              <li>Los cambios se guardan automáticamente en localStorage</li>
              <li>El tema se mantiene entre sesiones</li>
              <li>Todos los componentes DaisyUI respetan el tema seleccionado</li>
            </ul>
          </div>
          <div>
            <h3 class="font-bold mb-2">Personalización</h3>
            <ul class="list-disc list-inside space-y-1 text-sm">
              <li>Puedes crear temas personalizados en el CSS</li>
              <li>Los temas usan variables CSS para máxima flexibilidad</li>
              <li>Compatible con modo oscuro automático del sistema</li>
              <li>Transiciones suaves entre temas</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Transiciones suaves para cambio de tema */
* {
  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}

.card {
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-2px);
}

code {
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 0.875rem;
}
</style>