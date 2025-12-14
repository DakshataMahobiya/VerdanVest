'use client';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { format } from 'date-fns';

type PriceHistoryChartProps = {
  data: { date: string; price: number }[];
};

const chartConfig = {
  price: {
    label: 'Price',
    color: 'hsl(var(--primary))',
  },
};

export function PriceHistoryChart({ data }: PriceHistoryChartProps) {
  return (
    <ChartContainer config={chartConfig} className="h-[200px] w-full">
      <AreaChart
        accessibilityLayer
        data={data}
        margin={{
          top: 10,
          right: 10,
          left: -10,
          bottom: 0,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => format(new Date(value), 'MMM d')}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => `₹${value}`}
          domain={['dataMin - 20', 'dataMax + 20']}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent
            labelFormatter={(label) => format(new Date(label), 'eeee, MMM d')}
            formatter={(value) => [`₹${(value as number).toFixed(2)}`, 'Price']}
          />}
        />
        <defs>
          <linearGradient id="fillPrice" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-price)"
              stopOpacity={0.8}
            />
            <stop
              offset="95%"
              stopColor="var(--color-price)"
              stopOpacity={0.1}
            />
          </linearGradient>
        </defs>
        <Area
          dataKey="price"
          type="monotone"
          fill="url(#fillPrice)"
          stroke="var(--color-price)"
          stackId="a"
        />
      </AreaChart>
    </ChartContainer>
  );
}
