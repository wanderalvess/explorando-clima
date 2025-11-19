'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';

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
  type ChartConfig,
} from '@/components/ui/chart';
import { formatDay } from '@/lib/weather-utils';

interface UvIndexChartProps {
    data: {
        dia: string;
        iuv: string;
    }[];
}

const chartConfig = {
  iuv: {
    label: 'IUV',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function UvIndexChart({ data }: UvIndexChartProps) {
  const chartData = data.map(item => ({
    day: formatDay(item.dia),
    iuv: Number(item.iuv)
  }));
  
  return (
    <ChartContainer config={chartConfig} className="w-full h-full">
      <ResponsiveContainer>
        <BarChart data={chartData} margin={{ top: 20, right: 10, left: -20, bottom: 0}}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="day"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
           <YAxis 
            domain={[0, 'dataMax + 2']}
            allowDecimals={false}
            tickLine={false}
            axisLine={false}
           />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <Bar dataKey="iuv" fill="var(--color-iuv)" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}