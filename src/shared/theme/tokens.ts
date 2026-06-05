/**
 * Canonical design tokens for Printsy (Warm Coral & Cream).
 *
 * This file is the single source of truth for the visual language and is mirrored
 * verbatim into the mobile app via scripts/sync-shared.sh. Both Tailwind configs
 * (web tailwind.config.ts and mobile tailwind.config.js) import from here so the two
 * apps never drift. Keep this framework-agnostic: plain values only, no imports.
 */

// Raw brand palette. Prefer the semantic `colors` map below in components; reach for
// these only when a semantic role does not fit.
export const palette = {
  coral: "#FF6B5B",
  coralDark: "#F0564A",
  coralPressed: "#D8463B",
  coralWash: "#FFEDE9",

  mint: "#2DD4A7",
  mintDark: "#21B58D",
  mintWash: "#E4F9F2",

  cream: "#FFF7F0",
  white: "#FFFFFF",
  ink: "#2B2233",
  inkSoft: "#4A4254",

  muted: "#8A8194",
  mutedBg: "#F4EEE8",
  border: "#ECE3DA",

  amber: "#F5A524",
  amberWash: "#FDF1DC",
  red: "#F4524D",
  redWash: "#FDE9E8",
} as const;

// Semantic color roles. Shaped to match the shadcn/ui convention (DEFAULT + foreground)
// so authored components can use bg-primary / text-primary-foreground etc. directly.
export const colors = {
  background: palette.cream,
  foreground: palette.ink,

  card: palette.white,
  "card-foreground": palette.ink,

  popover: palette.white,
  "popover-foreground": palette.ink,

  primary: {
    DEFAULT: palette.coral,
    foreground: palette.white,
    dark: palette.coralDark,
    pressed: palette.coralPressed,
    wash: palette.coralWash,
  },
  secondary: {
    DEFAULT: palette.mutedBg,
    foreground: palette.ink,
  },
  accent: {
    DEFAULT: palette.mint,
    foreground: palette.white,
    wash: palette.mintWash,
  },
  muted: {
    DEFAULT: palette.mutedBg,
    foreground: palette.muted,
  },
  destructive: {
    DEFAULT: palette.red,
    foreground: palette.white,
    wash: palette.redWash,
  },
  success: {
    DEFAULT: palette.mint,
    foreground: palette.white,
  },
  warning: {
    DEFAULT: palette.amber,
    foreground: palette.ink,
    wash: palette.amberWash,
  },

  border: palette.border,
  input: palette.border,
  ring: palette.coral,
} as const;

// Border radius scale. Generous rounding reads as warm and friendly.
export const radius = {
  xs: "8px",
  sm: "10px",
  md: "14px",
  lg: "20px",
  xl: "24px",
  "2xl": "32px",
  pill: "9999px",
} as const;

// Warm-tinted, low-spread shadows. Tinted toward plum, never harsh gray.
export const shadow = {
  sm: "0 1px 2px rgba(43, 34, 51, 0.06)",
  md: "0 6px 20px rgba(43, 34, 51, 0.08)",
  lg: "0 16px 40px rgba(43, 34, 51, 0.10)",
  press: "0 2px 8px rgba(216, 70, 59, 0.18)",
} as const;

// Font family names. Each platform wires these to its own loader (next/font on web,
// @expo-google-fonts on mobile); the underlying typeface is identical.
export const fontFamily = {
  display: "Bricolage Grotesque",
  body: "Plus Jakarta Sans",
} as const;

// Type scale as [fontSize, lineHeight] pairs in px.
export const fontSize = {
  caption: ["11px", "16px"],
  small: ["13px", "18px"],
  body: ["15px", "22px"],
  h3: ["18px", "24px"],
  h2: ["21px", "28px"],
  h1: ["26px", "32px"],
  display: ["32px", "40px"],
} as const;

// Motion. Sparse and purposeful: a handful of intentional moments, not everything.
export const motion = {
  duration: {
    fast: 0.16,
    base: 0.22,
    slow: 0.32,
  },
  // Standard ease-out curve used for most enter/exit transitions.
  ease: [0.22, 1, 0.36, 1] as const,
  // Gentle spring for press and pop interactions.
  spring: { type: "spring", stiffness: 320, damping: 26, mass: 0.7 } as const,
  pressScale: 0.97,
} as const;

export const tokens = {
  palette,
  colors,
  radius,
  shadow,
  fontFamily,
  fontSize,
  motion,
} as const;

export type Tokens = typeof tokens;
