import { default as React } from 'react';
import { Meta, StoryObj } from '@storybook/react';

type ExampleProps = {
    text: string;
};
declare const ExampleComponent: React.FC<ExampleProps>;
declare const meta: Meta<typeof ExampleComponent>;
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Primary: Story;
export declare const WithLongText: Story;
export declare const WithEmoji: Story;
