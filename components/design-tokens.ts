
/**
 * DESIGN SYSTEM SPECIFICATION
 * ---------------------------
 * This file acts as the source of truth for the design system.
 * It allows engineering to map Figma tokens directly to CSS variables.
 */

export const tokens = {
  colors: {
    light: {
      bgMain: '#F3F4F6',
      bgCard: '#FFFFFF',
      bgSurface: '#F9FAFB',
      textMain: '#111827',
      textMuted: '#6B7280',
      primary: '#6C5DD3',
    },
    dark: {
      bgMain: '#09090b',
      bgCard: '#131316',
      bgSurface: '#1c1c1e',
      textMain: '#FFFFFF',
      textMuted: '#94a3b8',
      primary: '#6C5DD3',
    }
  },
  typography: {
    fontFamily: {
      sans: 'Inter, sans-serif',
      mono: 'JetBrains Mono, monospace',
    },
    weights: {
      light: 300,
      regular: 400,
      medium: 500,
      bold: 700,
    }
  },
  motion: {
    curves: {
      crisp: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',  // Back/Bounce out
      smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',           // Standard ease
      gentle: 'cubic-bezier(0.65, 0, 0.35, 1)',         // Decelerate
    },
    durations: {
      instant: '50ms',
      fast: '120ms',
      normal: '200ms',
      slow: '360ms',
      deliberate: '600ms',
    }
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
  },
  borderRadius: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    full: '9999px',
  }
};

/**
 * FIGMA TOKEN -> CSS VARIABLE MAPPING
 * Use this table to ensure Figma designs match code implementation.
 */
export const cssVarMapping = {
  'Color/Background/Main': '--bg-main',
  'Color/Background/Card': '--bg-card',
  'Color/Background/Surface': '--bg-surface',
  'Color/Text/Primary': '--text-main',
  'Color/Text/Secondary': '--text-muted',
  'Color/Brand/Primary': '--primary',
  
  'Motion/Ease/Crisp': '--ease-crisp',
  'Motion/Ease/Smooth': '--ease-smooth',
  'Motion/Duration/Fast': '--duration-fast',
  'Motion/Duration/Normal': '--duration-normal',
  'Motion/Duration/Slow': '--duration-slow',
  
  'Shadow/Card/Default': '--shadow-card',
};

export const motionSpecs = {
  buttonPress: {
    scale: 0.95,
    duration: 120, // ms
    easing: 'ease-out'
  },
  toastEntrance: {
    y: [20, 0],
    opacity: [0, 1],
    duration: 360,
    easing: tokens.motion.curves.crisp
  },
  pageTransition: {
    opacity: [0, 1],
    scale: [0.98, 1],
    duration: 200,
    easing: tokens.motion.curves.smooth
  }
};