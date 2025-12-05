"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Appointment } from "@prisma/client"

interface AppointmentChartProps {
    appointments: Appointment[]
}

const getDateKey = (date: Date) => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`

const getRecentAppointmentsData = (appointments: Appointment[]) => {
  const now = new Date()
  const startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 60) // 60 days ago

  // Filter appointments created in the last 60 days
  const recentAppointments = appointments.filter(appointment => new Date(appointment.createdAt) >= startDate)

  // Aggregate data by day
  const dailyCounts: { [key: string]: number } = {}
  
  recentAppointments.forEach(appointment => {
    const dateKey = getDateKey(new Date(appointment.createdAt))
    dailyCounts[dateKey] = (dailyCounts[dateKey] || 0) + 1
  })

  // Convert to chart data format
  const data = Object.keys(dailyCounts).map(dateKey => ({
    date: dateKey,
    count: dailyCounts[dateKey],
  }))

  // Ensure all days in the range are included in the data, even if no appointments were created on those days
  const fillDates = (data: { date: string, count: number }[]) => {
    const dates = new Set(data.map(item => item.date))
    const result: { date: string, count: number }[] = []
    for (let i = 0; i <= 60; i++) {
      const date = new Date(now)
      date.setDate(now.getDate() - i)
      const dateKey = getDateKey(date)
      if (!dates.has(dateKey)) {
        result.push({ date: dateKey, count: 0 })
      }
    }
    return [...result, ...data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  }

  return fillDates(data)
}

const chartConfig = {
  views: {
    label: "New Appointments",
  },
  count: {
    label: "Count",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export const AppointmentChart: React.FC<AppointmentChartProps> = ({
    appointments
}) => {
  const [activeChart, setActiveChart] = React.useState<keyof typeof chartConfig>("count")

  const chartData = React.useMemo(() => getRecentAppointmentsData(appointments), [appointments])

  const total = React.useMemo(
    () => ({
      count: chartData.reduce((acc, curr) => acc + curr.count, 0),
    }),
    [chartData]
  )

  return (
    <Card className="border p-2 border-neutral-500 w-full">
      <CardHeader className="flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 py-5 sm:py-6">
          <CardTitle>Novos Consultas por dia</CardTitle>
          <CardDescription>
            Mostrando Consultas Marcadas nos últimos 60 dias
          </CardDescription>
        </div>
        <div className="flex">
          {["count"].map((key) => {
            const chart = key as keyof typeof chartConfig
            return (
              <button
                key={chart}
                data-active={activeChart === chart}
                className="relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-l sm:border-t-0 sm:px-8 sm:py-6"
                onClick={() => setActiveChart(chart)}
              >
                <span className="text-xs text-muted-foreground">
                  {chartConfig[chart].label}
                </span>
                <span className="text-lg font-bold leading-none sm:text-3xl">
                  {total[chart as keyof typeof total].toLocaleString()}
                </span>
              </button>
            )
          })}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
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
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="w-[150px]"
                  nameKey="count"
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  }}
                />
              }
            />
            <Bar dataKey={activeChart} fill={`var(--color-${activeChart})`} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
