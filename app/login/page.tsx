'use client';

import AuthTemplate from '@/components/templates/auth-template/auth-template';

export default function LoginPage() {
  const handleLogin = (email: string, password: string) => {
    console.log('Login attempt:', { email, password });
    alert(`Login exitoso!\nEmail: ${email}`);
  };

  const handleSearch = (query: string) => {
    console.log('Searching:', query);
    alert(`Buscando: ${query}`);
  };

  return (
    <AuthTemplate 
      onLogin={handleLogin}
      onSearch={handleSearch}
    />
  );
}
