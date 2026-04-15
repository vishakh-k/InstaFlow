"use client"

import { TrendingUp } from "lucide-react"
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts"
import { useTheme } from "next-themes"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { month: "Entertainment", desktop: 186, mobile: 140 },
  { month: "Tech", desktop: 305, mobile: 200 },
  { month: "Education", desktop: 237, mobile: 280 },
  { month: "Motivation", desktop: 73, mobile: 190 },
  { month: "Music", desktop: 209, mobile: 130 },
  { month: "Memes", desktop: 214, mobile: 240 },
]

const chartConfig = {
  desktop: {
    label: "Reels",
    color: "hsl(var(--chart-1))",
  },
  mobile: {
    label: "Static",
    color: "hsl(var(--chart-4))",
  },
} satisfies ChartConfig

export default function Chart2() {
  const { theme } = useTheme();
  const gridStroke = theme === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)';

  return (
    <Card className="w-full md:flex-1 bg-card border-border backdrop-blur-xl rounded-[32px] text-foreground shadow-2xl overflow-hidden">
      <CardHeader className="items-center pb-4 pt-8">
        <CardTitle className="text-3xl font-black tracking-tighter uppercase italic">TOPIC RADAR</CardTitle>
        <CardDescription className="text-muted-foreground font-bold text-[10px] uppercase tracking-widest text-center">
          Niche penetration distribution
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-0 mt-4">
        <ChartContainer
          config={chartConfig}
          className="h-[320px] w-full"
        >
          <RadarChart
            data={chartData}
            margin={{ top: 10, right: 10, bottom: 10, left: 10 }}
          >
            <ChartTooltip
              cursor={{ stroke: gridStroke, strokeWidth: 1 }}
              content={<ChartTooltipContent className="bg-background border-border text-foreground shadow-2xl rounded-2xl" indicator="line" />}
            />
            <PolarAngleAxis
              dataKey="month"
              tick={({ x, y, textAnchor, index, ...props }) => {
                const data = chartData[index]
                return (
                  <text
                    x={x}
                    y={index === 0 ? y - 10 : y}
                    textAnchor={textAnchor}
                    fontSize={10}
                    fontWeight={900}
                    fill="currentColor"
                    className="text-foreground/60 uppercase tracking-tighter"
                    {...props}
                  >
                    <tspan x={x} dy="0">{data.month}</tspan>
                  </text>
                )
              }}
            />
            <PolarGrid stroke={gridStroke} strokeDasharray="5 5" />
            <Radar
              dataKey="desktop"
              fill="hsl(var(--chart-1))"
              fillOpacity={0.5}
              stroke="hsl(var(--chart-1))"
              strokeWidth={3}
            />
            <Radar 
              dataKey="mobile" 
              fill="hsl(var(--chart-4))" 
              fillOpacity={0.3}
              stroke="hsl(var(--chart-4))"
              strokeWidth={3}
            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 mt-8 text-sm pt-6 pb-8 border-t border-border px-8">
        <div className="flex font-black uppercase tracking-widest text-[10px] leading-none text-emerald-500">
          Viral potential: Tech +8.4% <TrendingUp className="ml-2 h-3 w-3" />
        </div>
        <div className="flex leading-none text-muted-foreground/40 font-bold uppercase tracking-widest text-[9px]">
          Topic Saturation Cycle 2025-2026
        </div>
      </CardFooter>
    </Card>
  )
}
