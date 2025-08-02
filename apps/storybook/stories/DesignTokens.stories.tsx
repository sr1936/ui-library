import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { colors, semanticColors } from '@awesome-ui/design-tokens';

// Color swatch component
const ColorSwatch: React.FC<{ color: string; name: string; value: string }> = ({ color, name, value }) => (
  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
    <div
      style={{
        width: '40px',
        height: '40px',
        backgroundColor: color,
        borderRadius: '4px',
        marginRight: '12px',
        border: '1px solid #e5e5e5',
      }}
    />
    <div>
      <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{name}</div>
      <div style={{ fontSize: '12px', color: '#666', fontFamily: 'monospace' }}>{value}</div>
    </div>
  </div>
);

// Color palette component
const ColorPalette: React.FC<{ colorName: string; colorScale: Record<string, string> }> = ({ 
  colorName, 
  colorScale 
}) => (
  <div style={{ marginBottom: '32px' }}>
    <h3 style={{ 
      marginBottom: '16px', 
      fontSize: '18px', 
      fontWeight: 'bold',
      textTransform: 'capitalize'
    }}>
      {colorName}
    </h3>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
      {Object.entries(colorScale).map(([shade, value]) => (
        <ColorSwatch
          key={shade}
          color={value}
          name={`${colorName}-${shade}`}
          value={value}
        />
      ))}
    </div>
  </div>
);

// Semantic colors component
const SemanticColors: React.FC = () => (
  <div style={{ marginBottom: '32px' }}>
    <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: 'bold' }}>
      Semantic Colors
    </h3>
    {Object.entries(semanticColors).map(([category, colorGroup]) => (
      <div key={category} style={{ marginBottom: '24px' }}>
        <h4 style={{ 
          marginBottom: '12px', 
          fontSize: '16px', 
          fontWeight: '600',
          textTransform: 'capitalize',
          color: '#374151'
        }}>
          {category}
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
          {Object.entries(colorGroup).map(([name, value]) => (
            <ColorSwatch
              key={name}
              color={value}
              name={name}
              value={value}
            />
          ))}
        </div>
      </div>
    ))}
  </div>
);

// Main design tokens showcase component
const DesignTokensShowcase: React.FC = () => (
  <div style={{ padding: '24px', maxWidth: '1200px' }}>
    <div style={{ marginBottom: '32px' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>
        Design Tokens
      </h1>
      <p style={{ fontSize: '16px', color: '#6b7280', lineHeight: '1.5' }}>
        A comprehensive collection of design tokens including colors, typography, spacing, and more.
        These tokens ensure consistency across all UI components.
      </p>
    </div>

    <SemanticColors />

    {Object.entries(colors).map(([colorName, colorScale]) => (
      <ColorPalette key={colorName} colorName={colorName} colorScale={colorScale} />
    ))}
  </div>
);

const meta: Meta<typeof DesignTokensShowcase> = {
  title: 'Design System/Design Tokens',
  component: DesignTokensShowcase,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Design Tokens

Design tokens are the visual design atoms of the design system — specifically, they are named entities that store visual design attributes. They are used in place of hard-coded values (such as hex values for color or pixel values for spacing) in order to maintain a scalable and consistent visual system for UI development.

## Color System

Our color system is built around semantic meaning and accessibility. Each color has multiple shades to provide flexibility while maintaining consistency.

### Usage Guidelines

- **Primary**: Used for main brand elements, primary actions, and links
- **Secondary**: Used for supporting elements and secondary actions  
- **Success**: Used for positive feedback, success states, and confirmations
- **Warning**: Used for cautionary messages and attention-grabbing elements
- **Error**: Used for error states, destructive actions, and critical alerts
- **Neutral**: Used for text, backgrounds, and borders

### Semantic Colors

Semantic colors provide context-specific color assignments that automatically adapt to different themes and use cases.
        `,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const AllTokens: Story = {};

export const PrimaryColors: Story = {
  render: () => <ColorPalette colorName="primary" colorScale={colors.primary} />,
};

export const SemanticColorsOnly: Story = {
  render: () => <SemanticColors />,
};
