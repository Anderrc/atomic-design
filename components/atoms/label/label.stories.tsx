import type { Meta, StoryObj } from '@storybook/react';
import Label from './label';

const meta = {
  title: 'Atoms/Label',
  component: Label,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    text: 'Label Text',
  },
};

export const Required: Story = {
  args: {
    text: 'Required Field',
    required: true,
  },
};

export const WithHtmlFor: Story = {
  args: {
    text: 'Email Address',
    htmlFor: 'email-input',
    required: true,
  },
};

export const LongText: Story = {
  args: {
    text: 'This is a very long label text that might wrap to multiple lines',
  },
};
