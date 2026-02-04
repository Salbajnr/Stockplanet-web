"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface PortfolioOverviewCardProps {
  balance?: number;
  currency?: string;
  dailyChange?: number;
  isPositive?: boolean;
}

export default function PortfolioOverviewCard({
  balance = 24582.50,
  currency = "USD",
  dailyChange = 2.5,
  isPositive = true,
}: PortfolioOverviewCardProps) {
  const PerformanceIcon = isPositive ? TrendingUp : TrendingDown;
  const performanceColor = isPositive ? "text-emerald-400" : "text-red-400";
  const performanceBg = isPositive ? "bg-emerald-500/10" : "bg-red-500/10";

  return (
    <Card className="border-none shadow-lg bg-gradient-to-br from-primary to-indigo-600 text-white overflow-hidden relative">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16" />

      <CardHeader className="pb-3 relative z-10">
        <CardTitle className="text-lg font-medium text-white/80">
          Portfolio Balance
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6 relative z-10">
        {/* Primary Visual Focus: Balance */}
        <div className="space-y-2">
          <div className="text-5xl font-bold font-display tracking-tight">
            <span className="text-lg align-super mr-2">{currency === "USD" ? "$" : "€"}</span>
            {balance.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </div>
        </div>

        {/* Daily Percentage Change */}
        <div className="flex items-center gap-3">
          <div
            className={`p-2.5 rounded-lg ${performanceBg}`}
          >
            <PerformanceIcon className={`w-5 h-5 ${performanceColor}`} />
          </div>
          <div>
            <p className="text-white/70 text-sm">Daily Change</p>
            <p className={`text-lg font-semibold ${performanceColor}`}>
              {isPositive ? "+" : ""}{dailyChange.toFixed(1)}%
            </p>
          </div>
        </div>

        {/* Subtle Performance Indicator Bar */}
        <div className="flex items-center gap-2 pt-2">
          <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isPositive
                  ? "bg-gradient-to-r from-emerald-400 to-emerald-300"
                  : "bg-gradient-to-r from-red-400 to-red-300"
              }`}
              style={{
                width: `${Math.min(Math.abs(dailyChange) * 10, 100)}%`,
              }}
            />
          </div>
          <span className="text-xs text-white/60">
            {isPositive ? "📈" : "📉"}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
