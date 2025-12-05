import React, { useState } from "react";
import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Appointment } from "@prisma/client";

// Helper functions to get dates for different ranges
const getDateRange = (range: string) => {
  const date = new Date();
  switch (range) {
    case '1d':
      date.setDate(date.getDate() - 1);
      break;
    case '7d':
      date.setDate(date.getDate() - 7);
      break;
    case '30d':
      date.setDate(date.getDate() - 30);
      break;
    case '3m':
      date.setMonth(date.getMonth() - 3);
      break;
    case '6m':
      date.setMonth(date.getMonth() - 6);
      break;
    default:
      date.setDate(date.getDate() - 30);
  }
  return date;
}

interface SpecialtyChartProps {
  appointments: Appointment[]
}

const SpecialtyChart: React.FC<SpecialtyChartProps> = ({ appointments }) => {
  const [selectedRange, setSelectedRange] = useState<string>('30d');
  
  const dateRangeStart = getDateRange(selectedRange);
  
  // Filter appointments based on the selected date range
  const filteredAppointments = appointments.filter(appointment => new Date(appointment.schedule) >= dateRangeStart);

  // Aggregate appointment counts by specialty
  const specialtyCounts = filteredAppointments.reduce((acc, appointment) => {
    const specialtyName = appointment.specialtyName || "Unknown";
    acc[specialtyName] = (acc[specialtyName] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Convert the aggregated data into an array format suitable for recharts
  const chartData = Object.keys(specialtyCounts).map(specialtyName => ({
    name: specialtyName,
    appointments: specialtyCounts[specialtyName]
  }));

  const chartConfig: ChartConfig = {
    desktop: {
      label: "Appointments",
      color: "hsl(var(--chart-1))",
    },
    label: {
      color: "hsl(var(--background))",
    },
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Consultas Marcadas por Especialidade</CardTitle>
        <CardDescription>
          Mostrando as Consultas do{selectedRange === '1d' ? ' Último Dia' : selectedRange === '7d' ? 's Últimos 7 Dias' : selectedRange === '30d' ? 's Últimos 30 Dias' : selectedRange === '3m' ? 's Últimos 3 Meses' : 's Últimos 6 Meses'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <button onClick={() => setSelectedRange('1d')} className="p-2 m-1 border rounded-xl">1 Dia</button>
          <button onClick={() => setSelectedRange('7d')} className="p-2 m-1 border rounded-xl">7 Dias</button>
          <button onClick={() => setSelectedRange('30d')} className="p-2 m-1 border rounded-xl">30 Dias</button>
          <button onClick={() => setSelectedRange('3m')} className="p-2 m-1 border rounded-xl">3 Meses</button>
          <button onClick={() => setSelectedRange('6m')} className="p-2 m-1 border rounded-xl">6 Meses</button>
        </div>
        <ChartContainer config={chartConfig}>
          <BarChart
            data={chartData}
            layout="vertical"
            height={300}
            barGap={1}
            barCategoryGap={1}
          >
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="name"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 15)}
              width={100}
            />
            <XAxis dataKey="appointments" type="number" />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Bar
              dataKey="appointments"
              fill="var(--color-desktop)"
              radius={10}
              barSize={30}
            >
              <LabelList
                dataKey="name"
                position="insideLeft"
                offset={8}
                className="fill-[--color-label]"
                fontSize={12}
              />
              <LabelList
                dataKey="appointments"
                position="right"
                offset={8}
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export default SpecialtyChart;
