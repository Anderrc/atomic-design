import React from 'react';
import MainTemplate from '@/components/templates/main-template/main-template';
import LoginForm from '@/components/organisms/login-form/login-form';

interface AuthTemplateProps {
    onLogin?: (email: string, password: string) => void;
    onSearch?: (query: string) => void;
    className?: string;
}

const AuthTemplate: React.FC<AuthTemplateProps> = ({
    onLogin,
    onSearch,
    className = '',
}) => {
    return (
        <MainTemplate onSearch={onSearch} className={className}>
            <div className="flex justify-center items-center min-h-[calc(100vh-300px)]">
                <LoginForm onSubmit={onLogin} />
            </div>
        </MainTemplate>
    );
};

export default AuthTemplate;
