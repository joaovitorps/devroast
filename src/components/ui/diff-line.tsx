"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

// ============================================================================
// CONTEXT
// ============================================================================

type DiffLineType = "added" | "removed" | "context";

interface DiffLineContextType {
  type: DiffLineType;
}

const DiffLineContext = React.createContext<DiffLineContextType | undefined>(
  undefined
);

function useDiffLineContext(): DiffLineContextType {
  const context = React.useContext(DiffLineContext);
  if (!context) {
    throw new Error(
      "DiffLine sub-components must be used within a DiffLine component"
    );
  }
  return context;
}

function DiffLineProvider({
  type,
  children,
}: {
  type: DiffLineType;
  children: React.ReactNode;
}) {
  return (
    <DiffLineContext.Provider value={{ type }}>
      {children}
    </DiffLineContext.Provider>
  );
}

// ============================================================================
// ROOT COMPONENT
// ============================================================================

const diffLineVariants = cva(
  ["flex", "gap-2", "font-mono", "text-sm", "px-4", "py-2", "w-full"],
  {
    variants: {
      type: {
        added: ["bg-color-success-dark"],
        removed: ["bg-color-error-dark"],
        context: ["bg-transparent"],
      },
    },
    defaultVariants: {
      type: "context",
    },
  }
);

interface DiffLineProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof diffLineVariants> {}

const DiffLine = React.forwardRef<HTMLDivElement, DiffLineProps>(
  ({ className, type = "context", children, ...props }, ref) => {
    const typeValue = type as DiffLineType;

    const bgColor = {
      added: "bg-[#0A1A0F]",
      removed: "bg-[#1A0A0A]",
      context: "bg-transparent",
    }[typeValue];

    return (
      <DiffLineProvider type={typeValue}>
        <div
          className={cn([
            "flex",
            "gap-2",
            "font-mono",
            "text-sm",
            "px-4",
            "py-2",
            "w-full",
            bgColor,
            className,
          ])}
          ref={ref}
          {...props}
        >
          {children}
        </div>
      </DiffLineProvider>
    );
  }
);

DiffLine.displayName = "DiffLine";

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

interface DiffLinePrefixProps extends React.HTMLAttributes<HTMLSpanElement> {}

const DiffLinePrefix = React.forwardRef<
  HTMLSpanElement,
  DiffLinePrefixProps
>(({ className, ...props }, ref) => {
  const { type } = useDiffLineContext();

  const prefixColor = {
    added: "text-accent-green",
    removed: "text-accent-red",
    context: "text-text-tertiary",
  }[type];

  const prefix = {
    added: "+",
    removed: "-",
    context: " ",
  }[type];

  return (
    <span
      className={cn([prefixColor, className])}
      ref={ref}
      {...props}
    >
      {prefix}
    </span>
  );
});

DiffLinePrefix.displayName = "DiffLinePrefix";

interface DiffLineCodeProps extends React.HTMLAttributes<HTMLSpanElement> {}

const DiffLineCode = React.forwardRef<HTMLSpanElement, DiffLineCodeProps>(
  ({ className, children, ...props }, ref) => {
    const { type } = useDiffLineContext();

    const textColor = {
      added: "text-text-primary",
      removed: "text-text-secondary",
      context: "text-text-secondary",
    }[type];

    return (
      <span
        className={cn([textColor, className])}
        ref={ref}
        {...props}
      >
        {children}
      </span>
    );
  }
);

DiffLineCode.displayName = "DiffLineCode";

// ============================================================================
// EXPORTS
// ============================================================================

export { DiffLine, DiffLinePrefix, DiffLineCode };
