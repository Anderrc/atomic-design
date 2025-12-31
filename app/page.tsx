'use client';

import MainTemplate from '@/components/templates/main-template/main-template';
import Features from '@/components/organisms/features/features';
import LoginForm from '@/components/organisms/login-form/login-form';
import Text from '@/components/atoms/text/text';
import Button from '@/components/atoms/button/button';

export default function Home() {
  const handleSearch = (query: string) => {
    console.log('Buscando:', query);
    alert(`Buscando: ${query}`);
  };

  const handleLogin = (email: string, password: string) => {
    console.log('Login:', { email, password });
    alert(`Login exitoso para: ${email}`);
  };

  return (
    <MainTemplate onSearch={handleSearch}>
      {/* Hero Section */}
      <section className="text-center py-16 bg-linear-to-r from-blue-500 to-purple-600 -mx-4 mb-12 rounded-lg">
        <div className="px-4">
          <Text variant="h1" className="text-white mb-4">
            Bienvenido a Atomic Design
          </Text>
          <Text variant="body" className="text-white text-lg mb-8 max-w-2xl mx-auto">
            Un ejemplo completo de la metodología Atomic Design con componentes
            reutilizables organizados en Atoms, Molecules, Organisms, Templates y Pages.
          </Text>
          <div className="flex gap-4 justify-center">
            <Button text="Comenzar" color="success" size="large" />
            <Button text="Más información" color="secondary" size="large" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <Features />

      {/* Login Section */}
      <section className="py-12 bg-gray-100 -mx-4 px-4 rounded-lg">
        <div className="max-w-4xl mx-auto">
          <Text variant="h2" className="text-center mb-8">
            Ejemplo de Formulario de Login
          </Text>
          <div className="flex justify-center">
            <LoginForm onSubmit={handleLogin} />
          </div>
        </div>
      </section>

      {/* Architecture Info */}
      <section className="py-12">
        <Text variant="h2" className="text-center mb-8">
          Estructura de Atomic Design
        </Text>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-lg">
            <Text variant="h3" className="mb-3 text-blue-600">
              🔹 Atoms
            </Text>
            <Text variant="body">
              Componentes básicos: Button, Input, Label, Icon, Text
            </Text>
          </div>
          
          <div className="bg-green-50 p-6 rounded-lg">
            <Text variant="h3" className="mb-3 text-green-600">
              🔸 Molecules
            </Text>
            <Text variant="body">
              Combinación de atoms: FormField, SearchBar, Card
            </Text>
          </div>
          
          <div className="bg-purple-50 p-6 rounded-lg">
            <Text variant="h3" className="mb-3 text-purple-600">
              🔶 Organisms
            </Text>
            <Text variant="body">
              Secciones complejas: LoginForm, Header, Features
            </Text>
          </div>
          
          <div className="bg-orange-50 p-6 rounded-lg">
            <Text variant="h3" className="mb-3 text-orange-600">
              🔷 Templates
            </Text>
            <Text variant="body">
              Layouts de página: MainTemplate, AuthTemplate
            </Text>
          </div>
          
          <div className="bg-pink-50 p-6 rounded-lg">
            <Text variant="h3" className="mb-3 text-pink-600">
              ⭐ Pages
            </Text>
            <Text variant="body">
              Páginas completas con datos reales y lógica de negocio
            </Text>
          </div>
          
          <div className="bg-indigo-50 p-6 rounded-lg">
            <Text variant="h3" className="mb-3 text-indigo-600">
              ✨ Ventajas
            </Text>
            <Text variant="body">
              Reutilizable, escalable, mantenible y fácil de testear
            </Text>
          </div>
        </div>
      </section>
    </MainTemplate>
  );
}

