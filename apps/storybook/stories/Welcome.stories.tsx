import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

const Welcome: React.FC = () => (
  <div style={{ 
    padding: '48px 24px', 
    maxWidth: '800px', 
    margin: '0 auto',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    lineHeight: '1.6',
    color: '#374151'
  }}>
    <div style={{ textAlign: 'center', marginBottom: '48px' }}>
      <h1 style={{ 
        fontSize: '48px', 
        fontWeight: 'bold', 
        marginBottom: '16px',
        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}>
        Awesome UI Library
      </h1>
      <p style={{ 
        fontSize: '20px', 
        color: '#6b7280',
        marginBottom: '32px'
      }}>
        A professional-grade UI component library with React and Vanilla JS support
      </p>
      <div style={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        backgroundColor: '#f3f4f6',
        padding: '8px 16px',
        borderRadius: '24px',
        fontSize: '14px',
        fontWeight: '500'
      }}>
        🚀 Version 1.0.0
      </div>
    </div>

    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
      gap: '24px',
      marginBottom: '48px'
    }}>
      <div style={{
        padding: '24px',
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        border: '1px solid #e5e7eb',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{ fontSize: '24px', marginBottom: '12px' }}>🎨</div>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
          Design Tokens
        </h3>
        <p style={{ fontSize: '14px', color: '#6b7280' }}>
          Consistent colors, typography, spacing, and other design primitives that form the foundation of our design system.
        </p>
      </div>

      <div style={{
        padding: '24px',
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        border: '1px solid #e5e7eb',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{ fontSize: '24px', marginBottom: '12px' }}>🧩</div>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
          Components
        </h3>
        <p style={{ fontSize: '14px', color: '#6b7280' }}>
          Reusable UI components built with React and TypeScript, designed for accessibility and performance.
        </p>
      </div>

      <div style={{
        padding: '24px',
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        border: '1px solid #e5e7eb',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{ fontSize: '24px', marginBottom: '12px' }}>📚</div>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
          Documentation
        </h3>
        <p style={{ fontSize: '14px', color: '#6b7280' }}>
          Comprehensive documentation and interactive examples to help you build amazing user interfaces.
        </p>
      </div>
    </div>

    <div style={{ 
      backgroundColor: '#f8fafc', 
      padding: '32px', 
      borderRadius: '12px',
      border: '1px solid #e2e8f0'
    }}>
      <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '16px' }}>
        Getting Started
      </h2>
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
          1. Explore Design Tokens
        </h3>
        <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px' }}>
          Start by exploring our design tokens to understand the visual foundation of the system.
        </p>
        
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
          2. Browse Components
        </h3>
        <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px' }}>
          Discover our collection of components and see how they work with interactive examples.
        </p>
        
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
          3. Read the Documentation
        </h3>
        <p style={{ fontSize: '14px', color: '#6b7280' }}>
          Each component includes detailed documentation, API references, and usage guidelines.
        </p>
      </div>
      
      <div style={{ 
        backgroundColor: '#ffffff',
        padding: '16px',
        borderRadius: '8px',
        border: '1px solid #e5e7eb',
        fontFamily: 'Monaco, Consolas, monospace',
        fontSize: '14px',
        color: '#374151'
      }}>
        <div style={{ marginBottom: '8px', color: '#6b7280' }}># Install the design tokens</div>
        <div>npm install @awesome-ui/design-tokens</div>
      </div>
    </div>

    <div style={{ 
      textAlign: 'center', 
      marginTop: '48px',
      padding: '24px',
      borderTop: '1px solid #e5e7eb'
    }}>
      <p style={{ fontSize: '14px', color: '#9ca3af' }}>
        Built with ❤️ using React, TypeScript, and Storybook
      </p>
    </div>
  </div>
);

const meta: Meta<typeof Welcome> = {
  title: 'Introduction/Welcome',
  component: Welcome,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Welcome to Awesome UI Library

This is a comprehensive design system and component library built with modern web technologies. Our goal is to provide a consistent, accessible, and performant set of UI components that can be used across different projects and frameworks.

## What's Inside

- **Design Tokens**: Consistent design primitives (colors, typography, spacing, etc.)
- **React Components**: A growing collection of accessible and customizable components
- **TypeScript Support**: Full TypeScript support with comprehensive type definitions
- **Documentation**: Interactive documentation powered by Storybook

## Philosophy

Our design system is built on the principles of:

- **Consistency**: Unified visual language across all components
- **Accessibility**: WCAG 2.1 AA compliance by default
- **Performance**: Optimized for bundle size and runtime performance
- **Developer Experience**: Great TypeScript support and clear APIs
- **Flexibility**: Customizable and themeable components

## Architecture

The library is structured as a monorepo with the following packages:

- \`@awesome-ui/design-tokens\`: Core design tokens
- \`@awesome-ui/components\`: React components (coming soon)
- \`@awesome-ui/icons\`: Icon library (coming soon)
- \`@awesome-ui/utils\`: Utility functions (coming soon)

Navigate through the sidebar to explore our design tokens and components!
        `,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
