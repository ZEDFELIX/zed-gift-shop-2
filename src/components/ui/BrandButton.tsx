"use client";

import * as React from "react";
import { zed, zedClass } from "./design-system";

type Size = "sm" | "md" | "lg";
type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";

interface BrandButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: Size;
  variant?: Variant;
  loading?: boolean;
  fullWidth?: boolean;
}

const sizeStyles: Record<Size, string> = {
  sm: "h-[38px] px-3 text-[12px]",
  md: "h-[46px] px-5 text-[14px] font-semibold",
  lg: "h-[52px] px-6 text-[15px] font-bold",
};

const variantStyles: Record<Variant, string> = {
  primary: `bg-[${zed.secondary}] text-white hover:opacity-90 disabled:bg-[${zed.secondary}] disabled:opacity-50`,
  secondary: `bg-[${zed.primary}] text-white hover:opacity-90 disabled:bg-[${zed.primary}] disabled:opacity-50`,
  outline: `border border-[${zed.edge}] bg-[${zed.card}] text-[${zed.heading}] hover:bg-[${zed.milkWhite}] hover:border-[${zed.primary}] disabled:opacity-50`,
  ghost: `bg-transparent text-[${zed.heading}]/80 hover:bg-[${zed.milkWhite}] disabled:opacity-50`,
  danger: `border border-red-200 bg-white text-red-600 hover:bg-red-50 disabled:opacity-50`,
};

export const BrandButton = React.forwardRef<HTMLButtonElement, BrandButtonProps>(
  function BrandButton(
    { className, size = "md", variant = "primary", loading, fullWidth, disabled, children, ...props },
    ref,
  ) {
    return (
      <button
        type="button"
        ref={ref}
        disabled={disabled || loading}
        className={[
          "inline-flex items-center justify-center rounded-[12px] transition-all duration-200",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[2px] focus-visible:ring-[var(--zed-brand-primary,#6C2D5C)]",
          "active:scale-[0.98]",
          sizeStyles[size],
          variantStyles[variant],
          fullWidth ? "w-full" : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        {loading && (
          <svg
            className="mr-2 size-4 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {children}
      </button>
    );
  },
);

BrandButton.displayName = "BrandButton";
