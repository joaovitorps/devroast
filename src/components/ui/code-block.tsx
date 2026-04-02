import * as React from "react";

import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  lineStart?: number;
  fileName?: string;
  className?: string;
}

const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  (
    {
      code,
      language = "typescript",
      lineStart = 1,
      fileName = "code.ts",
      className,
    },
    ref
  ) => {
    const lines = code.split("\n");
    const lineNumbers = Array.from(
      { length: lines.length },
      (_, i) => lineStart + i
    );

    return (
      <div
        ref={ref}
        className={cn([
          "border",
          "border-border-primary",
          "bg-bg-input",
          "rounded-none",
          className,
        ])}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 h-10 border-b border-border-primary">
          <div className="flex items-center gap-3">
            {/* Window dots */}
            <div className="h-2.5 w-2.5 rounded-full bg-accent-red" />
            <div className="h-2.5 w-2.5 rounded-full bg-accent-amber" />
            <div className="h-2.5 w-2.5 rounded-full bg-accent-green" />
          </div>
          {/* Filename */}
          <span className="text-xs font-mono text-text-tertiary">
            {fileName}
          </span>
          <div className="flex-1" />
        </div>

        {/* Body */}
        <div className="flex">
          {/* Line Numbers */}
          <div className="flex flex-col gap-1.5 bg-bg-surface border-r border-border-primary px-2.5 py-3 text-right text-text-tertiary text-xs font-mono min-w-10">
            {lineNumbers.map(num => (
              <div key={num}>{num}</div>
            ))}
          </div>

          {/* Code Lines */}
          <div className="flex flex-col gap-1.5 flex-1 px-3 py-3">
            {lines.map((line, index) => {
              const lineNum = lineStart + index;
              return (
                <div
                  key={`code-line-${lineNum}`}
                  className="font-mono text-sm text-text-secondary"
                >
                  {line || " "}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }
);

CodeBlock.displayName = "CodeBlock";

export { CodeBlock };
