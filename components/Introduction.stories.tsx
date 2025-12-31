import type { Meta, StoryObj } from '@storybook/react';

const Introduction = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-gray-900">
        🧬 Atomic Design System
      </h1>
      
      <p className="text-lg text-gray-700 mb-8">
        Este proyecto implementa la metodología <strong>Atomic Design</strong> de Brad Frost,
        organizando los componentes en una jerarquía clara y escalable.
      </p>

      <div className="space-y-6">
        <div className="border-l-4 border-blue-500 pl-4 py-2">
          <h2 className="text-2xl font-bold text-blue-600 mb-2">🔹 Atoms</h2>
          <p className="text-gray-700">
            Componentes básicos e indivisibles: Button, Input, Label, Icon, Text.
            Son los bloques de construcción más pequeños de la UI.
          </p>
        </div>

        <div className="border-l-4 border-green-500 pl-4 py-2">
          <h2 className="text-2xl font-bold text-green-600 mb-2">🔸 Molecules</h2>
          <p className="text-gray-700">
            Grupos simples de atoms que trabajan juntos: FormField, SearchBar, Card.
            Tienen una función específica y son reutilizables.
          </p>
        </div>

        <div className="border-l-4 border-purple-500 pl-4 py-2">
          <h2 className="text-2xl font-bold text-purple-600 mb-2">🔶 Organisms</h2>
          <p className="text-gray-700">
            Componentes complejos que forman secciones: LoginForm, Header, Features.
            Pueden contener lógica de negocio y estado.
          </p>
        </div>

        <div className="border-l-4 border-orange-500 pl-4 py-2">
          <h2 className="text-2xl font-bold text-orange-600 mb-2">🔷 Templates</h2>
          <p className="text-gray-700">
            Layouts de página que definen estructura: MainTemplate, AuthTemplate.
            Se enfocan en la disposición, no en el contenido específico.
          </p>
        </div>

        <div className="border-l-4 border-pink-500 pl-4 py-2">
          <h2 className="text-2xl font-bold text-pink-600 mb-2">⭐ Pages</h2>
          <p className="text-gray-700">
            Instancias específicas de templates con contenido real.
            Ubicadas en el directorio <code className="bg-gray-100 px-2 py-1 rounded">app/</code>.
          </p>
        </div>
      </div>

      <div className="mt-8 p-6 bg-blue-50 rounded-lg">
        <h3 className="text-xl font-bold text-blue-900 mb-3">✨ Ventajas</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Componentes altamente reutilizables</li>
          <li>Código más mantenible y escalable</li>
          <li>Diseño consistente en toda la aplicación</li>
          <li>Fácil de testear y documentar</li>
          <li>Colaboración mejorada entre equipos</li>
        </ul>
      </div>

      <div className="mt-8 p-6 bg-gray-100 rounded-lg">
        <h3 className="text-xl font-bold text-gray-900 mb-3">📚 Explorar Componentes</h3>
        <p className="text-gray-700 mb-3">
          Navega por la barra lateral para ver todos los componentes organizados por nivel.
          Cada componente incluye múltiples variantes y ejemplos interactivos.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">Atoms</span>
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Molecules</span>
          <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Organisms</span>
        </div>
      </div>
    </div>
  );
};

const meta = {
  title: 'Introduction',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;

export const Welcome: StoryObj = {
  render: () => <Introduction />,
};
