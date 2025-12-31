import React from 'react';
import Icon from '@/components/atoms/icon/icon';
import Text from '@/components/atoms/text/text';

interface CardProps {
    title: string;
    description: string;
    icon?: 'search' | 'user' | 'mail' | 'lock' | 'home' | 'menu';
    className?: string;
}

const Card: React.FC<CardProps> = ({
    title,
    description,
    icon,
    className = '',
}) => {
    return (
        <div className={`bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 ${className}`}>
            {icon && (
                <div className="mb-4 text-blue-500">
                    <Icon name={icon} size="large" />
                </div>
            )}
            <Text variant="h3" className="mb-2">
                {title}
            </Text>
            <Text variant="body" className="text-gray-600">
                {description}
            </Text>
        </div>
    );
};

export default Card;
