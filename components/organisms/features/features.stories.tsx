import type { Meta, StoryObj } from '@storybook/react';
import Features from './features';

const meta = {
  title: 'Organisms/Features',
  component: Features,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Features>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const CustomClassName: Story = {
  args: {
    className: 'bg-gray-50',
  },
};

export const InContainer: Story = {
  render: () => (
    <div className="bg-gray-50 p-8">
      <Features />
    </div>
  ),
};
