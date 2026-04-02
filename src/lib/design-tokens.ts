/**
 * Design Tokens extracted from Pencil MCP design system
 * Maps Pencil variables to Tailwind-compatible values
 */

export const designTokens = {
  colors: {
    // Accent Colors
    accentGreen: "#10B981",
    accentAmber: "#F59E0B",
    accentRed: "#EF4444",
    accentCyan: "#06B6D4",

    // Text Colors
    textPrimary: "#FAFAFA",
    textSecondary: "#6B7280",
    textTertiary: "#4B5563",

    // Background Colors
    bgPage: "#0A0A0A",
    bgSurface: "#0F0F0F",
    bgElevated: "#1A1A1A",

    // Border Colors
    borderPrimary: "#2A2A2A",

    // Dark mode text
    darkText: "#0A0A0A",
  },
  typography: {
    fontPrimary: '"JetBrains Mono", monospace',
    fontSecondary: '"IBM Plex Mono", monospace',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 40,
  },
  borderRadius: {
    none: 0,
    medium: 16,
    pill: 999,
  },
} as const;
