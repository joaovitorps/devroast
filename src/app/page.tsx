"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { HeroSection } from "@/components/home/hero-section";
import { ActionsBar } from "@/components/home/actions-bar";
import { StatsBar } from "@/components/home/stats-bar";
import { LeaderboardPreview } from "@/components/home/leaderboard-preview";

export default function HomePage() {
  const [code, setCode] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [roastMode, setRoastMode] = React.useState(false);

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
  };

  const handleClear = () => {
    setCode("");
  };

  const handleRoast = () => {
    if (!code.trim()) return;

    setIsLoading(true);
    // Simulate roast processing
    setTimeout(() => {
      setIsLoading(false);
      // TODO: Navigate to results page with code analysis
      console.log("Roasting code:", code, "Roast Mode:", roastMode);
    }, 1500);
  };

  const handleRoastModeChange = (enabled: boolean) => {
    setRoastMode(enabled);
  };

  return (
    <div className={cn(["w-full", "min-h-screen", "bg-bg-page"])}>
      {/* Main Content */}
      <div
        className={cn([
          "max-w-full",
          "mx-auto",
          "px-10",
          "py-12",
          "flex",
          "flex-col",
          "items-center",
          "gap-12",
          "animate-fade-in",
        ])}
      >
        {/* Hero Section */}
        <HeroSection onCodeChange={handleCodeChange} />

        {/* Actions Bar */}
        <ActionsBar
          onRoast={handleRoast}
          isLoading={isLoading}
          roastMode={roastMode}
          onRoastModeChange={handleRoastModeChange}
          disabled={!code.trim()}
        />

        {/* Stats Bar */}
        <StatsBar totalRoasted={2847} avgScore={4.2} />

        {/* Spacer */}
        <div className={cn(["h-8"])} />

        {/* Leaderboard Preview */}
        <LeaderboardPreview />

        {/* Bottom Padding */}
        <div className={cn(["h-8"])} />
      </div>
    </div>
  );
}
