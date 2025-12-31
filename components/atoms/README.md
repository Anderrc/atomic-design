# 🔹 Atoms - Componentes Atómicos

Los **Atoms** son los componentes más básicos e indivisibles de nuestro sistema de diseño. Son los bloques de construcción fundamentales que se combinan para crear componentes más complejos.

## 📋 Índice de Componentes

### 1. [Button](#button) - Botón Interactivo
### 2. [Input](#input) - Campo de Entrada
### 3. [Label](#label) - Etiqueta de Formulario
### 4. [Icon](#icon) - Iconos SVG
### 5. [Text](#text) - Componente de Texto

---

## Button

**Ubicación:** `atoms/button/button.tsx`

### Descripción
Componente de botón reutilizable con múltiples variantes de color, tamaño y estados.

### Props

| Prop | Tipo | Por Defecto | Descripción |
|------|------|-------------|-------------|
| `text` | `string` | - | Texto del botón (requerido) |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Tipo HTML del botón |
| `color` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning'` | `'primary'` | Color del botón |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Tamaño del botón |
| `onClick` | `() => void` | - | Función al hacer clic |
| `disabled` | `boolean` | `false` | Deshabilita el botón |
| `className` | `string` | `''` | Clases CSS adicionales |

### Ejemplo de Uso

```tsx
import Button from '@/components/atoms/button/button';

// Botón básico
<Button text="Click me" />

// Botón con variantes
<Button text="Guardar" color="success" size="large" />
<Button text="Cancelar" color="danger" onClick={handleCancel} />
<Button text="Enviar" type="submit" color="primary" disabled={isLoading} />
```

### Variantes de Color

- **Primary:** Azul - Para acciones principales
- **Secondary:** Gris - Para acciones secundarias
- **Success:** Verde - Para confirmaciones
- **Danger:** Rojo - Para acciones destructivas
- **Warning:** Amarillo - Para advertencias

---

## Input

**Ubicación:** `atoms/input/input.tsx`

### Descripción
Campo de entrada de texto configurable con soporte para diferentes tipos HTML.

### Props

| Prop | Tipo | Por Defecto | Descripción |
|------|------|-------------|-------------|
| `id` | `string` | - | ID del input |
| `type` | `'text' \| 'email' \| 'password' \| 'number' \| 'search'` | `'text'` | Tipo de input |
| `placeholder` | `string` | - | Texto placeholder |
| `value` | `string` | - | Valor controlado |
| `onChange` | `(e: ChangeEvent) => void` | - | Manejador de cambios |
| `disabled` | `boolean` | `false` | Deshabilita el input |
| `required` | `boolean` | `false` | Campo requerido |
| `className` | `string` | `''` | Clases CSS adicionales |
| `name` | `string` | - | Nombre del campo |

### Ejemplo de Uso

```tsx
import Input from '@/components/atoms/input/input';

const [email, setEmail] = useState('');

<Input
  id="email"
  type="email"
  placeholder="tu@email.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>
```

### Características

- ✅ Estilos focus automáticos
- ✅ Estados disabled
- ✅ Validación HTML5
- ✅ Responsive

---

## Label

**Ubicación:** `atoms/label/label.tsx`

### Descripción
Etiqueta para campos de formulario con indicador de campo requerido opcional.

### Props

| Prop | Tipo | Por Defecto | Descripción |
|------|------|-------------|-------------|
| `htmlFor` | `string` | - | ID del input asociado |
| `text` | `string` | - | Texto de la etiqueta (requerido) |
| `required` | `boolean` | `false` | Muestra asterisco rojo |
| `className` | `string` | `''` | Clases CSS adicionales |

### Ejemplo de Uso

```tsx
import Label from '@/components/atoms/label/label';

<Label htmlFor="username" text="Nombre de usuario" required />
```

---

## Icon

**Ubicación:** `atoms/icon/icon.tsx`

### Descripción
Componente de iconos SVG escalables con múltiples variantes.

### Props

| Prop | Tipo | Por Defecto | Descripción |
|------|------|-------------|-------------|
| `name` | `'search' \| 'user' \| 'mail' \| 'lock' \| 'home' \| 'menu'` | - | Nombre del icono (requerido) |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Tamaño del icono |
| `color` | `string` | `'currentColor'` | Color del icono |
| `className` | `string` | `''` | Clases CSS adicionales |

### Iconos Disponibles

- 🔍 **search** - Búsqueda
- 👤 **user** - Usuario/Perfil
- ✉️ **mail** - Correo electrónico
- 🔒 **lock** - Seguridad/Contraseña
- 🏠 **home** - Inicio
- ☰ **menu** - Menú hamburguesa

### Ejemplo de Uso

```tsx
import Icon from '@/components/atoms/icon/icon';

<Icon name="search" size="large" color="#3B82F6" />
<Icon name="user" className="text-gray-600" />
```

### Tamaños

- **Small:** 16x16px (w-4 h-4)
- **Medium:** 24x24px (w-6 h-6)
- **Large:** 32x32px (w-8 h-8)

---

## Text

**Ubicación:** `atoms/text/text.tsx`

### Descripción
Componente tipográfico con variantes predefinidas para mantener consistencia.

### Props

| Prop | Tipo | Por Defecto | Descripción |
|------|------|-------------|-------------|
| `children` | `ReactNode` | - | Contenido del texto (requerido) |
| `variant` | `'h1' \| 'h2' \| 'h3' \| 'body' \| 'small'` | `'body'` | Variante tipográfica |
| `className` | `string` | `''` | Clases CSS adicionales |

### Ejemplo de Uso

```tsx
import Text from '@/components/atoms/text/text';

<Text variant="h1">Título Principal</Text>
<Text variant="h2">Subtítulo</Text>
<Text variant="body">Texto normal del párrafo</Text>
<Text variant="small">Texto pequeño o nota</Text>
```

### Variantes

| Variante | Elemento | Tamaño | Peso | Color |
|----------|----------|--------|------|-------|
| `h1` | `<h1>` | 4xl (36px) | Bold | Gray-900 |
| `h2` | `<h2>` | 3xl (30px) | Semibold | Gray-800 |
| `h3` | `<h3>` | 2xl (24px) | Medium | Gray-800 |
| `body` | `<p>` | Base (16px) | Normal | Gray-700 |
| `small` | `<p>` | Sm (14px) | Normal | Gray-600 |

---

## 🎯 Principios de los Atoms

### 1. **Simplicidad**
Cada atom debe hacer una sola cosa y hacerla bien.

### 2. **Independencia**
Los atoms no deben depender de otros componentes.

### 3. **Reutilizabilidad**
Diseñados para ser usados en múltiples contextos.

### 4. **Configurabilidad**
Props bien definidas para controlar variantes.

### 5. **Accesibilidad**
Semántica HTML correcta y atributos ARIA cuando sea necesario.

---

## 📝 Guía para Crear un Nuevo Atom

1. **Identifica la necesidad:** ¿Es realmente un componente básico?
2. **Crea la estructura:**
   ```
   atoms/
   └── nuevo-atom/
       └── nuevo-atom.tsx
   ```
3. **Define las props:** Interface TypeScript clara
4. **Implementa variantes:** Usa objetos para mapear estilos
5. **Mantén simplicidad:** Sin lógica de negocio compleja
6. **Documenta:** Actualiza este README

---

## ✨ Mejores Prácticas

- ✅ Usa TypeScript para type safety
- ✅ Props con valores por defecto sensatos
- ✅ Nombres descriptivos y consistentes
- ✅ Tailwind CSS para estilos
- ✅ Componentes puros cuando sea posible
- ✅ Evita lógica de negocio
- ✅ Haz componentes accesibles

---

**Última actualización:** Diciembre 2025
