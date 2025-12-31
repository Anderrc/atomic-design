import React from 'react';
import Label from '@/components/atoms/label/label';
import Input from '@/components/atoms/input/input';

interface FormFieldProps {
    id: string;
    label: string;
    type?: 'text' | 'email' | 'password' | 'number' | 'search';
    placeholder?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    disabled?: boolean;
    error?: string;
    className?: string;
}

const FormField: React.FC<FormFieldProps> = ({
    id,
    label,
    type = 'text',
    placeholder,
    value,
    onChange,
    required = false,
    disabled = false,
    error,
    className = '',
}) => {
    return (
        <div className={`mb-4 ${className}`}>
            <Label htmlFor={id} text={label} required={required} />
            <Input
                id={id}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                disabled={disabled}
                required={required}
                name={id}
            />
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
};

export default FormField;
