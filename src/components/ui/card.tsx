"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// ============================================================================
// CONTEXT
// ============================================================================

type CardVariant = "critical" | "warning" | "good" | "needs_serious_help";

interface CardContextType {
  variant: CardVariant;
}

const CardContext = React.createContext<CardContextType | undefined>(undefined);

function useCardContext(): CardContextType {
  const context = React.useContext(CardContext);
  if (!context) {
    throw new Error("Card sub-components must be used within a Card component");
  }
  return context;
}

function CardProvider({
  variant,
  children,
}: {
  variant: CardVariant;
  children: React.ReactNode;
}) {
  return (
    <CardContext.Provider value={{ variant }}>{children}</CardContext.Provider>
  );
}

// ============================================================================
// ROOT COMPONENT
// ============================================================================

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "critical", children, ...props }, ref) => (
    <CardProvider variant={variant}>
      <div
        className={cn([
          "flex",
          "flex-col",
          "gap-3",
          "p-5",
          "w-full",
          "border",
          "border-border-primary",
          "bg-bg-surface",
          "rounded-none",
          className,
        ])}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    </CardProvider>
  )
);

Card.displayName = "Card";

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => {
    const { variant } = useCardContext();

    const dotColorClass = {
      critical: "bg-accent-red",
      warning: "bg-accent-amber",
      good: "bg-accent-green",
      needs_serious_help: "bg-accent-red",
    }[variant];

    const labelColorClass = {
      critical: "text-accent-red",
      warning: "text-accent-amber",
      good: "text-accent-green",
      needs_serious_help: "text-accent-red",
    }[variant];

    return (
      <div
        className={cn(["flex", "items-center", "gap-2", className])}
        ref={ref}
        {...props}
      >
        <div
          className={cn([
            "h-2",
            "w-2",
            "rounded-full",
            "shrink-0",
            dotColorClass,
          ])}
        />
        <span
          className={cn([
            "font-mono",
            "text-xs",
            "font-semibold",
            labelColorClass,
          ])}
        >
          {variant}
        </span>
      </div>
    );
  }
);

CardHeader.displayName = "CardHeader";

interface CardTitleProps extends React.HTMLAttributes<HTMLDivElement> {}

const CardTitle = React.forwardRef<HTMLDivElement, CardTitleProps>(
  ({ className, ...props }, ref) => (
    <div
      className={cn([
        "font-mono",
        "text-sm",
        "font-bold",
        "text-text-primary",
        className,
      ])}
      ref={ref}
      {...props}
    />
  )
);

CardTitle.displayName = "CardTitle";

interface CardDescriptionProps extends React.HTMLAttributes<HTMLDivElement> {}

const CardDescription = React.forwardRef<HTMLDivElement, CardDescriptionProps>(
  ({ className, ...props }, ref) => (
    <div
      className={cn([
        "font-mono",
        "text-xs",
        "text-text-secondary",
        "leading-relaxed",
        className,
      ])}
      ref={ref}
      {...props}
    />
  )
);

CardDescription.displayName = "CardDescription";

// ============================================================================
// EXPORTS
// ============================================================================

export { Card, CardDescription, CardHeader, CardTitle };
