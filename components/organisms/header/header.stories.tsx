import type { Meta, StoryObj } from '@storybook/react';
import Header from './header';

const meta = {
  title: 'Organisms/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithSearchHandler: Story = {
  args: {
    onSearch: (query: string) => {
      console.log('Search query:', query);
      alert(`Searching for: ${query}`);
    },
  },
};

export const Interactive: Story = {
  render: () => (
    <div>
      <Header 
        onSearch={(query) => {
          console.log('Search:', query);
          alert(`Searching for: ${query}`);
        }} 
      />
      <div className="p-8 bg-gray-50">
        <h1 className="text-2xl font-bold mb-4">Page Content</h1>
        <p className="text-gray-600">
          This is how the header looks at the top of a page. Try using the search bar!
        </p>
      </div>
    </div>
  ),
};
