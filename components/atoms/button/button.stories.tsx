import type { Meta, StoryObj } from '@storybook/react';
import Button from './button';

const meta = {
  title: 'Atoms/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'danger', 'warning'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    type: {
      control: 'select',
      options: ['button', 'submit', 'reset'],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    text: 'Primary Button',
    color: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    text: 'Secondary Button',
    color: 'secondary',
  },
};

export const Success: Story = {
  args: {
    text: 'Success Button',
    color: 'success',
  },
};

export const Danger: Story = {
  args: {
    text: 'Danger Button',
    color: 'danger',
  },
};

export const Warning: Story = {
  args: {
    text: 'Warning Button',
    color: 'warning',
  },
};

export const Small: Story = {
  args: {
    text: 'Small Button',
    size: 'small',
  },
};

export const Medium: Story = {
  args: {
    text: 'Medium Button',
    size: 'medium',
  },
};

export const Large: Story = {
  args: {
    text: 'Large Button',
    size: 'large',
  },
};

export const Disabled: Story = {
  args: {
    text: 'Disabled Button',
    disabled: true,
  },
};

export const WithClick: Story = {
  args: {
    text: 'Click Me',
    onClick: () => alert('Button clicked!'),
  },
};
