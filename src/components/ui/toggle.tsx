"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ToggleProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  className?: string;
}

const Toggle = React.forwardRef<HTMLDivElement, ToggleProps>(
  ({ checked = false, onChange, label, className }, ref) => {
    const [internalChecked, setInternalChecked] = React.useState(checked);

    const handleChange = (newChecked: boolean) => {
      setInternalChecked(newChecked);
      onChange?.(newChecked);
    };

    return (
      <div ref={ref} className={cn("flex", "items-center", "gap-3", className)}>
        <input
          type="checkbox"
          className="hidden"
          id={`toggle-${label}`}
          checked={internalChecked}
          onChange={e => handleChange(e.target.checked)}
        />
        <button
          type="button"
          onClick={() => handleChange(!internalChecked)}
           className={cn(
             "relative",
             "inline-flex",
             "h-5.5",
             "w-10",
             "shrink-0",
             "items-center",
             "rounded-full",
             "border-none",
             "cursor-pointer",
             "transition-colors",
             "focus-visible:outline-none",
             "focus-visible:ring-2",
             "focus-visible:ring-accent-green",
             "focus-visible:ring-offset-2",
             "focus-visible:ring-offset-bg-page",
             internalChecked ? "bg-accent-green" : "bg-border-primary"
           )}
          role="switch"
          aria-checked={internalChecked}
        >
          <span
            className={cn(
              "inline-block",
              "h-4",
              "w-4",
              "transform",
              "rounded-full",
              "bg-white",
              "shadow-sm",
              "transition-transform",
              internalChecked ? "translate-x-5" : "translate-x-1"
            )}
          />
        </button>
        {label && (
          <label
            htmlFor={`toggle-${label}`}
            className={cn([
              "font-mono",
              "text-sm",
              "cursor-pointer",
              "transition-colors",
              "duration-200",
              "enabled:hover:text-text-primary",
              internalChecked ? "text-accent-green" : "text-text-secondary"
            ])}
          >
            {label}
          </label>
        )}
      </div>
    );
  }
);

Toggle.displayName = "Toggle";

export { Toggle };
