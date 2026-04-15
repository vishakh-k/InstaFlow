"use client";

import * as React from "react";
import { Label, Pie, PieChart, Sector, Cell } from "recharts";
import { PieSectorDataItem } from "recharts/types/polar/Pie";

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
  ChartStyle,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type DataKey = "Reel" | "Image" | "Carousel"; 

const dataMap: Record<DataKey, { month: string; desktop: number }[]> = {
  Reel: [
    { month: "january", desktop: 405 },
    { month: "february", desktop: 337 },
    { month: "march", desktop: 309 },
    { month: "april", desktop: 286 },
    { month: "may", desktop: 173 },
  ],
  Image: [
    { month: "january", desktop: 205 },
    { month: "february", desktop: 137 },
    { month: "march", desktop: 109 },
    { month: "april", desktop: 86 },
    { month: "may", desktop: 43 },
  ],
  Carousel: [
    { month: "january", desktop: 505 },
    { month: "february", desktop: 437 },
    { month: "march", desktop: 409 },
    { month: "april", desktop: 386 },
    { month: "may", desktop: 273 },
  ],
};

const chartColors = [
    "hsl(var(--chart-1))",
    "hsl(var(--chart-2))",
    "hsl(var(--chart-3))",
    "hsl(var(--chart-4))",
    "hsl(var(--chart-5))",
];

const chartConfig = {
  january: { label: "Views", color: "hsl(var(--chart-1))" },
  february: { label: "Likes", color: "hsl(var(--chart-2))" },
  march: { label: "Share", color: "hsl(var(--chart-3))" },
  april: { label: "Comments", color: "hsl(var(--chart-4))" },
  may: { label: "Downloads", color: "hsl(var(--chart-5))" },
} satisfies ChartConfig;

export default function Chart5({ name }: { name: DataKey }) {
  const id = "pie-interactive";


  const desktopData = React.useMemo(() => dataMap[name], [name]);
  const [activeMonth, setActiveMonth] = React.useState(desktopData[0]?.month || "");

  const activeIndex = React.useMemo(
    () => desktopData.findIndex((item) => item.month === activeMonth),
    [activeMonth, desktopData]
  );

  const months = React.useMemo(() => desktopData.map((item) => item.month), [desktopData]);

  return (
    <Card data-chart={id} className="w-full md:flex-1 flex flex-col bg-card border-border rounded-[32px] text-foreground shadow-2xl overflow-hidden">
      <ChartStyle id={id} config={chartConfig} />
      <CardHeader className="flex-row items-center space-y-0 pb-0 pt-8 px-8">
        <div className="grid gap-1 flex-1">
          <CardTitle className="text-3xl font-black tracking-tighter italic uppercase">{name} RATIOS</CardTitle>
          <CardDescription className="text-muted-foreground font-bold text-[10px] uppercase tracking-widest">30,000+ historical cycles to predict your audience&apos;s next move before it happens.</CardDescription>
        </div>
        <Select value={activeMonth} onValueChange={setActiveMonth}>
          <SelectTrigger
            className="ml-auto h-10 w-[140px] rounded-2xl bg-muted/50 border-border text-xs font-black uppercase tracking-widest"
            aria-label="Select a value"
          >
            <SelectValue placeholder="Metric" />
          </SelectTrigger>
          <SelectContent align="end" className="bg-popover border-border rounded-2xl shadow-2xl">
            {months.map((key) => {
              const config = chartConfig[key as keyof typeof chartConfig];
              if (!config) return null;
              return (
                <SelectItem
                  key={key}
                  value={key}
                  className="rounded-lg [&_span]:flex cursor-pointer hover:bg-muted"
                >
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest">
                    <span
                      className="flex h-3 w-3 shrink-0 rounded-full"
                      style={{
                        backgroundColor: chartConfig[key as keyof typeof chartConfig].color,
                      }}
                    />
                    {config?.label}
                  </div>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="flex flex-1 justify-center pb-12 pt-8">
        <ChartContainer
          id={id}
          config={chartConfig}
          className="mx-auto aspect-square w-full max-w-[320px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel className="bg-background border-border text-foreground shadow-2xl rounded-2xl" />}
            />
            <Pie
              data={desktopData}
              dataKey="desktop"
              nameKey="month"
              innerRadius={70}
              outerRadius={100}
              strokeWidth={8}
              stroke="transparent"
              activeIndex={activeIndex}
              activeShape={({
                outerRadius = 0,
                ...props
              }: PieSectorDataItem) => (
                <g>
                   <filter id="dropshadow" height="130%">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
                        <feOffset dx="2" dy="2" result="offsetblur"/>
                        <feComponentTransfer>
                            <feFuncA type="linear" slope="0.5"/>
                        </feComponentTransfer>
                        <feMerge> 
                            <feMergeNode/>
                            <feMergeNode in="SourceGraphic"/> 
                        </feMerge>
                    </filter>
                  <Sector {...props} outerRadius={outerRadius + 12} filter="url(#dropshadow)" />
                  <Sector
                    {...props}
                    outerRadius={outerRadius + 28}
                    innerRadius={outerRadius + 15}
                    filter="url(#dropshadow)"
                  />
                </g>
              )}
            >
                {desktopData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} className="hover:opacity-80 transition-all cursor-pointer" />
                ))}
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-4xl font-black tracking-tighter"
                        >
                          {desktopData[activeIndex].desktop.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 28}
                          className="fill-muted-foreground text-[10px] font-black uppercase tracking-[0.2em]"
                        >
                          METRIC SCORE
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
