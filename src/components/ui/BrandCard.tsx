"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface BrandCardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md" | "lg";
  elevated?: boolean;
  glass?: boolean;
}

export function BrandCard({
  className,
  padding = "md",
  elevated = false,
  glass = false,
  children,
  ...props
}: BrandCardProps) {
  const padStyles: Record<string, string> = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  const base = [
    "relative isolation isolate rounded-[16px] border border-[var(--color-edge)] bg-white transition-all duration-300",
    "active:shadow-[0_20px_40px_-12px_rgba(42,31,45,.25)]",
    glass
      ? "bg-[color-mix(in_srgb,var(--zed-brand-background)_82%,transparent)] border-[var(--zed-glass-border)] backdrop-blur-[20px] shadow-[0_6px_20px_-10px_rgba(42,31,45,.16)]"
      : elevated
      ? "shadow-[0_8px_28px_-10px_rgba(42,31,45,.18)]"
      : "shadow-sm",
    padStyles[padding],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <div {...props} className={base}>{children}</div>;
}

BrandCard.displayName = "BrandCard";
