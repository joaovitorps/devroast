"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  TableRow,
  TableRowRank,
  TableRowScore,
  TableRowCode,
  TableRowLanguage,
} from "@/components/ui/table-row";
import { CommentText, CommentTextPrefix, CommentTextContent } from "@/components/ui/comment-text";

export interface LeaderboardEntry {
  rank: string;
  score: number;
  code: string;
  language: string;
  scoreColor: "accent-red" | "accent-amber" | "accent-green";
}

interface LeaderboardPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  entries?: LeaderboardEntry[];
  title?: string;
  subtitle?: string;
}

const MOCK_ENTRIES: LeaderboardEntry[] = [
  {
    rank: "1",
    score: 1.2,
    code: "var x = 5; var y = 10; console.log(x + y);",
    language: "javascript",
    scoreColor: "accent-red",
  },
  {
    rank: "2",
    score: 2.1,
    code: "for(let i=0;i<arr.length;i++) { process(arr[i]); }",
    language: "javascript",
    scoreColor: "accent-red",
  },
  {
    rank: "3",
    score: 3.8,
    code: "const obj = {a:1, b:2, c:3}; return obj;",
    language: "typescript",
    scoreColor: "accent-amber",
  },
  {
    rank: "4",
    score: 4.5,
    code: "function test(): void { if(x) { return 1; } }",
    language: "typescript",
    scoreColor: "accent-amber",
  },
  {
    rank: "5",
    score: 6.2,
    code: "def calculate(a, b): return a + b if a > b else b",
    language: "python",
    scoreColor: "accent-green",
  },
];

const LeaderboardPreview = React.forwardRef<
  HTMLDivElement,
  LeaderboardPreviewProps
>(
  (
    {
      className,
      entries = MOCK_ENTRIES,
      title = "shame leaderboard",
      subtitle = "the worst code on the internet, ranked by shame",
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
            "max-w-5xl",
            "flex",
            "flex-col",
            "gap-6",
            "animate-slide-up",
            "transition-all",
            "duration-500",
          ],
          className,
        )}
        {...props}
      >
        {/* Header */}
        <div
          className={cn(["flex", "flex-col", "items-start", "gap-3", "w-full"])}
        >
          <div
            className={cn([
              "flex",
              "items-center",
              "justify-between",
              "w-full",
            ])}
          >
              <div className={cn(["flex", "items-center", "gap-2"])}>
                <span
                  className={cn(["font-mono", "text-base", "text-accent-green"])}
                >
                  {"// "}
                </span>
               <h2
                 className={cn([
                   "font-mono",
                   "text-xl",
                   "font-bold",
                   "text-text-primary",
                 ])}
               >
                 {title}
               </h2>
             </div>
             <button
               type="button"
               className={cn([
                 "font-mono",
                 "text-xs",
                 "text-text-secondary",
                 "border",
                 "border-border-primary",
                 "bg-transparent",
                 "px-3",
                 "py-1.5",
                 "cursor-pointer",
                 "transition-colors",
                 "duration-200",
                 "hover:text-text-primary",
                 "hover:border-border-focus",
                 "active:text-text-primary",
               ])}
             >
               $ view_all {">>"}
             </button>
          </div>
           <CommentText size="sm">
             <CommentTextPrefix />
             <CommentTextContent>{subtitle}</CommentTextContent>
           </CommentText>
        </div>

        {/* Leaderboard Table */}
        <div
          className={cn([
            "w-full",
            "border",
            "border-border-primary",
            "rounded-none",
            "overflow-hidden",
            "transition-all",
            "duration-300",
            "hover:shadow-lg",
            "hover:border-border-focus",
          ])}
        >
          {/* Table Header Row */}
          <div
            className={cn([
              "flex",
              "items-center",
              "px-4",
              "py-4",
              "bg-bg-surface",
              "border-b",
              "border-border-primary",
              "font-mono",
              "text-xs",
              "text-text-secondary",
              "font-bold",
            ])}
          >
            <div className={cn(["w-12", "text-center"])}>#</div>
            <div className={cn(["w-16", "text-center"])}>score</div>
            <div className={cn(["flex-1", "text-left"])}>code</div>
            <div className={cn(["w-24", "text-center"])}>lang</div>
          </div>

           {entries.map((entry) => (
             <div
               key={entry.rank}
               className={cn([
                 "transition-all",
                 "duration-200",
                 "hover:bg-bg-surface",
                 "hover:translate-x-2",
               ])}
             >
               <TableRow scoreColor={entry.scoreColor}>
                 <TableRowRank>{entry.rank}</TableRowRank>
                 <TableRowScore>{entry.score}</TableRowScore>
                 <TableRowCode>{entry.code}</TableRowCode>
                 <TableRowLanguage>{entry.language}</TableRowLanguage>
               </TableRow>
             </div>
           ))}
        </div>

        {/* Footer Link */}
        <button
          type="button"
          className={cn([
            "flex",
            "items-center",
            "justify-center",
            "py-4",
            "text-text-tertiary",
            "font-mono",
            "text-xs",
            "transition-colors",
            "duration-200",
            "hover:text-text-secondary",
            "hover:cursor-pointer",
            "active:text-text-primary",
            "bg-transparent",
            "border-none",
            "p-0",
            "w-full",
          ])}
        >
          <span>showing top 3 of 2,847 · view full leaderboard {">>"}</span>
        </button>
      </div>
    );
  },
);

LeaderboardPreview.displayName = "LeaderboardPreview";

export { LeaderboardPreview };
