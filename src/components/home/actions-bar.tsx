"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { CommentText, CommentTextPrefix, CommentTextContent } from "@/components/ui/comment-text";

interface ActionsBarProps extends React.HTMLAttributes<HTMLDivElement> {
  onRoast?: () => void;
  isLoading?: boolean;
  roastMode?: boolean;
  onRoastModeChange?: (enabled: boolean) => void;
  disabled?: boolean;
}

const ActionsBar = React.forwardRef<HTMLDivElement, ActionsBarProps>(
  (
    {
      className,
      onRoast,
      isLoading = false,
      roastMode = false,
      onRoastModeChange,
      disabled = true,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          [
            "w-full",
            "max-w-3xl",
            "flex",
            "items-center",
            "justify-between",
            "gap-4",
            "transition-opacity",
            "duration-300",
          ],
          className,
        )}
        {...props}
      >
        {/* Left Actions */}
         <div className={cn(["flex", "items-center", "gap-4"])}>
            <div className={cn(["flex", "items-center", "gap-2"])}>
              <Toggle
                checked={roastMode}
                onChange={onRoastModeChange}
                label="roast mode"
              />
              <CommentText size="xs">
                <CommentTextPrefix />
                <CommentTextContent>maximum sarcasm enabled</CommentTextContent>
              </CommentText>
            </div>
         </div>

        {/* Right Actions */}
        <div className={cn(["flex", "items-center", "gap-3"])}>
          <Button
            variant="primary"
            size="default"
            onClick={onRoast}
            disabled={disabled || isLoading}
          >
            {isLoading ? "roasting..." : "$ roast_my_code"}
          </Button>
        </div>
      </div>
    );
  },
);

ActionsBar.displayName = "ActionsBar";

export { ActionsBar };
