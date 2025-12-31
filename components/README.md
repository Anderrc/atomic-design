# 🧩 Componentes - Atomic Design

Bienvenido a la carpeta de componentes organizados según la metodología **Atomic Design** de Brad Frost.

## 📖 ¿Qué es Atomic Design?

Atomic Design es una metodología para crear sistemas de diseño de manera jerárquica y escalable, dividiendo la interfaz en 5 niveles:

```
🔹 Atoms → 🔸 Molecules → 🔶 Organisms → 🔷 Templates → ⭐ Pages
```

## 📁 Estructura de Carpetas

```
components/
│
├── 🔹 atoms/          # Componentes básicos e indivisibles
│   ├── button/        # Botones con variantes
│   ├── input/         # Campos de entrada
│   ├── label/         # Etiquetas para formularios
│   ├── icon/          # Iconos SVG
│   └── text/          # Componentes de tipografía
│
├── 🔸 molecules/      # Grupos simples de atoms
│   ├── form-field/    # Campo de formulario completo
│   ├── search-bar/    # Barra de búsqueda
│   └── card/          # Tarjeta de información
│
├── 🔶 organisms/      # Componentes complejos
│   ├── login-form/    # Formulario de login con validación
│   ├── header/        # Cabecera con navegación
│   └── features/      # Sección de características
│
└── 🔷 templates/      # Layouts de página
    ├── main-template/     # Layout principal
    └── auth-template/     # Layout de autenticación
```

## 🎯 Principios de Diseño

### 1. **Atoms** - Bloques de Construcción Básicos
Los átomos son los componentes más pequeños e indivisibles. No pueden descomponerse más sin perder su función.

**Características:**
- ✅ Componentes simples y enfocados
- ✅ Altamente reutilizables
- ✅ Sin dependencias de otros componentes
- ✅ Props bien definidas

### 2. **Molecules** - Grupos Funcionales
Las moléculas son grupos de átomos que trabajan juntos como una unidad.

**Características:**
- ✅ Combinan 2-3 atoms
- ✅ Tienen una función específica
- ✅ Más complejas que atoms pero simples
- ✅ Fácilmente reutilizables

### 3. **Organisms** - Secciones Complejas
Los organismos son componentes complejos que forman secciones distintas de la interfaz.

**Características:**
- ✅ Combinan molecules y atoms
- ✅ Más específicos al contexto
- ✅ Pueden tener lógica de negocio
- ✅ Forman secciones completas

### 4. **Templates** - Estructuras de Página
Los templates definen la estructura y layout de las páginas.

**Características:**
- ✅ Definen la disposición de organisms
- ✅ Sin contenido específico
- ✅ Enfocados en estructura
- ✅ Reutilizables entre páginas

### 5. **Pages** - Instancias Reales
Las páginas son instancias específicas de templates con contenido real.

**Ubicación:** `app/` (Next.js App Router)

## 🚀 Guía de Uso

### Crear un Nuevo Componente

1. **Identifica el nivel apropiado** según la complejidad
2. **Crea una carpeta** con el nombre del componente
3. **Incluye el archivo principal** con el mismo nombre
4. **Exporta el componente** como default
5. **Documenta las props** con TypeScript interfaces

### Ejemplo de Estructura de Archivo

```tsx
import React from 'react';

interface ComponentNameProps {
    // Define props aquí
    prop1: string;
    prop2?: boolean;
}

const ComponentName: React.FC<ComponentNameProps> = ({
    prop1,
    prop2 = false,
}) => {
    return (
        <div>
            {/* Contenido del componente */}
        </div>
    );
};

export default ComponentName;
```

## 📐 Convenciones de Nomenclatura

- **Archivos:** `kebab-case` → `button.tsx`, `form-field.tsx`
- **Carpetas:** `kebab-case` → `button/`, `form-field/`
- **Componentes:** `PascalCase` → `Button`, `FormField`
- **Props:** `camelCase` → `onClick`, `isDisabled`

## 🎨 Estilos

Este proyecto utiliza **Tailwind CSS** para los estilos:

- ✅ Utility-first CSS
- ✅ Clases inline en JSX
- ✅ Composición de estilos mediante props
- ✅ Variantes dinámicas con objetos

## 🧪 Testing (Recomendado)

Para mantener la calidad:

```bash
# Unit tests
npm test

# Component testing
npm run test:components

# Visual regression
npm run test:visual
```

## 📚 Recursos Adicionales

- [Atomic Design by Brad Frost](https://atomicdesign.bradfrost.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs/)

## 🤝 Contribuir

Al agregar nuevos componentes:

1. Sigue la estructura establecida
2. Documenta las props con TypeScript
3. Incluye ejemplos de uso
4. Mantén los componentes simples y enfocados
5. Reutiliza componentes existentes cuando sea posible

---

**Última actualización:** Diciembre 2025
