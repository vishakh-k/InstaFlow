'use client';

import React from 'react';
import { TrendingUp } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from "recharts";
import { useTheme } from 'next-themes';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const salesData = [
  { month: "January", desktop: 1 },
  { month: "February", desktop: 15 },
  { month: "March", desktop: 15 },
  { month: "April", desktop: 35 },
  { month: "May", desktop: 69 },
  { month: "June", desktop: 55 },
  { month: "July", desktop: 69 },
  { month: "August", desktop: 120 },
  { month: "September", desktop: 100 },
  { month: "October", desktop: 150 },
  { month: "November", desktop: 150 },
  { month: "December", desktop: 189 },
];

const productData = [
    { product: "#Foodie", sales: 275, fill: "hsl(var(--chart-1))" },
    { product: "#Fitness", sales: 200, fill: "hsl(var(--chart-2))" },
    { product: "#Travel", sales: 187, fill: "hsl(var(--chart-3))" },
    { product: "#TechTalk", sales: 173, fill: "hsl(var(--chart-4))" },
    { product: "#Motivation", sales: 90, fill: "hsl(var(--chart-5))" },
  ];

const salesChartConfig = {
  desktop: {
    label: "Growth",
    color: "hsl(var(--chart-1))",
  },
};

const productChartConfig = {
  sales: { label: "Performance" },
};

const Chart1 = () => {
  const { theme } = useTheme();
  const gridStroke = theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <Card className="w-full md:flex-[2] bg-card border-border backdrop-blur-xl rounded-[32px] text-foreground overflow-hidden shadow-2xl">
        <CardHeader className="pb-2">
          <CardTitle className='text-3xl font-black bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent tracking-tighter'>CONTENT GROWTH</CardTitle>
          <CardDescription className="text-muted-foreground font-medium uppercase tracking-widest text-[10px]">Total reach expansion across all categories</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={salesChartConfig} className="h-[320px] w-full">
            <AreaChart
              data={salesData}
              margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
            >
               <CartesianGrid vertical={false} horizontal={true} stroke={gridStroke} strokeDasharray="3 3" />
              <XAxis 
                dataKey="month" 
                stroke="currentColor" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false}
                tick={{fill: 'currentColor', opacity: 0.5}}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis 
                stroke="currentColor" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false}
                tick={{fill: 'currentColor', opacity: 0.5}}
              />
              <ChartTooltip
                cursor={{ stroke: 'hsl(var(--chart-1))', strokeWidth: 2, strokeDasharray: '5 5' }}
                content={<ChartTooltipContent indicator="dot" hideLabel className="bg-background border-border text-foreground" />}
              />
              <defs>
              <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.5}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
              <Area 
                type="monotone" 
                dataKey="desktop" 
                stroke="hsl(var(--chart-1))" 
                strokeWidth={4} 
                fill="url(#fillDesktop)" 
                animationDuration={2000}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
        <CardFooter className="pt-4 border-t border-border">
          <div className="flex items-center text-xs gap-2 font-black uppercase tracking-widest text-emerald-500">
            <TrendingUp className="h-4 w-4" />
            <span>Trending up by 15.2% this month</span>
          </div>
        </CardFooter>
      </Card>

      <Card className="w-full md:flex-1 bg-card border-border backdrop-blur-xl rounded-[32px] text-foreground shadow-2xl">
        <CardHeader className="pb-2">
          <CardTitle className='text-3xl font-black bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent tracking-tighter'>NICHE RADAR</CardTitle>
          <CardDescription className="text-muted-foreground font-medium uppercase tracking-widest text-[10px]">Performance by category</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={productChartConfig} className="h-[320px] w-full">
            <BarChart
              data={productData}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid vertical={false} horizontal={false}/>
              <XAxis type="number" hide />
              <YAxis 
                dataKey="product" 
                type="category" 
                stroke="currentColor" 
                fontSize={13} 
                tickLine={false} 
                axisLine={false}
                width={80}
                tick={{fill: 'currentColor', opacity: 0.8, fontWeight: 700}}
              />
              <ChartTooltip content={<ChartTooltipContent className="bg-background border-border text-foreground" />} />
              <Bar 
                dataKey="sales" 
                radius={[0, 12, 12, 0]} 
                barSize={32}
              >
                {productData.map((entry, index) => (
                   <Cell key={`cell-${index}`} fill={entry.fill} className="hover:opacity-80 transition-opacity" />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </CardContent>
        <CardFooter className="pt-4 border-t border-border">
          <div className="flex items-center text-xs gap-2 font-black uppercase tracking-widest text-purple-500">
            <TrendingUp className="h-4 w-4" />
            <span>Top performing: #Foodie</span>
          </div>
        </CardFooter>
      </Card>
    </div>

  );
};

export default Chart1;
