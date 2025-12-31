# 🔶 Organisms - Componentes Complejos

Los **Organisms** son componentes complejos que combinan molecules y atoms para formar secciones distintas de la interfaz. Representan partes de la UI con funcionalidad completa y pueden contener lógica de negocio.

## 📋 Índice de Componentes

### 1. [LoginForm](#loginform) - Formulario de Autenticación
### 2. [Header](#header) - Cabecera de Navegación
### 3. [Features](#features) - Sección de Características

---

## LoginForm

**Ubicación:** `organisms/login-form/login-form.tsx`

### Descripción
Formulario completo de autenticación con validación de campos, manejo de errores y estado interno.

### Composición
```
LoginForm = FormField × 2 + Button + Text + Estado + Validación
```

### Props

| Prop | Tipo | Por Defecto | Descripción |
|------|------|-------------|-------------|
| `onSubmit` | `(email: string, password: string) => void` | - | Callback al enviar el formulario |
| `className` | `string` | `''` | Clases CSS adicionales |

### Ejemplo de Uso

```tsx
import LoginForm from '@/components/organisms/login-form/login-form';

const handleLogin = (email: string, password: string) => {
  console.log('Login attempt:', { email, password });
  // Lógica de autenticación
  fetch('/api/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
};

<LoginForm onSubmit={handleLogin} />
```

### Características

- ✅ Validación de email y contraseña
- ✅ Mensajes de error específicos
- ✅ Estado interno (React hooks)
- ✅ Prevención de envío inválido
- ✅ Interfaz responsive
- ✅ Estilos con shadow y bordes

### Validaciones Incluidas

```typescript
// Email
- Campo requerido
- Formato de email válido (regex)

// Password
- Campo requerido
- Mínimo 6 caracteres
```

### Estado Interno

```typescript
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [errors, setErrors] = useState({});
```

### Casos de Uso

- Páginas de login
- Modales de autenticación
- Formularios de acceso
- Verificación de usuarios

---

## Header

**Ubicación:** `organisms/header/header.tsx`

### Descripción
Cabecera de navegación completa con logo, menú de navegación, barra de búsqueda y acciones de usuario.

### Composición
```
Header = Icon + Text + Button × 3 + SearchBar + Icon × 2 + Estado
```

### Props

| Prop | Tipo | Por Defecto | Descripción |
|------|------|-------------|-------------|
| `onSearch` | `(query: string) => void` | - | Callback al buscar |
| `className` | `string` | `''` | Clases CSS adicionales |

### Ejemplo de Uso

```tsx
import Header from '@/components/organisms/header/header';

const handleSearch = (query: string) => {
  console.log('Searching for:', query);
  router.push(`/search?q=${query}`);
};

<Header onSearch={handleSearch} />
```

### Secciones del Header

#### 1. **Logo**
- Icon (home) + Text
- Link a página principal

#### 2. **Navegación**
- Botones de navegación (Inicio, Productos, Contacto)
- Oculto en móvil

#### 3. **Búsqueda**
- SearchBar completa
- Responsive (full width en móvil)

#### 4. **Acciones**
- Icono de usuario
- Menú hamburguesa (solo móvil)

### Características

- ✅ Responsive design
- ✅ Menú móvil (hamburguesa)
- ✅ Búsqueda integrada
- ✅ Estado local para búsqueda
- ✅ Flexbox layout
- ✅ Shadow y separación visual

### Responsive Breakpoints

```css
móvil: Stack vertical, menú hamburguesa
md (768px+): Layout horizontal, navegación visible
```

### Casos de Uso

- Todas las páginas principales
- Templates de aplicación
- Headers de dashboard
- Navegación global

---

## Features

**Ubicación:** `organisms/features/features.tsx`

### Descripción
Sección de características o servicios que muestra múltiples Cards en un grid responsive.

### Composición
```
Features = Text (h2) + Grid (Card × 3)
```

### Props

| Prop | Tipo | Por Defecto | Descripción |
|------|------|-------------|-------------|
| `className` | `string` | `''` | Clases CSS adicionales |

### Ejemplo de Uso

```tsx
import Features from '@/components/organisms/features/features';

// Uso básico
<Features />

// Con clase personalizada
<Features className="my-custom-section" />
```

### Contenido Actual

El componente incluye 3 características predefinidas:

1. **Componentes Reutilizables**
   - Icon: home
   - Descripción de modularidad

2. **Búsqueda Avanzada**
   - Icon: search
   - Descripción de búsqueda inteligente

3. **Gestión de Usuarios**
   - Icon: user
   - Descripción de autenticación

### Características

- ✅ Grid responsive (1-3 columnas)
- ✅ Cards con iconos
- ✅ Título centrado
- ✅ Espaciado consistente
- ✅ Fácil de extender

### Personalización

Para agregar más características:

```tsx
const features = [
  {
    icon: 'home',
    title: 'Nueva Característica',
    description: 'Descripción aquí',
  },
  // ... más características
];

<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  {features.map((feature, index) => (
    <Card key={index} {...feature} />
  ))}
</div>
```

### Grid Breakpoints

```css
móvil: 1 columna
md (768px+): 3 columnas
```

### Casos de Uso

- Landing pages
- Páginas "Acerca de"
- Secciones de servicios
- Presentación de productos

---

## 🎯 Principios de los Organisms

### 1. **Composición Compleja**
Combina múltiples molecules y atoms para crear secciones funcionales completas.

### 2. **Lógica de Negocio**
Puede contener:
- Estado local
- Validaciones
- Llamadas a API
- Manejo de eventos

### 3. **Contexto Específico**
Más específicos al dominio de la aplicación que atoms o molecules.

### 4. **Autosuficiencia**
Pueden funcionar independientemente con sus props.

### 5. **Reutilización Selectiva**
Reutilizables pero más específicos que los niveles inferiores.

---

## 📐 Patrones de Diseño

### Estado Local

```tsx
// ✅ Bueno - Estado local bien organizado
const [formData, setFormData] = useState({
  email: '',
  password: '',
});
const [errors, setErrors] = useState({});
```

### Validación

```tsx
// ✅ Bueno - Validación en el organism
const validate = () => {
  const newErrors = {};
  if (!email) newErrors.email = 'Requerido';
  if (!password) newErrors.password = 'Requerido';
  return newErrors;
};
```

### Callbacks

```tsx
// ✅ Bueno - Props de callback para comunicación
interface Props {
  onSubmit?: (data: FormData) => void;
  onCancel?: () => void;
}
```

---

## 📝 Guía para Crear un Nuevo Organism

### Paso 1: Planificar la Estructura
```
¿Qué molecules y atoms necesito?
¿Qué funcionalidad debe tener?
¿Qué estado necesita manejar?
```

### Paso 2: Crear la Estructura

```
organisms/
└── nuevo-organism/
    └── nuevo-organism.tsx
```

### Paso 3: Implementar

```tsx
'use client';

import React, { useState } from 'react';
import Molecule from '@/components/molecules/molecule/molecule';
import Atom from '@/components/atoms/atom/atom';

interface NuevoOrganismProps {
  onAction?: (data: any) => void;
  className?: string;
}

const NuevoOrganism: React.FC<NuevoOrganismProps> = ({
  onAction,
  className = '',
}) => {
  const [state, setState] = useState(initialState);
  
  const handleEvent = () => {
    // Lógica aquí
    onAction?.(state);
  };
  
  return (
    <div className={className}>
      <Molecule {...props} />
      <Atom onClick={handleEvent} />
    </div>
  );
};

export default NuevoOrganism;
```

### Paso 4: Agregar 'use client' si necesario
Si usa hooks o eventos, agrega `'use client';` al inicio.

---

## 🔄 Relaciones con Otros Niveles

### Con Molecules y Atoms (⬇️ Dependencia)
```tsx
import FormField from '@/components/molecules/form-field/form-field';
import Button from '@/components/atoms/button/button';
import Icon from '@/components/atoms/icon/icon';
```

### Con Templates (⬆️ Usado por)
```tsx
// Templates USAN organisms
import LoginForm from '@/components/organisms/login-form/login-form';
import Header from '@/components/organisms/header/header';
```

---

## ✨ Mejores Prácticas

### ✅ Hacer

- Usar 'use client' cuando sea necesario
- Mantener lógica dentro del componente
- Validar datos antes de callbacks
- Props de callback opcionales
- Estado local para UI
- Combinar molecules y atoms
- Nombres descriptivos

### ❌ Evitar

- Lógica de negocio compleja (mover a servicios)
- Dependencias de otros organisms
- Estado global innecesario
- Props excesivamente complejas
- Reimplementar molecules
- Demasiada responsabilidad

---

## 🧪 Testing

### Unit Tests

```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import LoginForm from './login-form';

test('validates email format', () => {
  render(<LoginForm />);
  const emailInput = screen.getByLabelText(/email/i);
  
  fireEvent.change(emailInput, { target: { value: 'invalid' } });
  fireEvent.submit(screen.getByRole('button'));
  
  expect(screen.getByText(/email inválido/i)).toBeInTheDocument();
});
```

### Integration Tests

```tsx
test('submits form with valid data', async () => {
  const onSubmit = jest.fn();
  render(<LoginForm onSubmit={onSubmit} />);
  
  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: 'test@example.com' }
  });
  fireEvent.change(screen.getByLabelText(/contraseña/i), {
    target: { value: 'password123' }
  });
  fireEvent.submit(screen.getByRole('button'));
  
  expect(onSubmit).toHaveBeenCalledWith('test@example.com', 'password123');
});
```

---

## 🎨 Estilos y Temas

### Contenedores

```tsx
// Organisms típicamente tienen contenedores con fondo y shadow
<div className="bg-white rounded-lg shadow-lg p-8">
  {/* Contenido */}
</div>
```

### Espaciado

```tsx
// Secciones con padding y margin consistente
<section className="py-12">
  <div className="container mx-auto px-4">
    {/* Contenido */}
  </div>
</section>
```

---

## 📚 Recursos

- [Organisms in Atomic Design](https://atomicdesign.bradfrost.com/chapter-2/#organisms)
- [React Hooks](https://react.dev/reference/react)
- [Form Validation](https://react-hook-form.com/)
- [Testing Library](https://testing-library.com/react)

---

**Última actualización:** Diciembre 2025
