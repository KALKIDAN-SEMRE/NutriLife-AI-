/**
 * NutriLife AI — Design tokens
 * Central reference for the visual design system.
 */

export const colors = {
  primary: "#2E7D32",
  primaryDark: "#1B5E20",
  primaryLight: "#E8F5E9",
  primarySoft: "#A5D6A7",
  canvas: "#F8F5EF",
  surface: "#FFFFFF",
  line: "#E5E7EB",
  foreground: "#1F2937",
  muted: "#6B7280",
  success: "#2E7D32",
  warning: "#F59E0B",
  error: "#DC2626",
} as const

export const typography = {
  fontFamily: "Inter, system-ui, sans-serif",
  displayLg: "2.75rem / 700",
  display: "2.25rem / 700",
  heading: "1.5rem / 600",
  subheading: "1.125rem / 600",
  body: "1rem / 400",
  caption: "0.75rem / 500",
} as const

export const spacing = {
  page: "1.5rem–2rem vertical, 1rem–1.5rem horizontal",
  card: "1.25rem–1.5rem padding",
  section: "2rem–2.5rem between sections",
} as const

export const radius = {
  button: "0.75rem",
  card: "1rem",
  modal: "1.25rem",
  pill: "9999px",
} as const

export const shadows = {
  card: "0 1px 3px rgb(0 0 0 / 6%)",
  cardHover: "0 4px 12px rgb(0 0 0 / 8%)",
  elevated: "0 10px 25px rgb(0 0 0 / 8%)",
} as const
