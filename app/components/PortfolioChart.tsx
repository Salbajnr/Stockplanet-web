"use client";

import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

type TimeRange = "1D" | "1W" | "1M" | "1Y";

// Mock data for different time ranges
const mockChartData = {
  "1D": [
    { time: "00:00", value: 24200 },
    { time: "04:00", value: 24350 },
    { time: "08:00", value: 24100 },
    { time: "12:00", value: 24450 },
    { time: "16:00", value: 24280 },
    { time: "20:00", value: 24582.50 },
  ],
  "1W": [
    { time: "Mon", value: 24100 },
    { time: "Tue", value: 24280 },
    { time: "Wed", value: 24050 },
    { time: "Thu", value: 24400 },
    { time: "Fri", value: 24350 },
    { time: "Sat", value: 24520 },
    { time: "Sun", value: 24582.50 },
  ],
  "1M": [
    { time: "Week 1", value: 23200 },
    { time: "Week 2", value: 23650 },
    { time: "Week 3", value: 24100 },
    { time: "Week 4", value: 24582.50 },
  ],
  "1Y": [
    { time: "Jan", value: 20000 },
    { time: "Feb", value: 20800 },
    { time: "Mar", value: 21500 },
    { time: "Apr", value: 22100 },
    { time: "May", value: 22800 },
    { time: "Jun", value: 23400 },
    { time: "Jul", value: 23900 },
    { time: "Aug", value: 24100 },
    { time: "Sep", value: 24300 },
    { time: "Oct", value: 24500 },
    { time: "Nov", value: 24450 },
    { time: "Dec", value: 24582.50 },
  ],
};

interface PortfolioChartProps {
  activeRange?: TimeRange;
  onRangeChange?: (range: TimeRange) => void;
}

export default function PortfolioChart({
  activeRange = "1W",
  onRangeChange,
}: PortfolioChartProps) {
  const [selectedRange, setSelectedRange] = useState<TimeRange>(activeRange);

  const handleRangeChange = (range: TimeRange) => {
    setSelectedRange(range);
    onRangeChange?.(range);
  };

  const chartData = mockChartData[selectedRange];
  const minValue = Math.min(...chartData.map((d) => d.value));
  const maxValue = Math.max(...chartData.map((d) => d.value));

  return (
    <Card className="border-none shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Portfolio Performance</CardTitle>
          
          {/* Time Range Selectors */}
          <div className="flex gap-2">
            {(["1D", "1W", "1M", "1Y"] as const).map((range) => (
              <button
                key={range}
                onClick={() => handleRangeChange(range)}
                className={`px-3 py-1.5 rounded-lg font-medium text-sm transition-all duration-200 ${
                  selectedRange === range
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis
                dataKey="time"
                stroke="#9ca3af"
                style={{ fontSize: "12px" }}
                tick={{ fill: "#9ca3af" }}
              />
              <YAxis
                stroke="#9ca3af"
                style={{ fontSize: "12px" }}
                tick={{ fill: "#9ca3af" }}
                domain={[minValue * 0.99, maxValue * 1.01]}
                width={60}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                }}
                formatter={(value) => [
                  `$${Number(value).toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}`,
                  "Balance",
                ]}
                labelStyle={{ color: "#000" }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#3b82f6"
                dot={false}
                strokeWidth={3}
                isAnimationActive={true}
                animationDuration={300}
                fill="url(#colorValue)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Chart Meta Info */}
        <div className="mt-6 pt-4 border-t border-border flex justify-between text-sm">
          <div>
            <p className="text-muted-foreground text-xs">HIGH</p>
            <p className="font-semibold">${maxValue.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}</p>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground text-xs">PERIOD</p>
            <p className="font-semibold">{selectedRange}</p>
          </div>
          <div className="text-right">
            <p className="text-muted-foreground text-xs">LOW</p>
            <p className="font-semibold">${minValue.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
