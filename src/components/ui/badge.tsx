"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

// ============================================================================
// CONTEXT
// ============================================================================

type BadgeVariant = "critical" | "warning" | "good" | "needs_serious_help";

interface BadgeContextType {
  variant: BadgeVariant;
}

const BadgeContext = React.createContext<BadgeContextType | undefined>(
  undefined
);

function useBadgeContext(): BadgeContextType {
  const context = React.useContext(BadgeContext);
  if (!context) {
    throw new Error(
      "Badge sub-components must be used within a Badge component"
    );
  }
  return context;
}

function BadgeProvider({
  variant,
  children,
}: {
  variant: BadgeVariant;
  children: React.ReactNode;
}) {
  return (
    <BadgeContext.Provider value={{ variant }}>
      {children}
    </BadgeContext.Provider>
  );
}

// ============================================================================
// ROOT COMPONENT
// ============================================================================

const badgeVariants = cva(
  [
    "inline-flex",
    "items-center",
    "gap-2",
    "font-mono",
    "text-sm",
    "px-3",
    "py-1.5",
  ],
  {
    variants: {
      variant: {
        critical: ["text-accent-red"],
        warning: ["text-accent-amber"],
        good: ["text-accent-green"],
        needs_serious_help: ["text-accent-red"],
      },
    },
    defaultVariants: {
      variant: "good",
    },
  }
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "good", children, ...props }, ref) => (
    <BadgeProvider variant={variant as BadgeVariant}>
      <div
        className={cn(badgeVariants({ variant, className }))}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    </BadgeProvider>
  )
);

Badge.displayName = "Badge";

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

interface BadgeDotProps extends React.HTMLAttributes<HTMLDivElement> {}

const BadgeDot = React.forwardRef<HTMLDivElement, BadgeDotProps>(
  ({ className, ...props }, ref) => {
    const { variant } = useBadgeContext();

    const dotColorClass = {
      critical: "bg-accent-red",
      warning: "bg-accent-amber",
      good: "bg-accent-green",
      needs_serious_help: "bg-accent-red",
    }[variant];

    return (
      <div
        className={cn([
          "h-2",
          "w-2",
          "rounded-full",
          "shrink-0",
          dotColorClass,
          className,
        ])}
        ref={ref}
        {...props}
      />
    );
  }
);

BadgeDot.displayName = "BadgeDot";

interface BadgeContentProps extends React.HTMLAttributes<HTMLSpanElement> {}

const BadgeContent = React.forwardRef<HTMLSpanElement, BadgeContentProps>(
  ({ className, ...props }, ref) => (
    <span
      className={cn(["font-mono", "text-sm", className])}
      ref={ref}
      {...props}
    />
  )
);

BadgeContent.displayName = "BadgeContent";

// ============================================================================
// EXPORTS
// ============================================================================

export { Badge, BadgeDot, BadgeContent };
