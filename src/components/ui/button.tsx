"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex",
    "items-center",
    "justify-center",
    "font-mono",
    "font-medium",
    "transition-colors",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-accent-green",
    "focus-visible:ring-offset-2",
    "focus-visible:ring-offset-bg-page",
    "disabled:opacity-50",
    "disabled:cursor-not-allowed",
    "enabled:hover:cursor-pointer",
  ],
  {
    variants: {
       variant: {
        primary: [
          "bg-accent-green",
          "text-black",
          "enabled:hover:bg-emerald-600",
          "enabled:active:bg-emerald-700",
          "dark:bg-accent-green",
          "dark:text-black",
          "dark:enabled:hover:bg-emerald-600",
          "dark:enabled:active:bg-emerald-700",
        ],
        secondary: [
          "border",
          "border-border-primary",
          "bg-transparent",
          "text-text-primary",
          "enabled:hover:bg-bg-elevated",
          "enabled:active:bg-bg-surface",
          "dark:border-border-primary",
          "dark:text-text-primary",
          "dark:enabled:hover:bg-bg-elevated",
          "dark:enabled:active:bg-bg-surface",
        ],
        link: [
          "border",
          "border-border-primary",
          "bg-transparent",
          "text-text-secondary",
          "enabled:hover:text-text-primary",
          "enabled:active:text-text-primary",
          "dark:border-border-primary",
          "dark:text-text-secondary",
          "dark:enabled:hover:text-text-primary",
          "dark:enabled:active:text-text-primary",
        ],
      },
      size: {
        sm: ["text-xs", "px-3", "py-2", "h-9"],
        default: ["text-sm", "px-6", "py-2.5", "h-10"],
        md: ["text-base", "px-6", "py-3", "h-12"],
        lg: ["text-lg", "px-8", "py-3", "h-14"],
      },
      fullWidth: {
        true: ["w-full"],
        false: [],
      },
    },
    compoundVariants: [
      {
        size: "default",
        class: ["px-4", "py-[10px]", "h-auto", "min-h-10"],
      },
    ],
    defaultVariants: {
      variant: "primary",
      size: "default",
      fullWidth: false,
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, fullWidth, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, fullWidth, className }))}
      ref={ref}
      {...props}
    />
  )
);

Button.displayName = "Button";

export { Button };
