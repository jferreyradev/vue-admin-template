# 🎨 Guía de Temas - Front Liq Lib

Esta guía te explica cómo cambiar y personalizar temas en tu aplicación Vue + DaisyUI 5.

## 🚀 Formas de Cambiar el Tema

### 1. **Toggle Modo Oscuro (Navbar)**
- **Ubicación**: Navbar superior, toggle sol/luna
- **Función**: Cambia rápidamente entre `light` y `dark`
- **Uso**: Click en el toggle para alternar

### 2. **Selector de Temas (Navbar)**
- **Ubicación**: Navbar superior, icono de tema
- **Función**: Dropdown con temas populares
- **Uso**: Click en el icono → seleccionar tema

### 3. **Página de Temas Completa**
- **Ubicación**: `/themes` o Menú lateral → Temas
- **Función**: Vista completa con todos los temas disponibles
- **Uso**: Click en cualquier card de tema

## 🎯 Temas Disponibles

### **Básicos**
- `light` - Tema claro por defecto
- `dark` - Tema oscuro elegante
- `cupcake` - Colores suaves y pasteles
- `corporate` - Profesional y limpio

### **Coloridos**
- `bumblebee` - Amarillo vibrante
- `emerald` - Verde esmeralda
- `valentine` - Romántico y suave
- `garden` - Verde natural
- `aqua` - Azul océano

### **Oscuros**
- `synthwave` - Retro futurista
- `cyberpunk` - Neón y high-tech
- `halloween` - Naranja y negro
- `forest` - Verde bosque profundo
- `black` - Negro puro
- `luxury` - Dorado y elegante
- `dracula` - Púrpura y oscuro
- `business` - Profesional oscuro
- `night` - Azul nocturno
- `dim` - Atenuado

### **Especiales**
- `retro` - Vintage y nostálgico
- `lofi` - Colores apagados
- `pastel` - Colores pasteles
- `fantasy` - Mágico y colorido
- `wireframe` - Minimalista
- `cmyk` - Colores de impresión
- `autumn` - Colores otoñales
- `acid` - Verde ácido
- `lemonade` - Amarillo limón
- `coffee` - Marrón café
- `winter` - Azul invernal
- `nord` - Colores nórdicos
- `sunset` - Atardecer cálido

## 🔧 Implementación Técnica

### **Como funciona**
```javascript
// El tema se aplica usando data-theme en el HTML
document.documentElement.setAttribute('data-theme', 'dark')

// Se guarda en localStorage para persistencia
localStorage.setItem('selected-theme', 'dark')
```

### **CSS Variables**
Los temas usan variables CSS de DaisyUI:
```css
/* Ejemplo de variables disponibles */
var(--p)  /* primary */
var(--s)  /* secondary */
var(--a)  /* accent */
var(--n)  /* neutral */
var(--b1) /* base-100 */
var(--b2) /* base-200 */
var(--b3) /* base-300 */
```

### **Transiciones Suaves**
```css
/* Aplicado globalmente */
* {
  transition: background-color 0.3s ease, 
              color 0.3s ease, 
              border-color 0.3s ease;
}
```

## 🎨 Personalización Avanzada

### **Crear Tema Personalizado**
```css
/* En tu CSS */
[data-theme="mi-tema"] {
  --p: 259 94% 51%;    /* primary */
  --s: 314 100% 47%;   /* secondary */
  --a: 174 60% 51%;    /* accent */
  --n: 219 14% 28%;    /* neutral */
  --b1: 0 0% 100%;     /* base-100 */
  --b2: 0 0% 95%;      /* base-200 */
  --b3: 180 2% 90%;    /* base-300 */
}
```

### **Agregar Nuevo Tema al Selector**
```javascript
// En ThemeSelector.vue
const popularThemes = ref([
  // ... otros temas
  { name: 'mi-tema', label: 'Mi Tema', icon: '🎨' }
])
```

## 📱 Características

### **✅ Implementado**
- [x] 32+ temas de DaisyUI
- [x] Persistencia en localStorage
- [x] Toggle rápido light/dark
- [x] Selector dropdown en navbar
- [x] Página completa de temas
- [x] Vista previa de colores
- [x] Transiciones suaves
- [x] Responsive design
- [x] Carga automática del tema guardado

### **🔄 Auto-aplicación**
- El tema se aplica automáticamente al cargar la página
- Se mantiene entre sesiones del navegador
- Compatible con todos los componentes DaisyUI
- Funciona en toda la aplicación instantáneamente

## 🚀 Mejoras Futuras

### **Posibles Extensiones**
- [ ] **Auto Dark Mode**: Detectar preferencia del sistema
- [ ] **Tema por hora**: Cambio automático según la hora
- [ ] **Temas por ruta**: Diferentes temas para diferentes secciones
- [ ] **Editor de temas**: Crear temas personalizados en la UI
- [ ] **Sincronización**: Guardar preferencias en el backend

## 🎯 Uso Recomendado

### **Para Usuarios**
1. **Rápido**: Usa el toggle sol/luna para light/dark
2. **Variado**: Usa el dropdown para cambios rápidos
3. **Explorar**: Ve a `/themes` para ver todos los disponibles

### **Para Desarrolladores**
1. **Consistencia**: Usa siempre variables CSS de DaisyUI
2. **Transiciones**: Aplica transiciones suaves en componentes custom
3. **Testing**: Prueba tu UI con diferentes temas

---

**¡Disfruta explorando todos los temas disponibles!** 🎨✨