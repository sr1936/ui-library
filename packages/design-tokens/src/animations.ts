// Duration values
export const durations = {
  instant: '0ms',
  fast: '150ms',
  normal: '300ms',
  slow: '500ms',
  slower: '750ms',
  slowest: '1000ms'
};

// Easing functions
export const easings = {
  linear: 'linear',
  ease: 'ease',
  'ease-in': 'ease-in',
  'ease-out': 'ease-out',
  'ease-in-out': 'ease-in-out',
  
  // Custom cubic-bezier easings
  'ease-in-sine': 'cubic-bezier(0.12, 0, 0.39, 0)',
  'ease-out-sine': 'cubic-bezier(0.61, 1, 0.88, 1)',
  'ease-in-out-sine': 'cubic-bezier(0.37, 0, 0.63, 1)',
  
  'ease-in-quad': 'cubic-bezier(0.11, 0, 0.5, 0)',
  'ease-out-quad': 'cubic-bezier(0.5, 1, 0.89, 1)',
  'ease-in-out-quad': 'cubic-bezier(0.45, 0, 0.55, 1)',
  
  'ease-in-cubic': 'cubic-bezier(0.32, 0, 0.67, 0)',
  'ease-out-cubic': 'cubic-bezier(0.33, 1, 0.68, 1)',
  'ease-in-out-cubic': 'cubic-bezier(0.65, 0, 0.35, 1)',
  
  'ease-in-quart': 'cubic-bezier(0.5, 0, 0.75, 0)',
  'ease-out-quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
  'ease-in-out-quart': 'cubic-bezier(0.76, 0, 0.24, 1)',
  
  'ease-in-back': 'cubic-bezier(0.36, 0, 0.66, -0.56)',
  'ease-out-back': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  'ease-in-out-back': 'cubic-bezier(0.68, -0.6, 0.32, 1.6)'
};

// Transition presets
export const transitions = {
  // Quick interactions
  'button-hover': `all ${durations.fast} ${easings['ease-out-quad']}`,
  'button-press': `all ${durations.fast} ${easings['ease-in-quad']}`,
  
  // Focus states
  focus: `all ${durations.fast} ${easings['ease-out-cubic']}`,
  
  // Color changes
  color: `color ${durations.normal} ${easings['ease-in-out-cubic']}`,
  'background-color': `background-color ${durations.normal} ${easings['ease-in-out-cubic']}`,
  
  // Transform animations
  scale: `transform ${durations.fast} ${easings['ease-out-back']}`,
  slide: `transform ${durations.normal} ${easings['ease-out-quart']}`,
  
  // Layout changes
  height: `height ${durations.normal} ${easings['ease-in-out-cubic']}`,
  width: `width ${durations.normal} ${easings['ease-in-out-cubic']}`,
  
  // Opacity
  'fade-in': `opacity ${durations.normal} ${easings['ease-out-cubic']}`,
  'fade-out': `opacity ${durations.fast} ${easings['ease-in-cubic']}`,
  
  // Modal/overlay animations
  modal: `all ${durations.normal} ${easings['ease-out-cubic']}`,
  dropdown: `all ${durations.fast} ${easings['ease-out-quad']}`,
  tooltip: `all ${durations.fast} ${easings['ease-out-cubic']}`
};

// Keyframe animations
export const keyframes = {
  // Fade animations
  fadeIn: {
    from: { opacity: '0' },
    to: { opacity: '1' }
  },
  
  fadeOut: {
    from: { opacity: '1' },
    to: { opacity: '0' }
  },
  
  // Scale animations
  scaleIn: {
    from: { transform: 'scale(0.95)', opacity: '0' },
    to: { transform: 'scale(1)', opacity: '1' }
  },
  
  scaleOut: {
    from: { transform: 'scale(1)', opacity: '1' },
    to: { transform: 'scale(0.95)', opacity: '0' }
  },
  
  // Slide animations
  slideInUp: {
    from: { transform: 'translateY(100%)', opacity: '0' },
    to: { transform: 'translateY(0)', opacity: '1' }
  },
  
  slideInDown: {
    from: { transform: 'translateY(-100%)', opacity: '0' },
    to: { transform: 'translateY(0)', opacity: '1' }
  },
  
  slideInLeft: {
    from: { transform: 'translateX(-100%)', opacity: '0' },
    to: { transform: 'translateX(0)', opacity: '1' }
  },
  
  slideInRight: {
    from: { transform: 'translateX(100%)', opacity: '0' },
    to: { transform: 'translateX(0)', opacity: '1' }
  },
  
  // Bounce animation
  bounce: {
    '0%, 20%, 53%, 80%, 100%': { transform: 'translateY(0)' },
    '40%, 43%': { transform: 'translateY(-30px)' },
    '70%': { transform: 'translateY(-15px)' },
    '90%': { transform: 'translateY(-4px)' }
  },
  
  // Pulse animation
  pulse: {
    '0%, 100%': { opacity: '1' },
    '50%': { opacity: '0.5' }
  },
  
  // Spin animation
  spin: {
    from: { transform: 'rotate(0deg)' },
    to: { transform: 'rotate(360deg)' }
  }
};

// Component-specific animations
export const componentAnimations = {
  button: {
    hover: transitions['button-hover'],
    press: transitions['button-press'],
    focus: transitions.focus
  },
  
  modal: {
    enter: `${keyframes.scaleIn.from} ${durations.normal} ${easings['ease-out-cubic']}`,
    exit: `${keyframes.scaleOut.to} ${durations.fast} ${easings['ease-in-cubic']}`
  },
  
  dropdown: {
    enter: transitions.dropdown,
    exit: transitions.dropdown
  },
  
  tooltip: {
    enter: transitions.tooltip,
    exit: transitions.tooltip
  },
  
  loading: {
    spin: `spin ${durations.slowest} ${easings.linear} infinite`,
    pulse: `pulse ${durations.slower} ${easings['ease-in-out-cubic']} infinite`
  }
};
