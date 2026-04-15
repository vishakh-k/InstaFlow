"use client";
import React, { useState, useMemo } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, ResponsiveContainer, Cell } from "recharts";
import { useTheme } from "next-themes";
import {
  Card,
  CardContent,
  CardDescription,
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
  date: string;
  desktop: number;
  mobile: number;
}

const dataMap: Record<string, ChartDataEntry[]> = {
  Reel: [
    { date: "#InstaReels", desktop: 222, mobile: 150 },
    { date: "#Fitness", desktop: 35, mobile: 180 },
    { date: "#BTS", desktop: 167, mobile: 120 },
    { date: "#Foodie", desktop: 62, mobile: 260 },
    { date: "#Memes", desktop: 373, mobile: 290 },
    { date: "#TechTalk", desktop: 31, mobile: 340 },
  ],
  Image: [
    { date: "#Art", desktop: 150, mobile: 100 },
    { date: "#Photography", desktop: 200, mobile: 220 },
    { date: "#Nature", desktop: 90, mobile: 300 },
    { date: "#Landscape", desktop: 180, mobile: 250 },
    { date: "#Portrait", desktop: 210, mobile: 150 },
    { date: "#Abstract", desktop: 130, mobile: 80 },
  ],
  Carousel: [
    { date: "#Fashion", desktop: 170, mobile: 140 },
    { date: "#Travel", desktop: 230, mobile: 210 },
    { date: "#Adventure", desktop: 110, mobile: 280 },
    { date: "#Lifestyle", desktop: 290, mobile: 220 },
    { date: "#Sports", desktop: 150, mobile: 130 },
    { date: "#Comedy", desktop: 200, mobile: 260 },
  ],
};

const chartConfig = {
  views: {
    label: "Reach",
  },
  desktop: {
    label: "Current",
    color: "hsl(var(--chart-1))",
  },
  mobile: {
    label: "Previous",
    color: "hsl(var(--chart-4))",
  },
} satisfies ChartConfig;

interface ChartProps {
  name: string;
}

export default function Chart4({ name }: ChartProps) {
  const [activeChart] = useState<keyof typeof chartConfig>("desktop");
  const { theme } = useTheme();
  const gridStroke = theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';

  const chartData = useMemo(() => dataMap[name] || [], [name]);

  const getBarColor = (index: number): string => {
    const colors = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))"];
    return colors[index % colors.length];
  };

  return (
    <Card className="w-full bg-card border-border rounded-[32px] text-foreground shadow-2xl overflow-hidden">
      <CardHeader>
        <CardTitle className="text-2xl font-black tracking-tighter uppercase italic">{name} HASHTAG DNA</CardTitle>
        <CardDescription className="text-muted-foreground font-bold text-[10px] uppercase tracking-widest">Global engagement by hashtag category</CardDescription>
      </CardHeader>
      <CardContent className="p-6 pt-0">
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ChartContainer config={chartConfig}>
              <BarChart
                data={chartData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid vertical={false} horizontal={true} stroke={gridStroke} strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  stroke="currentColor" 
                  fontSize={11} 
                  tickLine={false} 
                  axisLine={false}
                  tick={{fill: 'currentColor', opacity: 0.6, fontWeight: 700}}
                />
                <ChartTooltip
                  content={<ChartTooltipContent className="bg-background border-border text-foreground w-[160px] shadow-2xl" nameKey="views" />}
                />
                <Bar dataKey={activeChart} radius={[12, 12, 0, 0]} barSize={48}>
                  {chartData.map((_entry: ChartDataEntry, index: number) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={getBarColor(index)} 
                      className="hover:opacity-80 transition-all cursor-pointer"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
