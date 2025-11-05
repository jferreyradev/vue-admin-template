# Vue Admin Template - Vue 3 + DaisyUI 5 + Vue Router

Una plantilla de administración Vue 3 moderna con DaisyUI 5, Vue Router y sistema de autenticación, organizada en componentes modulares con un layout responsivo completo.

## 🚀 Características

- **Vue 3** con Composition API
- **DaisyUI 5** para componentes UI  
- **Vue Router 4** para navegación SPA
- **Tailwind CSS 4** para estilos
- **Vite** como build tool
- **Sistema de autenticación** con roles
- **Layout responsivo** con drawer sidebar
- **Componentes modulares** bien organizados
- **32+ temas** incluidos de DaisyUI

## 📁 Estructura del Proyecto

```
src/
├── components/
│   └── layout/
│       ├── MainLayout.vue      # Layout principal
│       ├── NavBar.vue          # Barra de navegación
│       ├── SideBar.vue         # Menú lateral
│       └── AppFooter.vue       # Pie de página
├── views/
│   ├── Dashboard.vue           # Página principal
│   ├── Productos.vue           # Gestión de productos
│   ├── Usuarios.vue            # Gestión de usuarios
│   ├── Reportes.vue            # Reportes y análisis
│   ├── Configuracion.vue       # Configuración del sistema
│   ├── Profile.vue             # Perfil de usuario
│   ├── Settings.vue            # Configuraciones
│   ├── Themes.vue              # Gestión de temas
│   ├── Help.vue                # Ayuda
│   ├── About.vue               # Acerca de
│   ├── Contact.vue             # Contacto
│   ├── Privacy.vue             # Privacidad
│   ├── Terms.vue               # Términos
│   └── NotFound.vue            # Página 404
├── router/
│   └── index.js                # Configuración de rutas
├── App.vue                     # Componente raíz
├── main.js                     # Punto de entrada
└── style.css                  # Estilos globales
```

## 🎨 Componentes del Layout

### MainLayout.vue
- **Contenedor principal** con drawer responsivo
- **Manejo de estado** del menú lateral
- **Router-view** para el contenido dinámico

### NavBar.vue
- **Barra de navegación superior**
- **Dropdown de notificaciones**
- **Menú de usuario** con avatar
- **Botón hamburguesa** para móviles

### SideBar.vue
- **Menú lateral** con navegación
- **Indicadores de ruta activa**
- **Card de perfil** de usuario
- **Secciones organizadas** con dividers

### AppFooter.vue
- **Pie de página** con enlaces
- **Información de copyright**
- **Links a páginas legales**

## 🛣️ Sistema de Rutas

### Rutas Principales
- `/` - Dashboard (página principal)
- `/productos` - Gestión de productos con filtros
- `/usuarios` - Administración de usuarios
- `/reportes` - Reportes y estadísticas
- `/configuracion` - Configuración del sistema

### Rutas de Usuario
- `/profile` - Perfil personal
- `/settings` - Configuraciones avanzadas

### Rutas Auxiliares
- `/themes` - Gestión de temas
- `/help` - Página de ayuda
- `/about` - Acerca de la aplicación
- `/contact` - Información de contacto
- `/privacy` - Política de privacidad
- `/terms` - Términos y condiciones

### Características del Router
- **Títulos dinámicos** de página
- **Scroll behavior** automático
- **Lazy loading** para rutas pesadas
- **Página 404** personalizada
- **Guards de navegación** para títulos

## 🎯 Funcionalidades Implementadas

### Dashboard
- **Hero section** con gradiente
- **Cards de estadísticas** responsivas
- **Acciones rápidas** con navegación
- **Actividad reciente** mockup

### Productos
- **Tabla responsiva** con datos
- **Filtros por categoría** y búsqueda
- **Badges de estado** para stock
- **Acciones de CRUD** (mockup)

### Usuarios
- **Lista de usuarios** con roles
- **Estados activo/inactivo**
- **Tabla con acciones** de gestión

### Navegación
- **Rutas activas** resaltadas
- **Breadcrumbs** en cada vista
- **Navegación fluida** sin recarga
- **Menú responsivo** en móviles

## 🔧 Instalación y Uso

### Prerrequisitos
- Node.js 18+
- npm o yarn

### Instalación
```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

### Dependencias
```json
{
  "dependencies": {
    "@tailwindcss/vite": "^4.1.16",
    "daisyui": "^5.4.3",
    "tailwindcss": "^4.1.16",
    "vue": "^3.5.22",
    "vue-router": "^4.0.0"
  }
}
```

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px (menú hamburguesa)
- **Tablet**: 768px - 1024px (layout adaptativo)
- **Desktop**: > 1024px (sidebar siempre visible)

### Características Responsivas
- **Drawer automático** en desktop
- **Menú overlay** en móviles
- **Stats cards** que se apilan verticalmente
- **Grid responsivo** en todas las vistas
- **Tables con scroll** horizontal en móviles

---

**Desarrollado con ❤️ usando Vue 3 + DaisyUI 5**

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).
