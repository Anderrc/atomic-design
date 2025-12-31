import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import FormField from './form-field';

const meta = {
  title: 'Molecules/FormField',
  component: FormField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search'],
    },
  },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: 'username',
    label: 'Username',
    placeholder: 'Enter your username',
  },
};

export const Email: Story = {
  args: {
    id: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'your@email.com',
  },
};

export const Password: Story = {
  args: {
    id: 'password',
    label: 'Password',
    type: 'password',
    placeholder: '••••••••',
  },
};

export const Required: Story = {
  args: {
    id: 'required-field',
    label: 'Required Field',
    placeholder: 'This field is required',
    required: true,
  },
};

export const WithError: Story = {
  args: {
    id: 'email-error',
    label: 'Email',
    type: 'email',
    value: 'invalid-email',
    error: 'Please enter a valid email address',
  },
};

export const Disabled: Story = {
  args: {
    id: 'disabled-field',
    label: 'Disabled Field',
    placeholder: 'Cannot edit this',
    disabled: true,
  },
};

export const Interactive: Story = {
  render: () => {
    const [value, setValue] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setValue(e.target.value);
      if (e.target.value.length < 3) {
        setError('Must be at least 3 characters');
      } else {
        setError('');
      }
    };

    return (
      <FormField
        id="interactive"
        label="Interactive Field"
        placeholder="Type at least 3 characters"
        value={value}
        onChange={handleChange}
        error={error}
      />
    );
  },
};
