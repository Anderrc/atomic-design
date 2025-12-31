import type { Meta, StoryObj } from '@storybook/react';
import LoginForm from './login-form';

const meta = {
  title: 'Organisms/LoginForm',
  component: LoginForm,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof LoginForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithSubmitHandler: Story = {
  args: {
    onSubmit: (email: string, password: string) => {
      console.log('Login submitted:', { email, password });
      alert(`Login attempt with:\nEmail: ${email}\nPassword: ${password}`);
    },
  },
};

export const CustomClassName: Story = {
  args: {
    className: 'shadow-2xl border-2 border-blue-500',
    onSubmit: (email, password) => {
      alert(`Email: ${email}, Password: ${password}`);
    },
  },
};
