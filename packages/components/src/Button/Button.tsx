import React from 'react';
import { colors, shadows, borderRadius, componentSpacing } from '@awesome-ui/design-tokens';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * The variant of the button
   */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  /**
   * The size of the button
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Whether the button is in a loading state
   */
  loading?: boolean;
  /**
   * Whether the button is disabled
   */
  disabled?: boolean;
  /**
   * The content of the button
   */
  children: React.ReactNode;
}

const getVariantStyles = (variant: ButtonProps['variant']) => {
  switch (variant) {
    case 'primary':
      return {
        backgroundColor: colors.primary[600],
        color: colors.neutral[50],
        border: 'none',
        '&:hover': {
          backgroundColor: colors.primary[700],
        },
        '&:active': {
          backgroundColor: colors.primary[800],
        },
      };
    case 'secondary':
      return {
        backgroundColor: colors.secondary[100],
        color: colors.secondary[900],
        border: `1px solid ${colors.secondary[200]}`,
        '&:hover': {
          backgroundColor: colors.secondary[200],
        },
        '&:active': {
          backgroundColor: colors.secondary[300],
        },
      };
    case 'outline':
      return {
        backgroundColor: 'transparent',
        color: colors.primary[600],
        border: `1px solid ${colors.primary[300]}`,
        '&:hover': {
          backgroundColor: colors.primary[50],
          borderColor: colors.primary[400],
        },
        '&:active': {
          backgroundColor: colors.primary[100],
        },
      };
    case 'ghost':
      return {
        backgroundColor: 'transparent',
        color: colors.neutral[700],
        border: 'none',
        '&:hover': {
          backgroundColor: colors.neutral[100],
        },
        '&:active': {
          backgroundColor: colors.neutral[200],
        },
      };
    default:
      return {};
  }
};

const getSizeStyles = (size: ButtonProps['size']) => {
  switch (size) {
    case 'sm':
      return {
        padding: `${componentSpacing.button.sm.y} ${componentSpacing.button.sm.x}`,
        fontSize: '0.875rem',
        borderRadius: borderRadius.md,
      };
    case 'lg':
      return {
        padding: `${componentSpacing.button.lg.y} ${componentSpacing.button.lg.x}`,
        fontSize: '1.125rem',
        borderRadius: borderRadius.xl,
      };
    case 'md':
    default:
      return {
        padding: `${componentSpacing.button.md.y} ${componentSpacing.button.md.x}`,
        fontSize: '1rem',
        borderRadius: borderRadius.lg,
      };
  }
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  children,
  style,
  className = '',
  ...props
}) => {
  const variantStyles = getVariantStyles(variant);
  const sizeStyles = getSizeStyles(size);

  const baseStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 500,
    lineHeight: 1.5,
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    transition: 'all 0.15s ease-in-out',
    outline: 'none',
    position: 'relative',
    fontFamily: 'inherit',
    textDecoration: 'none',
    userSelect: 'none',
    opacity: disabled || loading ? 0.6 : 1,
    boxShadow: shadows.button.default,
    ...variantStyles,
    ...sizeStyles,
    ...style,
  };

  return (
    <button
      type="button"
      {...props}
      disabled={disabled || loading}
      className={`awesome-ui-button ${className}`}
      style={baseStyles}
      onFocus={(e) => {
        e.currentTarget.style.boxShadow = shadows.button.focus;
        props.onFocus?.(e);
      }}
      onBlur={(e) => {
        e.currentTarget.style.boxShadow = shadows.button.default;
        props.onBlur?.(e);
      }}
      onMouseEnter={(e) => {
        if (!disabled && !loading) {
          e.currentTarget.style.boxShadow = shadows.button.hover;
        }
        props.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        if (!disabled && !loading) {
          e.currentTarget.style.boxShadow = shadows.button.default;
        }
        props.onMouseLeave?.(e);
      }}
    >
      {loading && (
        <span
          style={{
            marginRight: '8px',
            animation: 'spin 1s linear infinite',
          }}
          aria-hidden="true"
        >
          ⟳
        </span>
      )}
      {children}
    </button>
  );
};
