"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// ============================================================================
// CONTEXT
// ============================================================================

type CommentTextSize = "xs" | "sm" | "base";

interface CommentTextContextType {
  size: CommentTextSize;
}

const CommentTextContext = React.createContext<
  CommentTextContextType | undefined
>(undefined);

function useCommentTextContext(): CommentTextContextType {
  const context = React.useContext(CommentTextContext);
  if (!context) {
    throw new Error(
      "CommentText sub-components must be used within a CommentText component"
    );
  }
  return context;
}

// ============================================================================
// ROOT COMPONENT
// ============================================================================

interface CommentTextProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: CommentTextSize;
}

const CommentText = React.forwardRef<HTMLDivElement, CommentTextProps>(
  ({ className, size = "base", children, ...props }, ref) => (
    <CommentTextContext.Provider value={{ size }}>
      <div
        ref={ref}
        className={cn([
          "flex",
          "items-center",
          "gap-1",
          "font-mono",
          size === "xs" ? "text-xs" : size === "sm" ? "text-sm" : "text-base",
          "text-text-tertiary",
          className,
        ])}
        {...props}
      >
        {children}
      </div>
    </CommentTextContext.Provider>
  )
);

CommentText.displayName = "CommentText";

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

interface CommentTextPrefixProps
  extends React.HTMLAttributes<HTMLSpanElement> {}

const CommentTextPrefix = React.forwardRef<
  HTMLSpanElement,
  CommentTextPrefixProps
>(({ className, ...props }, ref) => (
  <span className={cn(["shrink-0", className])} ref={ref} {...props}>
    {"// "}
  </span>
));

CommentTextPrefix.displayName = "CommentTextPrefix";

interface CommentTextContentProps
  extends React.HTMLAttributes<HTMLSpanElement> {}

const CommentTextContent = React.forwardRef<
  HTMLSpanElement,
  CommentTextContentProps
>(({ className, ...props }, ref) => (
  <span className={cn([className])} ref={ref} {...props} />
));

CommentTextContent.displayName = "CommentTextContent";

// ============================================================================
// EXPORTS
// ============================================================================

export { CommentText, CommentTextPrefix, CommentTextContent };
