'use client';

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent
} from '@/components/ui/chart';
import { performanceChartData, performanceChartConfig } from '@/lib/placeholder-data';
import type { ComponentProps } from 'react';
import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function PerformanceChart(props: ComponentProps<typeof Card>) {
  const [selectedCrop, setSelectedCrop] = useState('Overall');
  const chartData = performanceChartData[selectedCrop as keyof typeof performanceChartData] || [];

  return (
    <Card {...props}>
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle>Crop Performance Overview</CardTitle>
          <CardDescription>Monthly performance vs. goal for {selectedCrop}</CardDescription>
        </div>
        <div className="w-[150px]">
          <Select value={selectedCrop} onValueChange={setSelectedCrop}>
            <SelectTrigger>
              <SelectValue placeholder="Select Crop" />
            </SelectTrigger>
            <SelectContent>
              {Object.keys(performanceChartData).map((crop) => (
                <SelectItem key={crop} value={crop}>
                  {crop}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={performanceChartConfig} className="h-[300px] w-full">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
             <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `${value}%`}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Line
              dataKey="performance"
              type="monotone"
              stroke="hsl(var(--primary))"
              strokeWidth={3}
              dot={true}
            />
            <Line
              dataKey="goal"
              type="monotone"
              stroke="hsl(var(--accent))"
              strokeWidth={2}
              strokeDasharray="3 3"
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
