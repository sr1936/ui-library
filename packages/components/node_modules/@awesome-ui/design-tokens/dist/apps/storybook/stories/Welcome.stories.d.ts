import { default as React } from 'react';
import { Meta, StoryObj } from '@storybook/react';

declare const Welcome: React.FC;
declare const meta: Meta<typeof Welcome>;
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
