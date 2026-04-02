"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// ============================================================================
// CONTEXT
// ============================================================================

type ScoreColor = "accent-red" | "accent-amber" | "accent-green";

interface TableRowContextType {
  scoreColor: ScoreColor;
}

const TableRowContext = React.createContext<TableRowContextType | undefined>(
  undefined
);

function useTableRowContext(): TableRowContextType {
  const context = React.useContext(TableRowContext);
  if (!context) {
    throw new Error(
      "TableRow sub-components must be used within a TableRow component"
    );
  }
  return context;
}

// ============================================================================
// ROOT COMPONENT
// ============================================================================

interface TableRowProps extends React.HTMLAttributes<HTMLDivElement> {
  scoreColor?: ScoreColor;
}

const TableRow = React.forwardRef<HTMLDivElement, TableRowProps>(
  ({ className, scoreColor = "accent-red", children, ...props }, ref) => (
    <TableRowContext.Provider value={{ scoreColor }}>
      <div
        className={cn([
          "flex",
          "gap-6",
          "px-5",
          "py-4",
          "w-full",
          "border-b",
          "border-border-primary",
          "font-mono",
          "text-sm",
          className,
        ])}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    </TableRowContext.Provider>
  )
);

TableRow.displayName = "TableRow";

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

interface TableRowRankProps extends React.HTMLAttributes<HTMLDivElement> {}

const TableRowRank = React.forwardRef<HTMLDivElement, TableRowRankProps>(
  ({ className, children, ...props }, ref) => (
    <div
      className={cn(["w-10", "shrink-0", className])}
      ref={ref}
      {...props}
    >
      <span className={cn(["text-text-tertiary"])}>{children}</span>
    </div>
  )
);

TableRowRank.displayName = "TableRowRank";

interface TableRowScoreProps extends React.HTMLAttributes<HTMLDivElement> {}

const TableRowScore = React.forwardRef<HTMLDivElement, TableRowScoreProps>(
  ({ className, children, ...props }, ref) => {
    const { scoreColor } = useTableRowContext();

    const scoreColorClass = {
      "accent-red": "text-accent-red",
      "accent-amber": "text-accent-amber",
      "accent-green": "text-accent-green",
    }[scoreColor];

    return (
      <div
        className={cn(["w-15", "shrink-0", className])}
        ref={ref}
        {...props}
      >
        <span className={cn(["font-bold", scoreColorClass])}>
          {children}
        </span>
      </div>
    );
  }
);

TableRowScore.displayName = "TableRowScore";

interface TableRowCodeProps extends React.HTMLAttributes<HTMLDivElement> {}

const TableRowCode = React.forwardRef<HTMLDivElement, TableRowCodeProps>(
  ({ className, children, ...props }, ref) => (
    <div className={cn(["flex-1", "min-w-0", className])} ref={ref} {...props}>
      <span className="text-text-secondary truncate block">{children}</span>
    </div>
  )
);

TableRowCode.displayName = "TableRowCode";

interface TableRowLanguageProps extends React.HTMLAttributes<HTMLDivElement> {}

const TableRowLanguage = React.forwardRef<
  HTMLDivElement,
  TableRowLanguageProps
>(({ className, children, ...props }, ref) => (
  <div
    className={cn(["w-24", "shrink-0", "text-right", className])}
    ref={ref}
    {...props}
  >
    <span className={cn(["text-text-tertiary"])}>{children}</span>
  </div>
));

TableRowLanguage.displayName = "TableRowLanguage";

// ============================================================================
// EXPORTS
// ============================================================================

export { TableRow, TableRowRank, TableRowScore, TableRowCode, TableRowLanguage };
