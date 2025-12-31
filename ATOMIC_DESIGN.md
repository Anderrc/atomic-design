# Atomic Design - Ejemplo Completo

Este proyecto es un ejemplo completo de la metodología **Atomic Design** aplicada a una aplicación Next.js con TypeScript y Tailwind CSS.

## 📁 Estructura del Proyecto

```
components/
├── atoms/              # Componentes básicos e indivisibles
│   ├── button/
│   ├── input/
│   ├── label/
│   ├── icon/
│   └── text/
│
├── molecules/          # Combinación de atoms
│   ├── form-field/
│   ├── search-bar/
│   └── card/
│
├── organisms/          # Componentes complejos
│   ├── login-form/
│   ├── header/
│   └── features/
│
└── templates/          # Layouts de página
    ├── main-template/
    └── auth-template/
```

## 🔹 Atoms (Átomos)

Componentes básicos que no se pueden dividir más:

- **Button**: Botón reutilizable con variantes de color y tamaño
- **Input**: Campo de entrada con estilos y validaciones
- **Label**: Etiqueta para formularios
- **Icon**: Iconos SVG con diferentes tamaños
- **Text**: Componente de texto con variantes tipográficas

## 🔸 Molecules (Moléculas)

Combinación de atoms que forman componentes funcionales:

- **FormField**: Label + Input para formularios
- **SearchBar**: Input + Button para búsquedas
- **Card**: Icon + Text para tarjetas de información

## 🔶 Organisms (Organismos)

Componentes complejos que forman secciones de la interfaz:

- **LoginForm**: Formulario completo con validación
- **Header**: Cabecera con navegación y búsqueda
- **Features**: Sección de características con cards

## 🔷 Templates (Plantillas)

Layouts que definen la estructura de las páginas:

- **MainTemplate**: Layout principal con header y footer
- **AuthTemplate**: Layout para páginas de autenticación

## ⭐ Pages (Páginas)

Páginas completas con datos reales:

- **Home**: Página principal con todas las secciones
- **Login**: Página de autenticación

## 🚀 Uso

Cada nivel de Atomic Design construye sobre el anterior:

1. **Atoms** → Componentes simples y reutilizables
2. **Molecules** → Combina atoms para crear funcionalidad
3. **Organisms** → Agrupa molecules en secciones complejas
4. **Templates** → Define la estructura general de la página
5. **Pages** → Implementa templates con contenido real

## 💡 Ventajas

- ✅ **Reutilizable**: Componentes que se usan en múltiples lugares
- ✅ **Escalable**: Fácil añadir nuevos componentes
- ✅ **Mantenible**: Cambios en un lugar se reflejan en todos
- ✅ **Testeable**: Componentes pequeños fáciles de testear
- ✅ **Consistente**: Diseño coherente en toda la aplicación

## 🛠️ Tecnologías

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS

## 📦 Instalación

```bash
npm install
npm run dev
```

Visita [http://localhost:3000](http://localhost:3000) para ver el ejemplo.
