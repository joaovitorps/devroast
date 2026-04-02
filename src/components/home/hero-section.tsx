"use client";

import * as React from "react";
import {
  CommentText,
  CommentTextContent,
  CommentTextPrefix,
} from "@/components/ui/comment-text";
import { cn } from "@/lib/utils";

interface HeroSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  onCodeChange?: (code: string) => void;
}

const HeroSection = React.forwardRef<HTMLDivElement, HeroSectionProps>(
  ({ className, onCodeChange, ...props }, ref) => {
    const [code, setCode] = React.useState("");

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newCode = e.target.value;
      setCode(newCode);
      onCodeChange?.(newCode);
    };

    return (
      <div
        ref={ref}
        className={cn(
          ["w-full", "flex", "flex-col", "items-center", "gap-8"],
          className
        )}
        {...props}
      >
        {/* Title Section */}
        <div className={cn(["flex", "flex-col", "items-center", "gap-3"])}>
          <div className={cn(["flex", "items-center", "gap-3"])}>
            <span
              className={cn([
                "font-mono",
                "text-3xl",
                "font-bold",
                "text-accent-green",
              ])}
            >
              $
            </span>
            <h1
              className={cn([
                "font-mono",
                "text-3xl",
                "font-bold",
                "text-text-primary",
              ])}
            >
              paste your code. get roasted.
            </h1>
          </div>
          <CommentText size="sm">
            <CommentTextPrefix />
            <CommentTextContent>
              drop your code below and we&apos;ll rate it — brutally honest or
              full roast mode
            </CommentTextContent>
          </CommentText>
        </div>

        {/* Code Editor Block */}
        <div
          className={cn([
            "w-full",
            "max-w-3xl",
            "rounded-none",
            "border",
            "border-border-primary",
            "bg-bg-input",
            "overflow-hidden",
            "shadow-lg",
            "transition-all",
            "duration-300",
            "hover:border-border-focus",
            "focus-within:border-border-focus",
          ])}
        >
          {/* Window Header */}
          <div
            className={cn([
              "flex",
              "items-center",
              "h-10",
              "px-4",
              "bg-bg-surface",
              "border-b",
              "border-border-primary",
            ])}
          >
            <div className={cn(["flex", "gap-2"])}>
              <div
                className={cn([
                  "w-3",
                  "h-3",
                  "rounded-full",
                  "bg-accent-red",
                  "transition-opacity",
                  "duration-200",
                  "hover:opacity-80",
                ])}
              />
              <div
                className={cn([
                  "w-3",
                  "h-3",
                  "rounded-full",
                  "bg-accent-amber",
                  "transition-opacity",
                  "duration-200",
                  "hover:opacity-80",
                ])}
              />
              <div
                className={cn([
                  "w-3",
                  "h-3",
                  "rounded-full",
                  "bg-accent-green",
                  "transition-opacity",
                  "duration-200",
                  "hover:opacity-80",
                ])}
              />
            </div>
          </div>

          {/* Code Textarea */}
          <textarea
            value={code}
            onChange={handleChange}
            placeholder="paste your code here..."
            className={cn([
              "w-full",
              "h-80",
              "px-4",
              "py-4",
              "font-mono",
              "text-sm",
              "text-text-primary",
              "bg-bg-input",
              "border-none",
              "outline-none",
              "resize-none",
              "placeholder-text-tertiary",
              "focus:ring-0",
            ])}
          />
        </div>
      </div>
    );
  }
);

HeroSection.displayName = "HeroSection";

export { HeroSection };
