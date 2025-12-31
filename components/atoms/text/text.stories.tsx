import type { Meta, StoryObj } from '@storybook/react';
import Text from './text';

const meta = {
  title: 'Atoms/Text',
  component: Text,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['h1', 'h2', 'h3', 'body', 'small'],
    },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const H1: Story = {
  args: {
    variant: 'h1',
    children: 'Heading 1 - Large Title',
  },
};

export const H2: Story = {
  args: {
    variant: 'h2',
    children: 'Heading 2 - Section Title',
  },
};

export const H3: Story = {
  args: {
    variant: 'h3',
    children: 'Heading 3 - Subsection Title',
  },
};

export const Body: Story = {
  args: {
    variant: 'body',
    children: 'Body text - This is a regular paragraph with normal font size.',
  },
};

export const Small: Story = {
  args: {
    variant: 'small',
    children: 'Small text - Helper text or captions',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <Text variant="h1">Heading 1</Text>
      <Text variant="h2">Heading 2</Text>
      <Text variant="h3">Heading 3</Text>
      <Text variant="body">Body text paragraph</Text>
      <Text variant="small">Small helper text</Text>
    </div>
  ),
};
