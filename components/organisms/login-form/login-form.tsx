'use client';

import React, { useState } from 'react';
import FormField from '@/components/molecules/form-field/form-field';
import Button from '@/components/atoms/button/button';
import Text from '@/components/atoms/text/text';

interface LoginFormProps {
    onSubmit?: (email: string, password: string) => void;
    className?: string;
}

const LoginForm: React.FC<LoginFormProps> = ({
    onSubmit,
    className = '',
}) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const newErrors: { email?: string; password?: string } = {};
        
        if (!email) {
            newErrors.email = 'El email es requerido';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email inválido';
        }
        
        if (!password) {
            newErrors.password = 'La contraseña es requerida';
        } else if (password.length < 6) {
            newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
        }
        
        setErrors(newErrors);
        
        if (Object.keys(newErrors).length === 0) {
            onSubmit?.(email, password);
        }
    };

    return (
        <div className={`bg-white rounded-lg shadow-lg p-8 max-w-md w-full ${className}`}>
            <Text variant="h2" className="mb-6 text-center">
                Iniciar Sesión
            </Text>
            
            <form onSubmit={handleSubmit}>
                <FormField
                    id="email"
                    label="Email"
                    type="email"
                    placeholder="tu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    error={errors.email}
                />
                
                <FormField
                    id="password"
                    label="Contraseña"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    error={errors.password}
                />
                
                <Button
                    text="Entrar"
                    type="submit"
                    color="primary"
                    className="w-full mt-4"
                />
                
                <div className="mt-4 text-center">
                    <Text variant="small">
                        ¿No tienes cuenta?{' '}
                        <a href="#" className="text-blue-500 hover:underline">
                            Regístrate
                        </a>
                    </Text>
                </div>
            </form>
        </div>
    );
};

export default LoginForm;
