"use client";

import * as React from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export const description = "An interactive bar chart";

const chartData = [
  { date: "2024-04-01", revenue: 222, orders: 150 },
  { date: "2024-04-02", revenue: 97, orders: 180 },
  { date: "2024-04-03", revenue: 167, orders: 120 },
  { date: "2024-04-04", revenue: 242, orders: 260 },
  { date: "2024-04-05", revenue: 373, orders: 290 },
  { date: "2024-04-06", revenue: 301, orders: 340 },
  { date: "2024-04-07", revenue: 245, orders: 180 },
  { date: "2024-04-08", revenue: 409, orders: 320 },
  { date: "2024-04-09", revenue: 59, orders: 110 },
  { date: "2024-04-10", revenue: 261, orders: 190 },
  { date: "2024-04-11", revenue: 327, orders: 350 },
  { date: "2024-04-12", revenue: 292, orders: 210 },
  { date: "2024-04-13", revenue: 342, orders: 380 },
  { date: "2024-04-14", revenue: 137, orders: 220 },
  { date: "2024-04-15", revenue: 120, orders: 170 },
  { date: "2024-04-16", revenue: 138, orders: 190 },
  { date: "2024-04-17", revenue: 446, orders: 360 },
  { date: "2024-04-18", revenue: 364, orders: 410 },
  { date: "2024-04-19", revenue: 243, orders: 180 },
  { date: "2024-04-20", revenue: 89, orders: 150 },
  { date: "2024-04-21", revenue: 137, orders: 200 },
  { date: "2024-04-22", revenue: 224, orders: 170 },
  { date: "2024-04-23", revenue: 138, orders: 230 },
  { date: "2024-04-24", revenue: 387, orders: 290 },
  { date: "2024-04-25", revenue: 215, orders: 250 },
  { date: "2024-04-26", revenue: 75, orders: 130 },
  { date: "2024-04-27", revenue: 383, orders: 420 },
  { date: "2024-04-28", revenue: 122, orders: 180 },
  { date: "2024-04-29", revenue: 315, orders: 240 },
  { date: "2024-04-30", revenue: 454, orders: 380 },
  { date: "2024-05-01", revenue: 165, orders: 220 },
  { date: "2024-05-02", revenue: 293, orders: 310 },
  { date: "2024-05-03", revenue: 247, orders: 190 },
  { date: "2024-05-04", revenue: 385, orders: 420 },
  { date: "2024-05-05", revenue: 481, orders: 390 },
  { date: "2024-05-06", revenue: 498, orders: 520 },
  { date: "2024-05-07", revenue: 388, orders: 300 },
  { date: "2024-05-08", revenue: 149, orders: 210 },
  { date: "2024-05-09", revenue: 227, orders: 180 },
  { date: "2024-05-10", revenue: 293, orders: 330 },
  { date: "2024-05-11", revenue: 335, orders: 270 },
  { date: "2024-05-12", revenue: 197, orders: 240 },
  { date: "2024-05-13", revenue: 197, orders: 160 },
  { date: "2024-05-14", revenue: 448, orders: 490 },
  { date: "2024-05-15", revenue: 473, orders: 380 },
  { date: "2024-05-16", revenue: 338, orders: 400 },
  { date: "2024-05-17", revenue: 499, orders: 420 },
  { date: "2024-05-18", revenue: 315, orders: 350 },
  { date: "2024-05-19", revenue: 235, orders: 180 },
  { date: "2024-05-20", revenue: 177, orders: 230 },
  { date: "2024-05-21", revenue: 82, orders: 140 },
  { date: "2024-05-22", revenue: 81, orders: 120 },
  { date: "2024-05-23", revenue: 252, orders: 290 },
  { date: "2024-05-24", revenue: 294, orders: 220 },
  { date: "2024-05-25", revenue: 201, orders: 250 },
  { date: "2024-05-26", revenue: 213, orders: 170 },
  { date: "2024-05-27", revenue: 420, orders: 460 },
  { date: "2024-05-28", revenue: 233, orders: 190 },
  { date: "2024-05-29", revenue: 78, orders: 130 },
  { date: "2024-05-30", revenue: 340, orders: 280 },
  { date: "2024-05-31", revenue: 178, orders: 230 },
  { date: "2024-06-01", revenue: 178, orders: 200 },
  { date: "2024-06-02", revenue: 470, orders: 410 },
  { date: "2024-06-03", revenue: 103, orders: 160 },
  { date: "2024-06-04", revenue: 439, orders: 380 },
  { date: "2024-06-05", revenue: 88, orders: 140 },
  { date: "2024-06-06", revenue: 294, orders: 250 },
  { date: "2024-06-07", revenue: 323, orders: 370 },
  { date: "2024-06-08", revenue: 385, orders: 320 },
  { date: "2024-06-09", revenue: 438, orders: 480 },
  { date: "2024-06-10", revenue: 155, orders: 200 },
  { date: "2024-06-11", revenue: 92, orders: 150 },
  { date: "2024-06-12", revenue: 492, orders: 420 },
  { date: "2024-06-13", revenue: 81, orders: 130 },
  { date: "2024-06-14", revenue: 426, orders: 380 },
  { date: "2024-06-15", revenue: 307, orders: 350 },
  { date: "2024-06-16", revenue: 371, orders: 310 },
  { date: "2024-06-17", revenue: 475, orders: 520 },
  { date: "2024-06-18", revenue: 107, orders: 170 },
  { date: "2024-06-19", revenue: 341, orders: 290 },
  { date: "2024-06-20", revenue: 408, orders: 450 },
  { date: "2024-06-21", revenue: 169, orders: 210 },
  { date: "2024-06-22", revenue: 317, orders: 270 },
  { date: "2024-06-23", revenue: 480, orders: 530 },
  { date: "2024-06-24", revenue: 132, orders: 180 },
  { date: "2024-06-25", revenue: 141, orders: 190 },
  { date: "2024-06-26", revenue: 434, orders: 380 },
  { date: "2024-06-27", revenue: 448, orders: 490 },
  { date: "2024-06-28", revenue: 149, orders: 200 },
  { date: "2024-06-29", revenue: 103, orders: 160 },
  { date: "2024-06-30", revenue: 446, orders: 400 },
];

const chartConfig = {
  views: {
    label: "Page Views",
  },
  revenue: {
    label: "Revenue",
    color: "var(--chart-2)",
  },
  orders: {
    label: "Orders",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export function RevenueChart() {
  const [activeChart, setActiveChart] =
    React.useState<keyof typeof chartConfig>("revenue");

  const total = React.useMemo(
    () => ({
      revenue: chartData.reduce((acc, curr) => acc + curr.revenue, 0),
      orders: chartData.reduce((acc, curr) => acc + curr.orders, 0),
    }),
    [],
  );

  return (
    <Card className="py-0">
      <CardHeader className="flex flex-col items-stretch border-b p-0! sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 pt-4 pb-3 sm:py-0!">
          <CardTitle>Overview - Understand how your money is flowing</CardTitle>
          <CardDescription>
            Showing overview for the last 3 months
          </CardDescription>
        </div>
        <div className="flex">
          {["revenue", "orders"].map((key) => {
            const chart = key as keyof typeof chartConfig;
            return (
              <button
                key={chart}
                data-active={activeChart === chart}
                className="cursor-pointer data-[active=true]:bg-muted/50 relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l sm:border-t-0 sm:border-l sm:px-8 sm:py-6"
                onClick={() => setActiveChart(chart)}
              >
                <span className="text-muted-foreground text-xs">
                  {chartConfig[chart]?.label}
                </span>
                <span className="text-lg leading-none font-bold sm:text-3xl">
                  {total[key as keyof typeof total].toLocaleString()}
                </span>
              </button>
            );
          })}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-62.5 w-full"
        >
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
              }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="w-37.5"
                  nameKey="views"
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    });
                  }}
                />
              }
            />
            <Bar dataKey={activeChart} fill={`var(--color-${activeChart})`} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
