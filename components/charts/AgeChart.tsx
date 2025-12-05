"use client"

import * as React from "react"
import { Pie, PieChart, Cell, Label, Legend } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Patient } from "@prisma/client"

interface AgeChartProps {
  patients: Patient[]
}

// Define the type for the chartConfig
type ChartConfigType = {
  [key in "count" | "0-18" | "19-35" | "36-50" | "51-65" | "66+"]: {
    label: string;
    color?: string; 
  };
};

const calculateAge = (birthDate: Date) => {
  const today = new Date()
  const age = today.getFullYear() - birthDate.getFullYear()
  const month = today.getMonth() - birthDate.getMonth()
  if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
    return age - 1
  }
  return age
}

export const AgeChart: React.FC<AgeChartProps> = ({ patients }) => {
  // Group patients by age ranges
  const ageGroups = {
    "0-18": 0,
    "19-35": 0,
    "36-50": 0,
    "51-65": 0,
    "66+": 0
  }

  patients.forEach(patient => {
    if (patient.birthDate) {
      const age = calculateAge(new Date(patient.birthDate))
      if (age <= 18) ageGroups["0-18"]++
      else if (age <= 35) ageGroups["19-35"]++
      else if (age <= 50) ageGroups["36-50"]++
      else if (age <= 65) ageGroups["51-65"]++
      else ageGroups["66+"]++
    }
  })

  const chartData = Object.entries(ageGroups).map(([key, value]) => ({
    ageGroup: key,
    count: value
  }))

  // Define chartConfig with the type
  const chartConfig: ChartConfigType = {
    count: {
      label: "Count",
    },
    "0-18": {
      label: "0-18",
      color: "hsl(var(--chart-1))",
    },
    "19-35": {
      label: "19-35",
      color: "hsl(var(--chart-2))",
    },
    "36-50": {
      label: "36-50",
      color: "hsl(var(--chart-3))",
    },
    "51-65": {
      label: "51-65",
      color: "hsl(var(--chart-4))",
    },
    "66+": {
      label: "66+",
      color: "hsl(var(--chart-5))",
    },
  }

  return (
    <Card className="flex flex-col lg:w-[300px] w-full">
      <CardHeader className="items-center pb-0">
        <CardTitle>Distribuiçao de Pacientes por Idade</CardTitle>
        <CardDescription>Pacientes distribuidos por idade</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px] pb-0 [&_.recharts-pie-label-text]:fill-foreground"
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="ageGroup"
              outerRadius={80}
              innerRadius={40}
              label
            >
              {chartData.map((entry, index) => {
                const color = chartConfig[entry.ageGroup as keyof ChartConfigType]?.color || "#000";
                return (
                  <Cell
                    key={`cell-${index}`}
                    fill={color}
                  />
                )
              })}
            </Pie>
            <Legend />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
