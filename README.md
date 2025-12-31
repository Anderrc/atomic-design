# 🧬 Atomic Design - Sistema de Componentes Modular

<div align="center">

![Atomic Design](https://img.shields.io/badge/Atomic-Design-blueviolet?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)

**Un ejemplo completo y profesional de la metodología Atomic Design aplicada a React/Next.js**

[Demo](#-demo) • [Características](#-características) • [Documentación](#-documentación) • [Empezar](#-inicio-rápido)

</div>

---

## 🌟 ¿Qué es este proyecto?

Este proyecto es una **implementación completa de Atomic Design**, una metodología revolucionaria creada por Brad Frost para construir sistemas de diseño escalables y mantenibles. 

En lugar de construir páginas directamente, construimos **componentes jerárquicos** que se combinan de manera intuitiva:

```
🔹 Atoms (Átomos)
    ↓
🔸 Molecules (Moléculas)
    ↓
🔶 Organisms (Organismos)
    ↓
🔷 Templates (Plantillas)
    ↓
⭐ Pages (Páginas)
```

---

## ✨ Características

### 🎨 Componentes Completos
- **5 Atoms**: Button, Input, Label, Icon, Text
- **3 Molecules**: FormField, SearchBar, Card
- **3 Organisms**: LoginForm, Header, Features
- **2 Templates**: MainTemplate, AuthTemplate
- **2 Pages**: Home, Login

### 🚀 Stack Tecnológico Moderno
- ⚡ **Next.js 15** - App Router
- 🔷 **TypeScript** - Type safety
- 🎨 **Tailwind CSS** - Utility-first CSS
- ⚛️ **React 19** - Latest features
- 📱 **Responsive Design** - Mobile first

### 📚 Documentación Exhaustiva
- README en cada nivel de componentes
- Props documentadas con TypeScript
- Ejemplos de uso reales
- Guías de mejores prácticas

### ✅ Mejores Prácticas
- Componentes reutilizables
- Props con TypeScript interfaces
- Separación de responsabilidades
- Código limpio y mantenible

---

## 📁 Estructura del Proyecto

```
atomic_design/
├── 📄 README.md                    # Este archivo
├── 📄 ATOMIC_DESIGN.md             # Guía detallada de Atomic Design
│
├── 📂 app/                         # Pages (Next.js App Router)
│   ├── page.tsx                    # Página principal
│   └── login/
│       └── page.tsx                # Página de login
│
└── 📂 components/                  # Sistema de componentes
    ├── 📄 README.md                # Documentación general
    │
    ├── 🔹 atoms/                   # Componentes básicos
    │   ├── 📄 README.md
    │   ├── button/
    │   ├── input/
    │   ├── label/
    │   ├── icon/
    │   └── text/
    │
    ├── 🔸 molecules/               # Combinación de atoms
    │   ├── 📄 README.md
    │   ├── form-field/
    │   ├── search-bar/
    │   └── card/
    │
    ├── 🔶 organisms/               # Componentes complejos
    │   ├── 📄 README.md
    │   ├── login-form/
    │   ├── header/
    │   └── features/
    │
    └── 🔷 templates/               # Layouts de página
        ├── 📄 README.md
        ├── main-template/
        └── auth-template/
```

---

## 🚀 Inicio Rápido

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd atomic_design

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### Visualizar

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 📖 Documentación

### 📚 Guías Principales

1. **[Componentes README](./components/README.md)** - Visión general del sistema
2. **[Atomic Design Guide](./ATOMIC_DESIGN.md)** - Guía completa de la metodología

### 🔍 Por Nivel de Componente

| Nivel | Descripción | Documentación |
|-------|-------------|---------------|
| 🔹 **Atoms** | Componentes básicos e indivisibles | [Ver README](./components/atoms/README.md) |
| 🔸 **Molecules** | Grupos simples de atoms | [Ver README](./components/molecules/README.md) |
| 🔶 **Organisms** | Componentes complejos | [Ver README](./components/organisms/README.md) |
| 🔷 **Templates** | Layouts de página | [Ver README](./components/templates/README.md) |

---

## 💡 Ejemplos de Uso

### Crear una Página Nueva

```tsx
// app/nueva-pagina/page.tsx
import MainTemplate from '@/components/templates/main-template/main-template';
import Features from '@/components/organisms/features/features';

export default function NuevaPagina() {
  return (
    <MainTemplate onSearch={(q) => console.log(q)}>
      <h1>Mi Nueva Página</h1>
      <Features />
    </MainTemplate>
  );
}
```

### Usar Componentes Individuales

```tsx
import Button from '@/components/atoms/button/button';
import FormField from '@/components/molecules/form-field/form-field';

<FormField
  id="email"
  label="Email"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

<Button 
  text="Enviar" 
  color="primary" 
  size="large"
  onClick={handleSubmit}
/>
```

---

## 🎯 Principios de Atomic Design

### 1. 🔹 Atoms - Bloques Básicos
Los componentes más pequeños: botones, inputs, iconos, texto.
- **Característica:** Indivisibles e independientes
- **Ejemplo:** `<Button>`, `<Input>`, `<Icon>`

### 2. 🔸 Molecules - Grupos Funcionales
Combinación de 2-3 atoms con una función específica.
- **Característica:** Funcionalidad simple y enfocada
- **Ejemplo:** `<FormField>` (Label + Input)

### 3. 🔶 Organisms - Secciones Complejas
Componentes complejos que forman secciones de la UI.
- **Característica:** Pueden tener lógica de negocio
- **Ejemplo:** `<LoginForm>`, `<Header>`

### 4. 🔷 Templates - Estructura de Página
Layouts que definen la disposición sin contenido específico.
- **Característica:** Reutilizables entre páginas
- **Ejemplo:** `<MainTemplate>`, `<AuthTemplate>`

### 5. ⭐ Pages - Instancias Reales
Páginas completas con contenido y datos reales.
- **Característica:** Implementan templates con contenido
- **Ejemplo:** `app/page.tsx`, `app/login/page.tsx`

---

## 🎨 Sistema de Diseño

### Colores

```tsx
primary: Blue (#3B82F6)
secondary: Gray (#6B7280)
success: Green (#10B981)
danger: Red (#EF4444)
warning: Yellow (#F59E0B)
```

### Tamaños

```tsx
small:  px-3 py-1 text-sm
medium: px-4 py-2 text-base
large:  px-6 py-3 text-lg
```

### Tipografía

```tsx
h1:    text-4xl font-bold
h2:    text-3xl font-semibold
h3:    text-2xl font-medium
body:  text-base
small: text-sm
```

---

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Producción
npm run build        # Construye para producción
npm run start        # Inicia servidor de producción

# Calidad de Código
npm run lint         # Ejecuta ESLint
```

---

## 📦 Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| [Next.js](https://nextjs.org/) | 15.x | Framework React |
| [React](https://react.dev/) | 19.x | Librería UI |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | 3.x | Estilos |
| [ESLint](https://eslint.org/) | 9.x | Linting |

---

## 🌐 Demo

### Página Principal
- Hero section con gradientes
- Sección de características (3 cards)
- Formulario de login integrado
- Explicación de arquitectura

### Página de Login
- Formulario con validación
- Manejo de errores
- Template de autenticación

---

## 🤝 Contribuir

Las contribuciones son bienvenidas. Para cambios importantes:

1. Fork el proyecto
2. Crea tu rama (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📚 Recursos Adicionales

### Atomic Design
- [Atomic Design Book](https://atomicdesign.bradfrost.com/) - Libro oficial de Brad Frost
- [Pattern Lab](https://patternlab.io/) - Herramienta para crear sistemas de diseño

### Next.js
- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Tailwind Components](https://tailwindui.com/)

---

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

## 👨‍💻 Autor

Creado con ❤️ como ejemplo educativo de Atomic Design.

---

## ⭐ Agradecimientos

- [Brad Frost](https://bradfrost.com/) por crear la metodología Atomic Design
- La comunidad de React y Next.js
- Todos los que contribuyen a mejorar este proyecto

---

<div align="center">

**¿Te gustó este proyecto?** ⭐ Dale una estrella en GitHub

**¿Tienes preguntas?** 💬 Abre un issue

**¿Quieres contribuir?** 🚀 Envía un PR

</div>

---

**Última actualización:** Diciembre 2025
