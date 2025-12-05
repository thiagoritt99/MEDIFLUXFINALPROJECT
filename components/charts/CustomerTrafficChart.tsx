"use client";

import React from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from "recharts";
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
} from "@/components/ui/chart";
import { Appointment, Patient } from "@prisma/client";
import { TrendingUp } from "lucide-react";

const chartConfigs = {
  newPatients: {
    label: "New Patients",
    color: "hsl(var(--chart-1))",
  },
  NovosPacientes: {
    label: "New Users",
    color: "hsl(var(--chart-2))",
  },
  NovasConsultas: {
    label: "NovasConsultas",
    color: "hsl(var(--chart-3))",
  },
};

interface CustomerTrafficChartProps {
  patients: Patient[];
  appointments: Appointment[];
}

const transformData = (patients: Patient[], appointments: Appointment[]) => {
  // Create a map for hours and initialize counters
  const hourlyDataMap: { [key: string]: { NovosPacientes: number; NovasConsultas: number } } = {};

  // Process patients
  patients.forEach(patient => {
    const hour = patient.createdAt.getHours().toString().padStart(2, '0') + ":00";
    if (!hourlyDataMap[hour]) {
      hourlyDataMap[hour] = { NovosPacientes: 0, NovasConsultas: 0 };
    }
    hourlyDataMap[hour].NovosPacientes += 1;
  });

  // Process appointments
  appointments.forEach(appointment => {
    const hour = appointment.createdAt.getHours().toString().padStart(2, '0') + ":00";
    if (!hourlyDataMap[hour]) {
      hourlyDataMap[hour] = { NovosPacientes: 0, NovasConsultas: 0 };
    }
    hourlyDataMap[hour].NovasConsultas += 1;
  });

  // Convert map to array
  return Object.keys(hourlyDataMap).map(hour => ({
    hour,
    ...hourlyDataMap[hour],
  })).sort((a, b) => a.hour.localeCompare(b.hour));
};

export const CustomerTrafficChart: React.FC<CustomerTrafficChartProps> = ({ 
  patients, 
  appointments 
}) => {
  const data = transformData(patients, appointments);

  return (
    <Card>
      <CardHeader>
        <CardTitle>
        Client Traffic Distributiuon
        </CardTitle>
        <CardDescription>
          Showing hourly distribution of new patients and new appointments.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfigs}>
          <AreaChart
            width={800}
            height={400}
            data={data}
            margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="hour" name="Hour" tickFormatter={(value) => value.slice(0, 5)} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area 
              type="monotone" 
              dataKey="NovosPacientes" 
              stackId="1" 
              stroke={chartConfigs.newPatients.color} 
              fill={chartConfigs.newPatients.color} 
              name={chartConfigs.newPatients.label}
            />
            <Area 
              type="monotone" 
              dataKey="NovasConsultas" 
              stackId="1" 
              stroke={chartConfigs.NovasConsultas.color} 
              fill={chartConfigs.NovasConsultas.color} 
              name={chartConfigs.NovasConsultas.label}
            />
          </AreaChart>
          
        </ChartContainer>
        <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 font-medium leading-none">
              Analyzing hourly traffic trends <TrendingUp className="h-4 w-4" />
            </div>
          </div>
        </div>
      </CardFooter>
      </CardContent>
    </Card>
  );
};
