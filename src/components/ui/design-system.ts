"use client";

import { cn } from "@/lib/utils";

/**
 * ZED GIFT SHOP — Premium Design System
 *
 * Brand palette:
 * - Primary: Magenta/pink (#C0266D)
 * - Secondary: Deep burgundy (#4A1F42)
 * - Text: Black (#171717)
 * - Background: White (#FFFFFF)
 * - Accent: Orange (#F59E0B)
 *
 * Colours resolve to CSS variables injected from Admin > Brand colours where
 * available. Never hardcode colours that override central brand settings.
 */

export const zed = {
  // Brand
  primary: "var(--zed-brand-primary, #C0266D)",
  secondary: "var(--zed-brand-secondary, #4A1F42)",
  accent: "var(--zed-brand-accent, #F59E0B)",
  background: "var(--zed-brand-background, #FFFFFF)",
  text: "var(--zed-brand-text, #171717)",
  announcement: "var(--zed-brand-announcement, #C0266D)",

  // Surfaces
  card: "#FFFFFF",
  milkWhite: "#FAFAF7",

  // Borders / edges
  edge: "var(--color-edge, #E5E4E2)",
  edgeStrong: "var(--color-edge-strong, #D4D3D1)",

  // Text
  heading: "#171717",
  body: "#29232B",
  muted: "#716772",
  buttonText: "#FFFFFF",

  // Gradients
  gradient: "var(--zed-brand-gradient, linear-gradient(120deg, #C0266D, #F59E0B))",

  // Glassmorphism (subtle, per design constraints)
  glassTint: "var(--zed-glass-tint, color-mix(in srgb, #C0266D 8%, transparent))",

  // Shadows (restrained)
  shadowCard: "0 1px 2px rgba(0,0,0,.05), 0 4px 14px -6px rgba(0,0,0,.08)",
  shadowRaised: "0 8px 28px -10px rgba(0,0,0,.12)",
  shadowGlass: "0 6px 20px -10px rgba(0,0,0,.10)",

  // Radii (moderate, not excessive)
  radius: ".5rem",
  radiusLg: ".75rem",
  radiusXl: "1rem",
  radiusFull: "9999px",
} as const;

export function readableOn(hex: string): string {
  const match = /^#([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!match) return "#FFFFFF";
  const n = parseInt(match[1], 16);
  const luminance =
    (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return luminance > 0.6 ? "#171717" : "#FFFFFF";
}

export const sale = {
  bg: "var(--zed-brand-secondary, #4A1F42)",
  text: "#FFFFFF",
} as const;

export const space = {
  xs: "0.5rem",
  sm: "0.75rem",
  md: "1rem",
  lg: "1.5rem",
  xl: "2rem",
} as const;

export function zedClass(...inputs: unknown[]) {
  return cn(inputs);
}
