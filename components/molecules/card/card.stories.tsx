import type { Meta, StoryObj } from '@storybook/react';
import Card from './card';

const meta = {
  title: 'Molecules/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    icon: {
      control: 'select',
      options: ['search', 'user', 'mail', 'lock', 'home', 'menu'],
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '350px' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Card Title',
    description: 'This is a description of the card with some helpful information.',
  },
};

export const WithIcon: Story = {
  args: {
    icon: 'home',
    title: 'Home Feature',
    description: 'Description of the home feature with an icon.',
  },
};

export const UserCard: Story = {
  args: {
    icon: 'user',
    title: 'User Management',
    description: 'Complete user authentication and profile management system.',
  },
};

export const SearchCard: Story = {
  args: {
    icon: 'search',
    title: 'Advanced Search',
    description: 'Find what you need quickly with our intelligent search system.',
  },
};

export const MailCard: Story = {
  args: {
    icon: 'mail',
    title: 'Email Integration',
    description: 'Connect your email and stay updated with all notifications.',
  },
};

export const LongContent: Story = {
  args: {
    icon: 'lock',
    title: 'Security & Privacy',
    description: 'We take your security seriously. All your data is encrypted and stored securely with industry-standard protocols. Your privacy is our top priority.',
  },
};

export const CardGrid: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-6" style={{ width: '1100px' }}>
      <Card
        icon="home"
        title="Reusable Components"
        description="Build interfaces with modular and maintainable components"
      />
      <Card
        icon="search"
        title="Advanced Search"
        description="Find quickly what you need with our intelligent search"
      />
      <Card
        icon="user"
        title="User Management"
        description="Complete authentication and profile management system"
      />
    </div>
  ),
};
