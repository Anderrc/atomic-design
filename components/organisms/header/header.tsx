'use client';

import React, { useState } from 'react';
import Icon from '@/components/atoms/icon/icon';
import Button from '@/components/atoms/button/button';
import SearchBar from '@/components/molecules/search-bar/search-bar';
import Text from '@/components/atoms/text/text';

interface HeaderProps {
    onSearch?: (query: string) => void;
    className?: string;
}

const Header: React.FC<HeaderProps> = ({
    onSearch,
    className = '',
}) => {
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = () => {
        onSearch?.(searchQuery);
    };

    return (
        <header className={`bg-white shadow-md ${className}`}>
            <div className="container mx-auto px-4 py-4">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <Icon name="home" size="large" color="#3B82F6" />
                        <Text variant="h3" className="text-blue-500">
                            Atomic Design
                        </Text>
                    </div>
                    
                    {/* Navigation */}
                    <nav className="hidden md:flex gap-4">
                        <Button text="Inicio" color="secondary" size="small" />
                        <Button text="Productos" color="secondary" size="small" />
                        <Button text="Contacto" color="secondary" size="small" />
                    </nav>
                    
                    {/* Search Bar */}
                    <div className="w-full md:w-auto md:flex-1 md:max-w-md">
                        <SearchBar
                            placeholder="Buscar productos..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onSearch={handleSearch}
                        />
                    </div>
                    
                    {/* User Actions */}
                    <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <Icon name="user" size="medium" color="#6B7280" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors md:hidden">
                            <Icon name="menu" size="medium" color="#6B7280" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
