# Vue Admin Template - Versión Mínima

Una plantilla de administración Vue 3 **minimalista** con DaisyUI 5. Versión simplificada ideal como base para proyectos pequeños o como alternativa ligera.

## 🚀 Características

- **Vue 3** con Composition API
- **DaisyUI 5** para componentes UI básicos
- **Vue Router 4** con rutas esenciales
- **Tailwind CSS 4** para estilos
- **Vite** como build tool
- **Layout simple** sin complejidad
- **Solo 2 vistas**: Dashboard y Login
- **Mínimas dependencias**

## 📁 Estructura Minimalista

```
src/
├── views/
│   ├── Dashboard.vue           # Dashboard simple con stats básicas
│   └── Login.vue               # Login minimalista
├── router/
│   └── index.js                # Router básico (solo 2 rutas)
├── App.vue                     # Layout simple integrado
├── main.js                     # Punto de entrada
└── style.css                  # Estilos globales de Tailwind
```

## 🎯 ¿Por qué esta versión?

- **Simplicidad máxima**: Solo lo esencial
- **Fácil de entender**: Código mínimo y claro
- **Base perfecta**: Para proyectos pequeños o prototipos
- **Sin complejidad**: No hay sistema de auth complejo ni componentes anidados
- **Rápido setup**: Instalar y usar en minutos

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/jferreyradev/vue-admin-template.git
cd vue-admin-template

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

## 🏗️ Uso

1. **Dashboard** (`/`): Vista principal con stats básicas y botones de acción
2. **Login** (`/login`): Formulario simple que redirige al dashboard

El login es puramente demostrativo - acepta cualquier email/contraseña.

## 🎨 Personalización

### Cambiar Tema
Edita el `data-theme` en `index.html`:
```html
<html lang="es" data-theme="light">
```

Temas disponibles: `light`, `dark`, `cupcake`, `business`, etc.

### Agregar Nueva Vista
1. Crear archivo en `src/views/`
2. Agregar ruta en `src/router/index.js`
3. Agregar navegación en `src/App.vue` o `src/views/Dashboard.vue`

## 📖 Scripts Disponibles

```bash
npm run dev      # Desarrollo
npm run build    # Construir para producción
npm run preview  # Vista previa de build
```

## 🔧 Stack Tecnológico

- **Vue 3** - Framework progresivo
- **Vue Router 4** - Enrutador oficial
- **DaisyUI 5** - Componentes Tailwind
- **Tailwind CSS 4** - Framework CSS utility
- **Vite** - Build tool rápido

## 📝 Licencia

MIT License - puedes usar este template libremente en tus proyectos.

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea tu rama de feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

---

**Versión Mínima** - Ideal para proyectos simples que necesitan un admin básico sin complejidad adicional.
