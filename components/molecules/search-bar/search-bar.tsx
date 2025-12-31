import React from 'react';
import Input from '@/components/atoms/input/input';
import Button from '@/components/atoms/button/button';
import Icon from '@/components/atoms/icon/icon';

interface SearchBarProps {
    placeholder?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSearch?: () => void;
    className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
    placeholder = 'Buscar...',
    value,
    onChange,
    onSearch,
    className = '',
}) => {
    return (
        <div className={`flex gap-2 ${className}`}>
            <div className="flex-1 relative">
                <Input
                    type="search"
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                />
                <Icon 
                    name="search" 
                    size="small" 
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                />
            </div>
            <Button
                text="Buscar"
                color="primary"
                onClick={onSearch}
            />
        </div>
    );
};

export default SearchBar;
