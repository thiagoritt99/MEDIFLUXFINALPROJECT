import React from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartContainer, ChartLegend, ChartLegendContent, type ChartConfig } from '@/components/ui/chart';
import { Appointment, Specialty } from '@prisma/client';
import { Card, CardDescription, CardHeader, CardTitle } from '../ui/card';
import CustomTooltip from './CustomToolTips';

interface ProfitChartProps {
    appointments: Appointment[];
    specialties: Specialty[];
}

const ProfitChart: React.FC<ProfitChartProps> = ({ appointments, specialties }) => {
    const getLastSixMonths = () => {
        const months = [];
        const now = new Date();
        for (let i = 0; i < 6; i++) {
            const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
            months.push(date.toLocaleString('default', { month: 'long' }));
        }
        return months.reverse();
    };

    const monthsToShow = getLastSixMonths();

    const monthlyData = appointments.reduce((acc, appointment) => {
        const date = new Date(appointment.schedule);
        const month = date.toLocaleString('default', { month: 'long' });

        if (!monthsToShow.includes(month)) return acc;

        const specialty = specialties.find(s => s.id === appointment.specialtyId);
        if (!specialty) return acc;

        const cost = parseFloat(specialty.cost ?? "0") || 0;
        const price = parseFloat(specialty.price ?? "0") || 0;
        const profit = price - cost;

        if (!acc[month]) {
            acc[month] = {
                month,
                NumeroDeConsultas: 0,
                Custo: 0,
                Lucro: 0,
                Preço: 0
            };
        }

        acc[month].NumeroDeConsultas += 1;
        acc[month].Custo += cost;
        acc[month].Lucro += profit;
        acc[month].Preço += price;

        return acc;
    }, {} as Record<string, { month: string, NumeroDeConsultas: number, Custo: number, Lucro: number, Preço: number }>);

    const chartData = monthsToShow.map(month => monthlyData[month] || {
        month,
        NumeroDeConsultas: 0,
        Custo: 0,
        Lucro: 0,
        Preço: 0
    });

    const chartConfig = {
        appointments: {
            label: "Appointments",
            color: "#2563eb",
        },
        price: {
            label: "Preço",
            color: "#2563eb",
        },
        cost: {
            label: "Total Cost",
            color: "#932",
        },
        profit: {
            label: "Total Profit",
            color: "#10b981",
        },
    } satisfies ChartConfig;

    return (
        <Card className="border m-1 border-neutral-500 w-full">
            <CardHeader>
                <CardTitle>Renda de Consultas nos ultimos 30 Dias </CardTitle>
                <CardDescription>Showing the number of appointments for each specialty</CardDescription>
            </CardHeader>
            <ChartContainer config={chartConfig} className="w-full">
                <BarChart data={chartData}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        dataKey="month"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) => value.slice(0, 3)}
                    />
                    <YAxis />
                    <Tooltip content={<CustomTooltip />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar dataKey="NumeroDeConsultas" fill={chartConfig.appointments.color} radius={4} />
                    <Bar dataKey="Preço" fill={chartConfig.price.color} radius={4} />
                    <Bar dataKey="Custo" fill={chartConfig.cost.color} radius={4} />
                    <Bar dataKey="Lucro" fill={chartConfig.profit.color} radius={4} />
                </BarChart>
            </ChartContainer>
        </Card>
    );
}

export default ProfitChart;
