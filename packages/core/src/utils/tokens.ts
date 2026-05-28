/** Design tokens as a JS object — import { tokens } from '@kush-ui/core' */
export const tokens = {
  colors: {
    bg: "#080808",
    surface: "#111111",
    surface2: "#1a1a1a",
    border: "#222222",
    borderSubtle: "#181818",
    primary: "#ffffff",
    accent: "#7c6aff",
    accentGlow: "rgba(124, 106, 255, 0.15)",
    muted: "#666666",
    muted2: "#444444",
    success: "#22c55e",
    warning: "#f59e0b",
    danger: "#ef4444"
  },
  radius: {
    sm: "6px",
    md: "12px",
    lg: "20px",
    xl: "32px"
  },
  fonts: {
    display: "var(--font-flama, 'Syne'), sans-serif",
    body: "var(--font-flama, 'DM Sans'), sans-serif",
    mono: "'JetBrains Mono', monospace"
  }
} as const;

export type KushTokens = typeof tokens;
