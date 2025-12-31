# 🔷 Templates - Plantillas de Página

Los **Templates** son estructuras de página que definen el layout y disposición de los organisms. Se enfocan en la estructura sin contenido específico, funcionando como esqueletos reutilizables para diferentes páginas.

## 📋 Índice de Componentes

### 1. [MainTemplate](#maintemplate) - Layout Principal
### 2. [AuthTemplate](#authtemplate) - Layout de Autenticación

---

## MainTemplate

**Ubicación:** `templates/main-template/main-template.tsx`

### Descripción
Template principal de la aplicación que proporciona la estructura común: header, contenido principal y footer.

### Composición
```
MainTemplate = Header + Main (children) + Footer
```

### Props

| Prop | Tipo | Por Defecto | Descripción |
|------|------|-------------|-------------|
| `children` | `ReactNode` | - | Contenido de la página (requerido) |
| `onSearch` | `(query: string) => void` | - | Callback de búsqueda para el header |
| `className` | `string` | `''` | Clases CSS adicionales |

### Estructura

```tsx
<div className="min-h-screen bg-gray-50">
  <Header onSearch={onSearch} />
  
  <main className="container mx-auto px-4 py-8">
    {children}
  </main>
  
  <footer className="bg-gray-800 text-white py-8">
    {/* Footer content */}
  </footer>
</div>
```

### Ejemplo de Uso

```tsx
import MainTemplate from '@/components/templates/main-template/main-template';
import Features from '@/components/organisms/features/features';

export default function HomePage() {
  const handleSearch = (query: string) => {
    // Lógica de búsqueda
    router.push(`/search?q=${query}`);
  };

  return (
    <MainTemplate onSearch={handleSearch}>
      <h1>Bienvenido</h1>
      <Features />
      {/* Más contenido */}
    </MainTemplate>
  );
}
```

### Características

#### 🎨 Diseño
- ✅ Full-height layout (min-h-screen)
- ✅ Fondo gris claro (bg-gray-50)
- ✅ Header sticky (fijo al scroll)
- ✅ Footer dark mode

#### 📐 Estructura
- **Header:** Navegación global con búsqueda
- **Main:** Container con padding responsive
- **Footer:** Links y copyright

#### 📱 Responsive
- Container con max-width
- Padding adaptativo
- Footer responsive (stack en móvil)

### Footer Incluido

El template incluye un footer con:
- Copyright
- Links: Términos, Privacidad, Contacto
- Layout flex responsive
- Estilos dark

### Casos de Uso

- Página principal (home)
- Páginas de contenido
- Páginas de productos
- Blog posts
- Cualquier página estándar

---

## AuthTemplate

**Ubicación:** `templates/auth-template/auth-template.tsx`

### Descripción
Template especializado para páginas de autenticación, centrando el contenido con el layout principal.

### Composición
```
AuthTemplate = MainTemplate + Centered Container
```

### Props

| Prop | Tipo | Por Defecto | Descripción |
|------|------|-------------|-------------|
| `onLogin` | `(email: string, password: string) => void` | - | Callback de login |
| `onSearch` | `(query: string) => void` | - | Callback de búsqueda |
| `className` | `string` | `''` | Clases CSS adicionales |

### Estructura

```tsx
<MainTemplate onSearch={onSearch}>
  <div className="flex justify-center items-center min-h-[calc(100vh-300px)]">
    <LoginForm onSubmit={onLogin} />
  </div>
</MainTemplate>
```

### Ejemplo de Uso

```tsx
import AuthTemplate from '@/components/templates/auth-template/auth-template';

export default function LoginPage() {
  const handleLogin = async (email: string, password: string) => {
    try {
      await signIn(email, password);
      router.push('/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleSearch = (query: string) => {
    router.push(`/search?q=${query}`);
  };

  return (
    <AuthTemplate 
      onLogin={handleLogin}
      onSearch={handleSearch}
    />
  );
}
```

### Características

- ✅ Hereda MainTemplate (header + footer)
- ✅ Contenido centrado vertical y horizontal
- ✅ Altura calculada (excluye header/footer)
- ✅ LoginForm integrado
- ✅ Callbacks separados

### Casos de Uso

- Página de login
- Página de registro
- Recuperación de contraseña
- Verificación de email
- Cualquier formulario de autenticación

---

## 🎯 Principios de los Templates

### 1. **Estructura Sin Contenido**
Define el layout pero no el contenido específico.

```tsx
// ✅ Template - Estructura
<MainTemplate>
  {children}
</MainTemplate>

// ❌ No es Template - Contenido hardcoded
<MainTemplate>
  <h1>Título específico</h1>
  <p>Contenido específico</p>
</MainTemplate>
```

### 2. **Reutilización**
Usado por múltiples páginas con diferentes contenidos.

```tsx
// Página 1
<MainTemplate>
  <HomePage />
</MainTemplate>

// Página 2
<MainTemplate>
  <AboutPage />
</MainTemplate>

// Página 3
<MainTemplate>
  <ProductsPage />
</MainTemplate>
```

### 3. **Composición de Organisms**
Combina organisms para crear layouts completos.

### 4. **Props de Configuración**
Props para personalizar comportamiento, no contenido.

### 5. **Consistencia**
Garantiza UI consistente en toda la aplicación.

---

## 📐 Anatomía de un Template

```tsx
┌─────────────────────────────────────┐
│           HEADER                    │ ← Organism
├─────────────────────────────────────┤
│                                     │
│                                     │
│           CHILDREN                  │ ← Contenido dinámico
│         (Main Content)              │
│                                     │
│                                     │
├─────────────────────────────────────┤
│           FOOTER                    │ ← HTML/Organisms
└─────────────────────────────────────┘
```

---

## 📝 Guía para Crear un Nuevo Template

### Paso 1: Identificar la Necesidad

Pregúntate:
- ¿Varias páginas comparten esta estructura?
- ¿Es diferente de los templates existentes?
- ¿Define layout, no contenido?

### Paso 2: Planificar la Estructura

```
Template
├── Header/Navigation (opcional)
├── Main Content (children)
├── Sidebar (opcional)
└── Footer (opcional)
```

### Paso 3: Crear la Estructura

```
templates/
└── nuevo-template/
    └── nuevo-template.tsx
```

### Paso 4: Implementar

```tsx
import React from 'react';
import Header from '@/components/organisms/header/header';

interface NuevoTemplateProps {
  children: React.ReactNode;
  onAction?: (data: any) => void;
  className?: string;
}

const NuevoTemplate: React.FC<NuevoTemplateProps> = ({
  children,
  onAction,
  className = '',
}) => {
  return (
    <div className={`min-h-screen ${className}`}>
      {/* Header u otro organism */}
      <Header />
      
      {/* Área de contenido principal */}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      
      {/* Footer u otros elementos comunes */}
      <footer>
        {/* Footer content */}
      </footer>
    </div>
  );
};

export default NuevoTemplate;
```

### Paso 5: Documentar

Actualiza este README con:
- Descripción del template
- Props disponibles
- Casos de uso
- Ejemplos

---

## 🔄 Relaciones con Otros Niveles

### Con Organisms (⬇️ Dependencia)
```tsx
// Templates USAN organisms
import Header from '@/components/organisms/header/header';
import Footer from '@/components/organisms/footer/footer';
```

### Con Pages (⬆️ Usado por)
```tsx
// Pages USAN templates
import MainTemplate from '@/components/templates/main-template/main-template';

export default function MyPage() {
  return (
    <MainTemplate>
      {/* Contenido de la página */}
    </MainTemplate>
  );
}
```

---

## 🎨 Patrones Comunes

### Layout Principal

```tsx
// Full page layout
<div className="min-h-screen">
  <Header />
  <main className="flex-1">
    {children}
  </main>
  <Footer />
</div>
```

### Layout con Sidebar

```tsx
// Two column layout
<div className="flex">
  <aside className="w-64">
    <Sidebar />
  </aside>
  <main className="flex-1">
    {children}
  </main>
</div>
```

### Layout Centrado

```tsx
// Centered content
<div className="min-h-screen flex items-center justify-center">
  <div className="max-w-md">
    {children}
  </div>
</div>
```

### Layout Dashboard

```tsx
// Dashboard with navigation
<div className="flex h-screen">
  <Sidebar />
  <div className="flex-1 flex flex-col">
    <TopBar />
    <main className="flex-1 overflow-auto">
      {children}
    </main>
  </div>
</div>
```

---

## ✨ Mejores Prácticas

### ✅ Hacer

- Enfocarse en estructura, no contenido
- Usar `children` para contenido dinámico
- Props de configuración simples
- Reutilizar organisms existentes
- Layout responsive
- Semántica HTML correcta (header, main, footer)
- Container con max-width

### ❌ Evitar

- Contenido hardcoded
- Lógica de negocio compleja
- Demasiadas variantes
- Props de contenido específico
- Estilos inline con JavaScript
- Dependencias de datos externos

---

## 📱 Responsive Design

### Mobile First

```tsx
// Base (móvil)
<main className="px-4 py-8">

// Tablet
<main className="px-4 py-8 md:px-6">

// Desktop
<main className="px-4 py-8 md:px-6 lg:px-8">
```

### Breakpoints

```css
sm: 640px   /* Tablets pequeños */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Pantallas grandes */
```

---

## 🧪 Testing

### Render Test

```tsx
import { render } from '@testing-library/react';
import MainTemplate from './main-template';

test('renders children', () => {
  const { getByText } = render(
    <MainTemplate>
      <div>Test Content</div>
    </MainTemplate>
  );
  
  expect(getByText('Test Content')).toBeInTheDocument();
});
```

### Structure Test

```tsx
test('renders header and footer', () => {
  const { container } = render(
    <MainTemplate>
      <div>Content</div>
    </MainTemplate>
  );
  
  expect(container.querySelector('header')).toBeInTheDocument();
  expect(container.querySelector('footer')).toBeInTheDocument();
});
```

---

## 📚 Recursos

- [Templates in Atomic Design](https://atomicdesign.bradfrost.com/chapter-2/#templates)
- [Next.js Layouts](https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts)
- [Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [Flexbox Layout](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)

---

## 🔮 Templates Futuros Sugeridos

### DashboardTemplate
Layout para aplicaciones tipo dashboard con sidebar.

### BlogTemplate
Layout para posts de blog con sidebar de categorías.

### CheckoutTemplate
Layout simplificado para proceso de compra.

### ErrorTemplate
Layout minimalista para páginas de error.

### LandingTemplate
Layout optimizado para landing pages con hero section.

---

**Última actualización:** Diciembre 2025
