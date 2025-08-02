import { default as React } from 'react';
import { Meta, StoryObj } from '@storybook/react';

declare const DesignTokensShowcase: React.FC;
declare const meta: Meta<typeof DesignTokensShowcase>;
export default meta;
type Story = StoryObj<typeof meta>;
export declare const AllTokens: Story;
export declare const PrimaryColors: Story;
export declare const SemanticColorsOnly: Story;
