"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart"

const chartConfig = {
  sms: { label: "SMS", color: "var(--chart-1)" },
  email: { label: "Email", color: "var(--chart-2)" },
} satisfies ChartConfig

export function UsageBarChart({
  data,
  xKey,
}: {
  data: Array<Record<string, string | number>>
  xKey: string
}) {
  return (
    <ChartContainer config={chartConfig} className="h-[280px] w-full">
      <BarChart data={data} barGap={4}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey={xKey} tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          width={44}
          tickFormatter={(v) =>
            Intl.NumberFormat("en", { notation: "compact" }).format(Number(v))
          }
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="sms" fill="var(--color-sms)" radius={3} />
        <Bar dataKey="email" fill="var(--color-email)" radius={3} />
      </BarChart>
    </ChartContainer>
  )
}
