import React from 'react';
import Header from '@/components/organisms/header/header';

interface MainTemplateProps {
    children: React.ReactNode;
    onSearch?: (query: string) => void;
    className?: string;
}

const MainTemplate: React.FC<MainTemplateProps> = ({
    children,
    onSearch,
    className = '',
}) => {
    return (
        <div className={`min-h-screen bg-gray-50 ${className}`}>
            <Header onSearch={onSearch} />
            
            <main className="container mx-auto px-4 py-8">
                {children}
            </main>
            
            <footer className="bg-gray-800 text-white py-8 mt-12">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-sm text-gray-400">
                            © 2025 Atomic Design Example. Todos los derechos reservados.
                        </p>
                        <div className="flex gap-4 mt-4 md:mt-0">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                Términos
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                Privacidad
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                Contacto
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default MainTemplate;
