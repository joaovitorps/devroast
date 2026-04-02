"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface StatsBarProps extends React.HTMLAttributes<HTMLDivElement> {
  totalRoasted?: number;
  avgScore?: number;
}

const StatsBar = React.forwardRef<HTMLDivElement, StatsBarProps>(
  ({ className, totalRoasted = 2847, avgScore = 4.2, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          [
            "flex",
            "items-center",
            "justify-center",
            "gap-6",
            "text-text-tertiary",
            "font-mono",
            "text-xs",
            "animate-fade-in",
            "transition-opacity",
            "duration-500",
          ],
          className
        )}
        {...props}
      >
        <span
          className={cn([
            "hover:text-text-secondary",
            "transition-colors",
            "duration-200",
          ])}
         >
           {totalRoasted.toLocaleString('en-US')} codes roasted
         </span>
        <span className={cn(["text-border-primary"])}>·</span>
        <span
          className={cn([
            "hover:text-text-secondary",
            "transition-colors",
            "duration-200",
          ])}
        >
          avg score: {avgScore}/10
        </span>
      </div>
    );
  }
);

StatsBar.displayName = "StatsBar";

export { StatsBar };
