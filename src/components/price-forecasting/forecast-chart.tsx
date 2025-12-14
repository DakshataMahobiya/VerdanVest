'use client';

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { PriceForecastOutput } from '@/ai/flows/price-forecast-flow';

type ForecastChartProps = {
  forecastData: PriceForecastOutput['forecast'];
};

const chartConfig = {
  price: {
    label: 'Price',
    color: 'hsl(var(--primary))',
  },
};

export function ForecastChart({ forecastData }: ForecastChartProps) {
  return (
    <ChartContainer config={chartConfig} className="h-[350px] w-full">
      <LineChart
        accessibilityLayer
        data={forecastData}
        margin={{
          top: 5,
          right: 20,
          left: -10,
          bottom: 5,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => `Day ${value}`}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => `₹${value.toFixed(2)}`}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent 
            labelFormatter={(label) => `Day ${label}`}
            formatter={(value) => [`₹${(value as number).toFixed(2)}`, 'Price']}
          />}
        />
        <Line
          dataKey="price"
          type="monotone"
          stroke="hsl(var(--primary))"
          strokeWidth={2}
          dot={{
            fill: 'hsl(var(--primary))',
          }}
          activeDot={{
            r: 6,
          }}
        />
      </LineChart>
    </ChartContainer>
  );
}
