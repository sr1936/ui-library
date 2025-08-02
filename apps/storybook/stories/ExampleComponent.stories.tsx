import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

type ExampleProps = {
  text: string;
};

const ExampleComponent: React.FC<ExampleProps> = ({ text }) => {
  return (
    <div style={{ padding: '20px', fontSize: '16px', fontFamily: 'Arial, sans-serif' }}>
      {text}
    </div>
  );
};

const meta: Meta<typeof ExampleComponent> = {
  title: 'Example/ExampleComponent',
  component: ExampleComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'The text to display in the component',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    text: 'Hello, Storybook!',
  },
};

export const WithLongText: Story = {
  args: {
    text: 'This is a longer text to demonstrate how the component handles different content lengths.',
  },
};

export const WithEmoji: Story = {
  args: {
    text: '🎉 Hello, World! 🚀',
  },
};
