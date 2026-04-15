"use client";
import React from 'react';
import { TrendingUp } from "lucide-react";
import { CartesianGrid, LabelList, Line, LineChart, ResponsiveContainer } from "recharts";
import { useTheme } from "next-themes";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface ChartDataEntry {
  browser: string;
  visitors: number;
  fill: string;
}

const dataMap: Record<string, ChartDataEntry[]> = {
  Reel: [
    { browser: "#InstaReels", visitors: 275, fill: "var(--color-chrome)" },
    { browser: "#Fitness", visitors: 200, fill: "var(--color-safari)" },
    { browser: "#BTS", visitors: 187, fill: "var(--color-firefox)" },
    { browser: "#Foodie", visitors: 173, fill: "var(--color-edge)" },
    { browser: "#Memes", visitors: 90, fill: "var(--color-other)" },
  ],
  Image: [
    { browser: "#Art", visitors: 220, fill: "var(--color-chrome)" },
    { browser: "#Photography", visitors: 180, fill: "var(--color-safari)" },
    { browser: "#Nature", visitors: 160, fill: "var(--color-firefox)" },
    { browser: "#Portrait", visitors: 130, fill: "var(--color-edge)" },
    { browser: "#Abstract", visitors: 95, fill: "var(--color-other)" },
  ],
  Carousel: [
    { browser: "#Fashion", visitors: 260, fill: "var(--color-chrome)" },
    { browser: "#Travel", visitors: 230, fill: "var(--color-safari)" },
    { browser: "#Adventure", visitors: 210, fill: "var(--color-firefox)" },
    { browser: "#Sports", visitors: 180, fill: "var(--color-edge)" },
    { browser: "#Comedy", visitors: 150, fill: "var(--color-other)" },
  ],
};

const chartConfig = {
  visitors: {
    label: "Engagement",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export default function Chart6({ name }: ChartProps) {
  const chartData = dataMap[name];
  const { theme } = useTheme();
  const gridStroke = theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';

  return (
    <Card className="flex flex-col w-full md:flex-1 bg-card border-border rounded-[32px] text-foreground shadow-2xl overflow-hidden">
      <CardHeader className="items-start pb-0 pt-8 px-8">
        <CardTitle className="text-3xl font-black tracking-tighter italic uppercase">TRENDING {name}</CardTitle>
        <CardDescription className="text-muted-foreground font-bold text-[10px] uppercase tracking-widest">
          High-performance {name} format analysis
        </CardDescription>
      </CardHeader>
      <CardContent className="mt-8 px-8 pb-8">
        <ChartContainer config={chartConfig} className="mx-auto aspect-video w-full max-h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              accessibilityLayer
              data={chartData}
              margin={{
                top: 24,
                left: 24,
                right: 24,
                bottom: 12
              }}
            >
              <CartesianGrid vertical={false} horizontal={true} stroke={gridStroke} strokeDasharray="3 3" />
              <ChartTooltip
                cursor={{ stroke: 'hsl(var(--chart-2))', strokeWidth: 1, strokeDasharray: '5 5' }}
                content={
                  <ChartTooltipContent
                    indicator="line"
                    nameKey="visitors"
                    hideLabel
                    className="bg-background border-border text-foreground shadow-2xl rounded-2xl"
                  />
                }
              />
              <Line
                dataKey="visitors"
                type="natural"
                stroke="hsl(var(--chart-2))"
                strokeWidth={5}
                dot={{
                  fill: "hsl(var(--chart-2))",
                  strokeWidth: 3,
                  r: 6,
                  stroke: "hsl(var(--card))"
                }}
                activeDot={{
                  r: 10,
                  strokeWidth: 4,
                  stroke: "hsl(var(--card))",
                  fill: "hsl(var(--chart-1))"
                }}
              >
                <LabelList
                  position="top"
                  offset={18}
                  className="fill-foreground font-black text-[10px] uppercase tracking-widest"
                  dataKey="browser"
                />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start mt-6 gap-2 text-sm px-8 pb-8 pt-6 border-t border-border">
        <div className="flex gap-2 font-black leading-none text-emerald-500 uppercase tracking-widest text-[10px]">
          Forecast up by 8.4% next cycle <TrendingUp className="h-3 w-3" />
        </div>
        <div className="leading-none text-muted-foreground font-bold uppercase tracking-widest text-[10px] opacity-40">
          Analytics Cycle 2025-2026 Engagement Forecast
        </div>
      </CardFooter>
    </Card>
  );
}

interface ChartProps {
  name: string;
}
