const n = {
  // Primary brand colors
  primary: {
    50: "#eff6ff",
    100: "#dbeafe",
    200: "#bfdbfe",
    300: "#93c5fd",
    400: "#60a5fa",
    500: "#3b82f6",
    600: "#2563eb",
    700: "#1d4ed8",
    800: "#1e40af",
    900: "#1e3a8a",
    950: "#172554"
  },
  // Secondary colors
  secondary: {
    50: "#f8fafc",
    100: "#f1f5f9",
    200: "#e2e8f0",
    300: "#cbd5e1",
    400: "#94a3b8",
    500: "#64748b",
    600: "#475569",
    700: "#334155",
    800: "#1e293b",
    900: "#0f172a",
    950: "#020617"
  },
  // Success colors
  success: {
    50: "#f0fdf4",
    100: "#dcfce7",
    200: "#bbf7d0",
    300: "#86efac",
    400: "#4ade80",
    500: "#22c55e",
    600: "#16a34a",
    700: "#15803d",
    800: "#166534",
    900: "#14532d",
    950: "#052e16"
  },
  // Warning colors
  warning: {
    50: "#fffbeb",
    100: "#fef3c7",
    200: "#fde68a",
    300: "#fcd34d",
    400: "#fbbf24",
    500: "#f59e0b",
    600: "#d97706",
    700: "#b45309",
    800: "#92400e",
    900: "#78350f",
    950: "#451a03"
  },
  // Error colors
  error: {
    50: "#fef2f2",
    100: "#fee2e2",
    200: "#fecaca",
    300: "#fca5a5",
    400: "#f87171",
    500: "#ef4444",
    600: "#dc2626",
    700: "#b91c1c",
    800: "#991b1b",
    900: "#7f1d1d",
    950: "#450a0a"
  },
  // Neutral colors
  neutral: {
    50: "#fafafa",
    100: "#f5f5f5",
    200: "#e5e5e5",
    300: "#d4d4d4",
    400: "#a3a3a3",
    500: "#737373",
    600: "#525252",
    700: "#404040",
    800: "#262626",
    900: "#171717",
    950: "#0a0a0a"
  }
}, b = {
  background: {
    primary: n.neutral[50],
    secondary: n.neutral[100],
    tertiary: n.neutral[200],
    inverse: n.neutral[900]
  },
  text: {
    primary: n.neutral[900],
    secondary: n.neutral[600],
    tertiary: n.neutral[400],
    inverse: n.neutral[50],
    link: n.primary[600],
    linkHover: n.primary[700]
  },
  border: {
    default: n.neutral[200],
    subtle: n.neutral[100],
    strong: n.neutral[300],
    interactive: n.primary[300]
  },
  surface: {
    default: "#ffffff",
    subtle: n.neutral[50],
    elevated: "#ffffff",
    overlay: "rgba(0, 0, 0, 0.5)"
  }
}, f = {
  sans: [
    "Inter",
    "-apple-system",
    "BlinkMacSystemFont",
    '"Segoe UI"',
    "Roboto",
    '"Helvetica Neue"',
    "Arial",
    "sans-serif",
    '"Apple Color Emoji"',
    '"Segoe UI Emoji"',
    '"Segoe UI Symbol"'
  ].join(", "),
  mono: [
    '"JetBrains Mono"',
    "Monaco",
    "Consolas",
    '"Liberation Mono"',
    '"Courier New"',
    "monospace"
  ].join(", "),
  serif: [
    "Georgia",
    "Cambria",
    '"Times New Roman"',
    "Times",
    "serif"
  ].join(", ")
}, t = {
  xs: "0.75rem",
  // 12px
  sm: "0.875rem",
  // 14px
  base: "1rem",
  // 16px
  lg: "1.125rem",
  // 18px
  xl: "1.25rem",
  // 20px
  "2xl": "1.5rem",
  // 24px
  "3xl": "1.875rem",
  // 30px
  "4xl": "2.25rem",
  // 36px
  "5xl": "3rem",
  // 48px
  "6xl": "3.75rem",
  // 60px
  "7xl": "4.5rem",
  // 72px
  "8xl": "6rem",
  // 96px
  "9xl": "8rem"
  // 128px
}, a = {
  thin: "100",
  extralight: "200",
  light: "300",
  normal: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  extrabold: "800",
  black: "900"
}, o = {
  none: "1",
  tight: "1.25",
  snug: "1.375",
  normal: "1.5",
  relaxed: "1.625",
  loose: "2"
}, x = {
  tighter: "-0.05em",
  tight: "-0.025em",
  normal: "0em",
  wide: "0.025em",
  wider: "0.05em",
  widest: "0.1em"
}, g = {
  // Display styles
  display: {
    "2xl": {
      fontSize: t["9xl"],
      fontWeight: a.extrabold,
      lineHeight: o.none,
      letterSpacing: x.tight
    },
    xl: {
      fontSize: t["8xl"],
      fontWeight: a.extrabold,
      lineHeight: o.none,
      letterSpacing: x.tight
    },
    lg: {
      fontSize: t["7xl"],
      fontWeight: a.bold,
      lineHeight: o.none,
      letterSpacing: x.tight
    },
    md: {
      fontSize: t["6xl"],
      fontWeight: a.bold,
      lineHeight: o.none,
      letterSpacing: x.tight
    },
    sm: {
      fontSize: t["5xl"],
      fontWeight: a.bold,
      lineHeight: o.none
    },
    xs: {
      fontSize: t["4xl"],
      fontWeight: a.bold,
      lineHeight: o.tight
    }
  },
  // Heading styles
  heading: {
    h1: {
      fontSize: t["3xl"],
      fontWeight: a.bold,
      lineHeight: o.tight
    },
    h2: {
      fontSize: t["2xl"],
      fontWeight: a.bold,
      lineHeight: o.tight
    },
    h3: {
      fontSize: t.xl,
      fontWeight: a.semibold,
      lineHeight: o.snug
    },
    h4: {
      fontSize: t.lg,
      fontWeight: a.semibold,
      lineHeight: o.snug
    },
    h5: {
      fontSize: t.base,
      fontWeight: a.semibold,
      lineHeight: o.normal
    },
    h6: {
      fontSize: t.sm,
      fontWeight: a.semibold,
      lineHeight: o.normal
    }
  },
  // Body text styles
  body: {
    lg: {
      fontSize: t.lg,
      fontWeight: a.normal,
      lineHeight: o.relaxed
    },
    md: {
      fontSize: t.base,
      fontWeight: a.normal,
      lineHeight: o.normal
    },
    sm: {
      fontSize: t.sm,
      fontWeight: a.normal,
      lineHeight: o.normal
    },
    xs: {
      fontSize: t.xs,
      fontWeight: a.normal,
      lineHeight: o.normal
    }
  },
  // Caption and label styles
  caption: {
    fontSize: t.xs,
    fontWeight: a.normal,
    lineHeight: o.tight,
    letterSpacing: x.wide
  },
  label: {
    fontSize: t.sm,
    fontWeight: a.medium,
    lineHeight: o.normal,
    letterSpacing: x.wide
  },
  // Code styles
  code: {
    fontSize: t.sm,
    fontFamily: f.mono,
    fontWeight: a.normal,
    lineHeight: o.normal
  }
}, e = {
  0: "0",
  px: "1px",
  0.5: "0.125rem",
  // 2px
  1: "0.25rem",
  // 4px
  1.5: "0.375rem",
  // 6px
  2: "0.5rem",
  // 8px
  2.5: "0.625rem",
  // 10px
  3: "0.75rem",
  // 12px
  3.5: "0.875rem",
  // 14px
  4: "1rem",
  // 16px
  5: "1.25rem",
  // 20px
  6: "1.5rem",
  // 24px
  7: "1.75rem",
  // 28px
  8: "2rem",
  // 32px
  9: "2.25rem",
  // 36px
  10: "2.5rem",
  // 40px
  11: "2.75rem",
  // 44px
  12: "3rem",
  // 48px
  14: "3.5rem",
  // 56px
  16: "4rem",
  // 64px
  20: "5rem",
  // 80px
  24: "6rem",
  // 96px
  28: "7rem",
  // 112px
  32: "8rem",
  // 128px
  36: "9rem",
  // 144px
  40: "10rem",
  // 160px
  44: "11rem",
  // 176px
  48: "12rem",
  // 192px
  52: "13rem",
  // 208px
  56: "14rem",
  // 224px
  60: "15rem",
  // 240px
  64: "16rem",
  // 256px
  72: "18rem",
  // 288px
  80: "20rem",
  // 320px
  96: "24rem"
  // 384px
}, u = {
  // Button padding
  button: {
    sm: {
      x: e[3],
      // 12px
      y: e[1.5]
      // 6px
    },
    md: {
      x: e[4],
      // 16px
      y: e[2]
      // 8px
    },
    lg: {
      x: e[6],
      // 24px
      y: e[3]
      // 12px
    }
  },
  // Input padding
  input: {
    sm: {
      x: e[3],
      // 12px
      y: e[2]
      // 8px
    },
    md: {
      x: e[4],
      // 16px
      y: e[2.5]
      // 10px
    },
    lg: {
      x: e[5],
      // 20px
      y: e[3]
      // 12px
    }
  },
  // Card padding
  card: {
    sm: e[4],
    // 16px
    md: e[6],
    // 24px
    lg: e[8]
    // 32px
  },
  // Modal/Dialog spacing
  modal: {
    padding: e[6],
    // 24px
    gap: e[4]
    // 16px
  },
  // Layout spacing
  layout: {
    section: e[16],
    // 64px
    container: e[6],
    // 24px
    stack: e[4]
    // 16px
  }
}, h = {
  none: e[0],
  xs: e[1],
  // 4px
  sm: e[2],
  // 8px
  md: e[4],
  // 16px
  lg: e[6],
  // 24px
  xl: e[8],
  // 32px
  "2xl": e[12],
  // 48px
  "3xl": e[16],
  // 64px
  "4xl": e[24],
  // 96px
  "5xl": e[32]
  // 128px
}, $ = {
  none: "none",
  // Elevation shadows
  sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
  xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
  "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
  // Inner shadows
  inner: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)",
  // Outline shadows (for focus states)
  outline: "0 0 0 3px rgba(59, 130, 246, 0.5)",
  // Component-specific shadows
  button: {
    default: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    hover: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    active: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)",
    focus: "0 0 0 3px rgba(59, 130, 246, 0.5)"
  },
  card: {
    default: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
    hover: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    elevated: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
  },
  modal: {
    backdrop: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    dialog: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
  },
  dropdown: {
    default: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    large: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
  },
  tooltip: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
}, y = {
  sm: "drop-shadow(0 1px 2px rgba(0, 0, 0, 0.05))",
  md: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.07)) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.06))",
  lg: "drop-shadow(0 10px 15px rgba(0, 0, 0, 0.1)) drop-shadow(0 4px 6px rgba(0, 0, 0, 0.05))",
  xl: "drop-shadow(0 20px 25px rgba(0, 0, 0, 0.1)) drop-shadow(0 10px 10px rgba(0, 0, 0, 0.04))",
  "2xl": "drop-shadow(0 25px 50px rgba(0, 0, 0, 0.25))"
}, m = {
  0: "0",
  1: "1px",
  2: "2px",
  4: "4px",
  8: "8px"
}, d = {
  solid: "solid",
  dashed: "dashed",
  dotted: "dotted",
  double: "double",
  none: "none"
}, s = {
  none: "0",
  sm: "0.125rem",
  // 2px
  md: "0.25rem",
  // 4px
  lg: "0.375rem",
  // 6px
  xl: "0.5rem",
  // 8px
  "2xl": "0.75rem",
  // 12px
  "3xl": "1rem",
  // 16px
  full: "9999px"
  // Full rounded
}, w = {
  button: {
    sm: s.md,
    md: s.lg,
    lg: s.xl
  },
  input: {
    sm: s.md,
    md: s.lg,
    lg: s.xl
  },
  card: s["2xl"],
  modal: s["2xl"],
  badge: s.full,
  avatar: s.full,
  tooltip: s.lg
}, z = {
  none: "none",
  // Default borders
  default: `${m[1]} ${d.solid}`,
  thick: `${m[2]} ${d.solid}`,
  // Dashed borders
  dashed: `${m[1]} ${d.dashed}`,
  "dashed-thick": `${m[2]} ${d.dashed}`,
  // Dotted borders
  dotted: `${m[1]} ${d.dotted}`,
  "dotted-thick": `${m[2]} ${d.dotted}`,
  // Focus borders (thicker for accessibility)
  focus: `${m[2]} ${d.solid}`
}, l = {
  xs: "0px",
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px"
}, S = {
  xs: `@media (min-width: ${l.xs})`,
  sm: `@media (min-width: ${l.sm})`,
  md: `@media (min-width: ${l.md})`,
  lg: `@media (min-width: ${l.lg})`,
  xl: `@media (min-width: ${l.xl})`,
  "2xl": `@media (min-width: ${l["2xl"]})`
}, W = {
  xs: `@media (max-width: ${parseInt(l.sm) - 1}px)`,
  sm: `@media (max-width: ${parseInt(l.md) - 1}px)`,
  md: `@media (max-width: ${parseInt(l.lg) - 1}px)`,
  lg: `@media (max-width: ${parseInt(l.xl) - 1}px)`,
  xl: `@media (max-width: ${parseInt(l["2xl"]) - 1}px)`
}, H = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px"
}, k = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 12,
  "2xl": 12
}, i = {
  instant: "0ms",
  fast: "150ms",
  normal: "300ms",
  slow: "500ms",
  slower: "750ms",
  slowest: "1000ms"
}, r = {
  linear: "linear",
  ease: "ease",
  "ease-in": "ease-in",
  "ease-out": "ease-out",
  "ease-in-out": "ease-in-out",
  // Custom cubic-bezier easings
  "ease-in-sine": "cubic-bezier(0.12, 0, 0.39, 0)",
  "ease-out-sine": "cubic-bezier(0.61, 1, 0.88, 1)",
  "ease-in-out-sine": "cubic-bezier(0.37, 0, 0.63, 1)",
  "ease-in-quad": "cubic-bezier(0.11, 0, 0.5, 0)",
  "ease-out-quad": "cubic-bezier(0.5, 1, 0.89, 1)",
  "ease-in-out-quad": "cubic-bezier(0.45, 0, 0.55, 1)",
  "ease-in-cubic": "cubic-bezier(0.32, 0, 0.67, 0)",
  "ease-out-cubic": "cubic-bezier(0.33, 1, 0.68, 1)",
  "ease-in-out-cubic": "cubic-bezier(0.65, 0, 0.35, 1)",
  "ease-in-quart": "cubic-bezier(0.5, 0, 0.75, 0)",
  "ease-out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
  "ease-in-out-quart": "cubic-bezier(0.76, 0, 0.24, 1)",
  "ease-in-back": "cubic-bezier(0.36, 0, 0.66, -0.56)",
  "ease-out-back": "cubic-bezier(0.34, 1.56, 0.64, 1)",
  "ease-in-out-back": "cubic-bezier(0.68, -0.6, 0.32, 1.6)"
}, p = {
  // Quick interactions
  "button-hover": `all ${i.fast} ${r["ease-out-quad"]}`,
  "button-press": `all ${i.fast} ${r["ease-in-quad"]}`,
  // Focus states
  focus: `all ${i.fast} ${r["ease-out-cubic"]}`,
  // Color changes
  color: `color ${i.normal} ${r["ease-in-out-cubic"]}`,
  "background-color": `background-color ${i.normal} ${r["ease-in-out-cubic"]}`,
  // Transform animations
  scale: `transform ${i.fast} ${r["ease-out-back"]}`,
  slide: `transform ${i.normal} ${r["ease-out-quart"]}`,
  // Layout changes
  height: `height ${i.normal} ${r["ease-in-out-cubic"]}`,
  width: `width ${i.normal} ${r["ease-in-out-cubic"]}`,
  // Opacity
  "fade-in": `opacity ${i.normal} ${r["ease-out-cubic"]}`,
  "fade-out": `opacity ${i.fast} ${r["ease-in-cubic"]}`,
  // Modal/overlay animations
  modal: `all ${i.normal} ${r["ease-out-cubic"]}`,
  dropdown: `all ${i.fast} ${r["ease-out-quad"]}`,
  tooltip: `all ${i.fast} ${r["ease-out-cubic"]}`
}, c = {
  // Fade animations
  fadeIn: {
    from: { opacity: "0" },
    to: { opacity: "1" }
  },
  fadeOut: {
    from: { opacity: "1" },
    to: { opacity: "0" }
  },
  // Scale animations
  scaleIn: {
    from: { transform: "scale(0.95)", opacity: "0" },
    to: { transform: "scale(1)", opacity: "1" }
  },
  scaleOut: {
    from: { transform: "scale(1)", opacity: "1" },
    to: { transform: "scale(0.95)", opacity: "0" }
  },
  // Slide animations
  slideInUp: {
    from: { transform: "translateY(100%)", opacity: "0" },
    to: { transform: "translateY(0)", opacity: "1" }
  },
  slideInDown: {
    from: { transform: "translateY(-100%)", opacity: "0" },
    to: { transform: "translateY(0)", opacity: "1" }
  },
  slideInLeft: {
    from: { transform: "translateX(-100%)", opacity: "0" },
    to: { transform: "translateX(0)", opacity: "1" }
  },
  slideInRight: {
    from: { transform: "translateX(100%)", opacity: "0" },
    to: { transform: "translateX(0)", opacity: "1" }
  },
  // Bounce animation
  bounce: {
    "0%, 20%, 53%, 80%, 100%": { transform: "translateY(0)" },
    "40%, 43%": { transform: "translateY(-30px)" },
    "70%": { transform: "translateY(-15px)" },
    "90%": { transform: "translateY(-4px)" }
  },
  // Pulse animation
  pulse: {
    "0%, 100%": { opacity: "1" },
    "50%": { opacity: "0.5" }
  },
  // Spin animation
  spin: {
    from: { transform: "rotate(0deg)" },
    to: { transform: "rotate(360deg)" }
  }
}, I = {
  button: {
    hover: p["button-hover"],
    press: p["button-press"],
    focus: p.focus
  },
  modal: {
    enter: `${c.scaleIn.from} ${i.normal} ${r["ease-out-cubic"]}`,
    exit: `${c.scaleOut.to} ${i.fast} ${r["ease-in-cubic"]}`
  },
  dropdown: {
    enter: p.dropdown,
    exit: p.dropdown
  },
  tooltip: {
    enter: p.tooltip,
    exit: p.tooltip
  },
  loading: {
    spin: `spin ${i.slowest} ${r.linear} infinite`,
    pulse: `pulse ${i.slower} ${r["ease-in-out-cubic"]} infinite`
  }
};
export {
  s as borderRadius,
  d as borderStyles,
  m as borderWidths,
  z as borders,
  l as breakpoints,
  n as colors,
  I as componentAnimations,
  w as componentBorderRadius,
  u as componentSpacing,
  H as containerMaxWidths,
  y as dropShadows,
  i as durations,
  r as easings,
  f as fontFamilies,
  t as fontSizes,
  a as fontWeights,
  k as gridColumns,
  c as keyframes,
  x as letterSpacings,
  o as lineHeights,
  h as marginPadding,
  W as maxWidthQueries,
  S as mediaQueries,
  b as semanticColors,
  $ as shadows,
  e as spacing,
  p as transitions,
  g as typography
};
