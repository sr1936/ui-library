// Border widths
export const borderWidths = {
  0: '0',
  1: '1px',
  2: '2px',
  4: '4px',
  8: '8px'
};

// Border styles
export const borderStyles = {
  solid: 'solid',
  dashed: 'dashed',
  dotted: 'dotted',
  double: 'double',
  none: 'none'
};

// Border radius
export const borderRadius = {
  none: '0',
  sm: '0.125rem',    // 2px
  md: '0.25rem',     // 4px
  lg: '0.375rem',    // 6px
  xl: '0.5rem',      // 8px
  '2xl': '0.75rem',  // 12px
  '3xl': '1rem',     // 16px
  full: '9999px'     // Full rounded
};

// Component-specific border radius
export const componentBorderRadius = {
  button: {
    sm: borderRadius.md,
    md: borderRadius.lg,
    lg: borderRadius.xl
  },
  
  input: {
    sm: borderRadius.md,
    md: borderRadius.lg,
    lg: borderRadius.xl
  },
  
  card: borderRadius['2xl'],
  modal: borderRadius['2xl'],
  badge: borderRadius.full,
  avatar: borderRadius.full,
  tooltip: borderRadius.lg
};

// Border combinations (commonly used borders)
export const borders = {
  none: 'none',
  
  // Default borders
  default: `${borderWidths[1]} ${borderStyles.solid}`,
  thick: `${borderWidths[2]} ${borderStyles.solid}`,
  
  // Dashed borders
  dashed: `${borderWidths[1]} ${borderStyles.dashed}`,
  'dashed-thick': `${borderWidths[2]} ${borderStyles.dashed}`,
  
  // Dotted borders
  dotted: `${borderWidths[1]} ${borderStyles.dotted}`,
  'dotted-thick': `${borderWidths[2]} ${borderStyles.dotted}`,
  
  // Focus borders (thicker for accessibility)
  focus: `${borderWidths[2]} ${borderStyles.solid}`
};
