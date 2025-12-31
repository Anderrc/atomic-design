import type { Meta, StoryObj } from '@storybook/react';
import Icon from './icon';

const meta = {
  title: 'Atoms/Icon',
  component: Icon,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'select',
      options: ['search', 'user', 'mail', 'lock', 'home', 'menu'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    color: {
      control: 'color',
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Search: Story = {
  args: {
    name: 'search',
  },
};

export const User: Story = {
  args: {
    name: 'user',
  },
};

export const Mail: Story = {
  args: {
    name: 'mail',
  },
};

export const Lock: Story = {
  args: {
    name: 'lock',
  },
};

export const Home: Story = {
  args: {
    name: 'home',
  },
};

export const Menu: Story = {
  args: {
    name: 'menu',
  },
};

export const Small: Story = {
  args: {
    name: 'home',
    size: 'small',
  },
};

export const Medium: Story = {
  args: {
    name: 'home',
    size: 'medium',
  },
};

export const Large: Story = {
  args: {
    name: 'home',
    size: 'large',
  },
};

export const Colored: Story = {
  args: {
    name: 'home',
    color: '#3B82F6',
    size: 'large',
  },
};

export const AllIcons: Story = {
  render: () => (
    <div className="flex gap-4">
      <Icon name="search" />
      <Icon name="user" />
      <Icon name="mail" />
      <Icon name="lock" />
      <Icon name="home" />
      <Icon name="menu" />
    </div>
  ),
};
