// Breakpoint values (mobile-first approach)
export const breakpoints = {
  xs: '0px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
};

// Media queries
export const mediaQueries = {
  xs: `@media (min-width: ${breakpoints.xs})`,
  sm: `@media (min-width: ${breakpoints.sm})`,
  md: `@media (min-width: ${breakpoints.md})`,
  lg: `@media (min-width: ${breakpoints.lg})`,
  xl: `@media (min-width: ${breakpoints.xl})`,
  '2xl': `@media (min-width: ${breakpoints['2xl']})`
};

// Max-width media queries (for specific ranges)
export const maxWidthQueries = {
  xs: `@media (max-width: ${parseInt(breakpoints.sm) - 1}px)`,
  sm: `@media (max-width: ${parseInt(breakpoints.md) - 1}px)`,
  md: `@media (max-width: ${parseInt(breakpoints.lg) - 1}px)`,
  lg: `@media (max-width: ${parseInt(breakpoints.xl) - 1}px)`,
  xl: `@media (max-width: ${parseInt(breakpoints['2xl']) - 1}px)`
};

// Container max-widths
export const containerMaxWidths = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
};

// Grid columns for different breakpoints
export const gridColumns = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 12,
  '2xl': 12
};
