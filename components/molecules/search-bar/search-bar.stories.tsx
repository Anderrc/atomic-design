import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import SearchBar from './search-bar';

const meta = {
  title: 'Molecules/SearchBar',
  component: SearchBar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: '500px' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Search...',
  },
};

export const CustomPlaceholder: Story = {
  args: {
    placeholder: 'Search for products...',
  },
};

export const WithValue: Story = {
  args: {
    placeholder: 'Search...',
    value: 'Example search query',
  },
};

export const WithAction: Story = {
  args: {
    placeholder: 'Search...',
    onSearch: () => alert('Search clicked!'),
  },
};

export const Interactive: Story = {
  render: () => {
    const [query, setQuery] = useState('');

    const handleSearch = () => {
      alert(`Searching for: ${query}`);
    };

    return (
      <SearchBar
        placeholder="Type and click search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onSearch={handleSearch}
      />
    );
  },
};
