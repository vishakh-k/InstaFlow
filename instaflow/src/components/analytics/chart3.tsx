"use client"

import { TrendingUp } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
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
  { month: "January", desktop: 1 },
  { month: "February", desktop: 15 },
  { month: "March", desktop: 15 },
  { month: "April", desktop: 35 },
  { month: "May", desktop: 69 },
  { month: "June", desktop: 55  },
  { month: "July", desktop: 69 },
  { month: "August", desktop: 120 },
  { month: "September", desktop: 100 },
  { month: "October", desktop: 150 },
  { month: "November", desktop: 150 },
  { month: "December", desktop: 189 },
]

const chartConfig = {
  desktop: {
    label: "Reach",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig

export default function Chart3() {
  const { theme } = useTheme();
  const gridStroke = theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';

  return (
    <Card className="w-full md:flex-[2] bg-card border-border backdrop-blur-xl rounded-[32px] text-foreground shadow-2xl overflow-hidden">
      <CardHeader className="pt-8 px-8">
        <CardTitle className="text-3xl font-black tracking-tighter italic uppercase">ENGAGEMENT FLOW</CardTitle>
        <CardDescription className="pb-8 text-muted-foreground font-bold text-[10px] uppercase tracking-widest">
        Average likes, comments, and shares per post
        </CardDescription>
      </CardHeader>
      <CardContent className="px-6">
        <ChartContainer config={chartConfig} className="h-[320px] w-full">
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{ left: 12, right: 12, top: 20 }}
          >
            <CartesianGrid vertical={false} horizontal={true} stroke={gridStroke} strokeDasharray="3 3" />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              tick={{fill: 'currentColor', opacity: 0.5, fontSize: 11, fontWeight: 700}}
              tickFormatter={(value) => value.slice(0, 3).toUpperCase()}
            />
            <YAxis 
                stroke="currentColor" 
                fontSize={11} 
                tickLine={false} 
                axisLine={false}
                tick={{fill: 'currentColor', opacity: 0.5}}
                tickMargin={8}
            />
            <ChartTooltip
              cursor={{ stroke: 'hsl(var(--chart-3))', strokeWidth: 2, strokeDasharray: '5 5' }}
              content={<ChartTooltipContent className="bg-background border-border text-foreground shadow-2xl rounded-2xl" indicator="dot" hideLabel />}
            />
             <defs>
              <linearGradient id="fillEngagement" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(var(--chart-3))"
                  stopOpacity={0.6}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--chart-3))"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="desktop"
              type="monotone"
              fill="url(#fillEngagement)"
              stroke="hsl(var(--chart-3))"
              strokeWidth={4}
              animationDuration={2500}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="pt-6 pb-8 border-t border-border px-8 mt-4">
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-1">
            <div className="flex items-center gap-2 font-black uppercase tracking-widest text-[10px] leading-none text-emerald-500">
              Vibe check: Positive resonance +12% <TrendingUp className="h-3 w-3" />
            </div>
            <div className="flex items-center gap-2 leading-none text-muted-foreground/30 font-bold uppercase tracking-widest text-[9px]">
              Engagement Pulse Cycle 2025-2026
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}
