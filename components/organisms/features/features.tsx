import React from 'react';
import Card from '@/components/molecules/card/card';
import Text from '@/components/atoms/text/text';

interface FeaturesProps {
    className?: string;
}

const Features: React.FC<FeaturesProps> = ({ className = '' }) => {
    const features = [
        {
            icon: 'home' as const,
            title: 'Componentes Reutilizables',
            description: 'Construye interfaces con componentes modulares y fáciles de mantener',
        },
        {
            icon: 'search' as const,
            title: 'Búsqueda Avanzada',
            description: 'Encuentra rápidamente lo que necesitas con nuestra búsqueda inteligente',
        },
        {
            icon: 'user' as const,
            title: 'Gestión de Usuarios',
            description: 'Sistema completo de autenticación y gestión de perfiles',
        },
    ];

    return (
        <section className={`py-12 ${className}`}>
            <div className="container mx-auto px-4">
                <Text variant="h2" className="text-center mb-8">
                    Características Principales
                </Text>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <Card
                            key={index}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
