"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const Navbar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <nav
      ref={ref}
      className={cn(
        [
          "flex",
          "items-center",
          "justify-between",
          "w-full",
          "h-14",
          "px-10",
          "bg-bg-page",
          "border-b",
          "border-border-primary",
          "sticky",
          "top-0",
          "z-50",
        ],
        className
      )}
      {...props}
    >
      {/* Logo */}
      <div className={cn(["flex", "items-center", "gap-2"])}>
        <span
          className={cn([
            "font-mono",
            "text-lg",
            "font-bold",
            "text-accent-green",
          ])}
        >
          &gt;
        </span>
        <span
          className={cn([
            "font-mono",
            "text-base",
            "font-medium",
            "text-text-primary",
          ])}
        >
          devroast
        </span>
      </div>

       {/* Navigation Links */}
       <div className={cn(["flex", "items-center", "gap-6"])}>
         <button
           type="button"
           className={cn([
             "font-mono",
             "text-xs",
             "text-text-secondary",
             "border-none",
             "bg-transparent",
             "cursor-pointer",
             "transition-colors",
             "duration-200",
             "hover:text-text-primary",
             "hover:cursor-pointer",
             "active:text-text-primary",
           ])}
         >
           leaderboard
         </button>
       </div>
    </nav>
  );
});

Navbar.displayName = "Navbar";

export { Navbar };
