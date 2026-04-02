"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ScoreRingProps {
  score: number;
  max?: number;
  className?: string;
}

const ScoreRing = React.forwardRef<HTMLDivElement, ScoreRingProps>(
  ({ score, max = 10, className }, ref) => {
    const percentage = (score / max) * 100;
    // Scale to 0-35% for the gradient visibility (matching Pencil design)
    const gradientPercentage = Math.min((percentage / 100) * 35, 35);

    return (
      <div
        ref={ref}
        className={cn(["relative", "h-45", "w-45", "shrink-0"], className)}
      >
        {/* SVG Ring */}
        <svg
          viewBox="0 0 180 180"
          className="absolute inset-0 h-full w-full"
          aria-label={`Score: ${score} out of ${max}`}
        >
          {/* Outer ring */}
          <circle
            cx="90"
            cy="90"
            r="86"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className={cn(["text-border-primary"])}
          />

          {/* Gradient arc */}
          <defs>
            <linearGradient
              id="scoreGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>

          <circle
            cx="90"
            cy="90"
            r="86"
            fill="none"
            stroke="url(#scoreGradient)"
            strokeWidth="4"
            strokeDasharray={`${(2 * Math.PI * 86 * gradientPercentage) / 100} ${2 * Math.PI * 86}`}
            strokeDashoffset={`${-(2 * Math.PI * 86 * 25) / 100}`}
            strokeLinecap="round"
            className={cn(["rotate-90"])}
            style={{
              transform: "rotate(-90deg)",
              transformOrigin: "90px 90px",
            }}
          />
        </svg>

        {/* Center text */}
        <div
          className={cn([
            "absolute",
            "inset-0",
            "flex",
            "flex-col",
            "items-center",
            "justify-center",
          ])}
        >
          <span
            className={cn([
              "font-mono",
              "text-5xl",
              "font-bold",
              "text-text-primary",
            ])}
          >
            {score.toFixed(1)}
          </span>
          <span className={cn(["font-mono", "text-xs", "text-text-tertiary"])}>
            /{max}
          </span>
        </div>
      </div>
    );
  }
);

ScoreRing.displayName = "ScoreRing";

export { ScoreRing };
