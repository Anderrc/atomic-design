# 🔸 Molecules - Componentes Moleculares

Las **Molecules** son grupos de atoms que trabajan juntos como una unidad. Representan componentes funcionales simples que combinan elementos básicos para crear funcionalidad específica.

## 📋 Índice de Componentes

### 1. [FormField](#formfield) - Campo de Formulario Completo
### 2. [SearchBar](#searchbar) - Barra de Búsqueda
### 3. [Card](#card) - Tarjeta de Información

---

## FormField

**Ubicación:** `molecules/form-field/form-field.tsx`

### Descripción
Campo de formulario completo que combina Label + Input con manejo de errores.

### Composición
```
FormField = Label + Input + Error Message
```

### Props

| Prop | Tipo | Por Defecto | Descripción |
|------|------|-------------|-------------|
| `id` | `string` | - | ID único del campo (requerido) |
| `label` | `string` | - | Texto de la etiqueta (requerido) |
| `type` | `'text' \| 'email' \| 'password' \| 'number' \| 'search'` | `'text'` | Tipo de input |
| `placeholder` | `string` | - | Texto placeholder |
| `value` | `string` | - | Valor controlado |
| `onChange` | `(e: ChangeEvent) => void` | - | Manejador de cambios |
| `required` | `boolean` | `false` | Campo requerido |
| `disabled` | `boolean` | `false` | Deshabilita el campo |
| `error` | `string` | - | Mensaje de error |
| `className` | `string` | `''` | Clases CSS adicionales |

### Ejemplo de Uso

```tsx
import FormField from '@/components/molecules/form-field/form-field';

const [email, setEmail] = useState('');
const [error, setError] = useState('');

<FormField
  id="email"
  label="Correo Electrónico"
  type="email"
  placeholder="tu@email.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
  error={error}
/>
```

### Características

- ✅ Label y input automáticamente conectados
- ✅ Indicador visual de campo requerido
- ✅ Mensaje de error integrado
- ✅ Espaciado consistente
- ✅ Accesible (htmlFor + id)

### Casos de Uso

- Formularios de registro
- Formularios de login
- Formularios de contacto
- Cualquier entrada de datos

---

## SearchBar

**Ubicación:** `molecules/search-bar/search-bar.tsx`

### Descripción
Barra de búsqueda completa con input, icono y botón de búsqueda.

### Composición
```
SearchBar = Input + Icon + Button
```

### Props

| Prop | Tipo | Por Defecto | Descripción |
|------|------|-------------|-------------|
| `placeholder` | `string` | `'Buscar...'` | Texto placeholder |
| `value` | `string` | - | Valor de búsqueda |
| `onChange` | `(e: ChangeEvent) => void` | - | Manejador de cambios |
| `onSearch` | `() => void` | - | Función al buscar |
| `className` | `string` | `''` | Clases CSS adicionales |

### Ejemplo de Uso

```tsx
import SearchBar from '@/components/molecules/search-bar/search-bar';

const [searchQuery, setSearchQuery] = useState('');

const handleSearch = () => {
  console.log('Buscando:', searchQuery);
  // Lógica de búsqueda
};

<SearchBar
  placeholder="Buscar productos..."
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  onSearch={handleSearch}
/>
```

### Características

- ✅ Input con tipo "search"
- ✅ Icono de búsqueda integrado
- ✅ Botón de acción
- ✅ Layout flex responsive
- ✅ Posicionamiento absoluto del icono

### Casos de Uso

- Headers de navegación
- Búsqueda de productos
- Filtros de contenido
- Búsqueda de usuarios

---

## Card

**Ubicación:** `molecules/card/card.tsx`

### Descripción
Tarjeta de información con icono opcional, título y descripción.

### Composición
```
Card = Icon + Text (h3) + Text (body)
```

### Props

| Prop | Tipo | Por Defecto | Descripción |
|------|------|-------------|-------------|
| `title` | `string` | - | Título de la tarjeta (requerido) |
| `description` | `string` | - | Descripción (requerido) |
| `icon` | `'search' \| 'user' \| 'mail' \| 'lock' \| 'home' \| 'menu'` | - | Icono opcional |
| `className` | `string` | `''` | Clases CSS adicionales |

### Ejemplo de Uso

```tsx
import Card from '@/components/molecules/card/card';

<Card
  icon="user"
  title="Gestión de Usuarios"
  description="Sistema completo de autenticación y gestión de perfiles"
/>

<Card
  title="Sin Icono"
  description="Las tarjetas también funcionan sin icono"
/>
```

### Características

- ✅ Shadow y hover effects
- ✅ Icono opcional coloreado
- ✅ Padding consistente
- ✅ Transiciones suaves
- ✅ Responsive

### Casos de Uso

- Secciones de características
- Grids de servicios
- Presentación de beneficios
- Cards de información

---

## 🎯 Principios de las Molecules

### 1. **Composición Simple**
Combina 2-4 atoms para crear funcionalidad específica.

### 2. **Propósito Único**
Cada molecule tiene un propósito funcional claro.

### 3. **Reutilizabilidad**
Diseñadas para ser usadas en múltiples contextos.

### 4. **Responsabilidad Limitada**
No contienen lógica de negocio compleja.

### 5. **Props Claras**
Interface TypeScript bien definida.

---

## 📐 Patrones de Diseño

### Patrón de Composición

```tsx
// ✅ Bueno - Molecule compone atoms existentes
const FormField = () => (
  <div>
    <Label {...labelProps} />
    <Input {...inputProps} />
  </div>
);

// ❌ Malo - Reimplementa funcionalidad de atoms
const FormField = () => (
  <div>
    <label>...</label>
    <input>...</input>
  </div>
);
```

### Patrón de Props

```tsx
// ✅ Bueno - Props específicas al molecule
interface FormFieldProps {
  id: string;
  label: string;
  type?: string;
  error?: string;
}

// ❌ Malo - Expone todos los props internos
interface FormFieldProps {
  labelProps: LabelProps;
  inputProps: InputProps;
}
```

---

## 📝 Guía para Crear una Nueva Molecule

### Paso 1: Identificar la Necesidad
Pregúntate:
- ¿Combina 2-3 atoms?
- ¿Tiene un propósito funcional claro?
- ¿Se usará en múltiples lugares?

### Paso 2: Planificar la Composición
```
Molecule = Atom A + Atom B + Atom C
```

### Paso 3: Crear la Estructura
```
molecules/
└── nueva-molecule/
    └── nueva-molecule.tsx
```

### Paso 4: Implementar

```tsx
import React from 'react';
import AtomA from '@/components/atoms/atom-a/atom-a';
import AtomB from '@/components/atoms/atom-b/atom-b';

interface NuevaMoleculeProps {
  // Props específicas
}

const NuevaMolecule: React.FC<NuevaMoleculeProps> = (props) => {
  return (
    <div>
      <AtomA {...propsA} />
      <AtomB {...propsB} />
    </div>
  );
};

export default NuevaMolecule;
```

### Paso 5: Documentar
Actualiza este README con:
- Descripción del componente
- Props y tipos
- Ejemplos de uso
- Casos de uso comunes

---

## 🔄 Relaciones con Otros Niveles

### Con Atoms (⬇️ Dependencia)
```tsx
// Molecules USAN atoms
import Button from '@/components/atoms/button/button';
import Input from '@/components/atoms/input/input';
```

### Con Organisms (⬆️ Usado por)
```tsx
// Organisms USAN molecules
import FormField from '@/components/molecules/form-field/form-field';
import SearchBar from '@/components/molecules/search-bar/search-bar';
```

---

## ✨ Mejores Prácticas

### ✅ Hacer

- Componer atoms existentes
- Mantener lógica simple
- Props específicas y claras
- Un propósito funcional
- Estilos mediante Tailwind
- Componentes reutilizables

### ❌ Evitar

- Lógica de negocio compleja
- Más de 5 atoms en una molecule
- Dependencias de organisms
- Estado global
- Estilos inline con JavaScript
- Props ambiguas

---

## 🧪 Testing

### Unit Tests
```tsx
import { render, screen } from '@testing-library/react';
import FormField from './form-field';

test('renders label and input', () => {
  render(<FormField id="test" label="Test Label" />);
  expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
});
```

### Integration Tests
```tsx
test('displays error message', () => {
  render(
    <FormField 
      id="test" 
      label="Test" 
      error="Error message"
    />
  );
  expect(screen.getByText('Error message')).toBeInTheDocument();
});
```

---

## 📚 Recursos

- [Atomic Design Methodology](https://atomicdesign.bradfrost.com/chapter-2/)
- [Component Composition](https://reactjs.org/docs/composition-vs-inheritance.html)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Última actualización:** Diciembre 2025
