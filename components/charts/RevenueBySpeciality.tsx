import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';
import { Specialty, Appointment } from '@prisma/client';
import React from 'react';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

interface RevenueBySpecialtyChartProps {
  specialties: Specialty[];
  appointments: Appointment[];
}

const RevenueBySpecialtyChart: React.FC<RevenueBySpecialtyChartProps> = ({ specialties, appointments }) => {
  const specialtyStats = specialties.reduce((acc, specialty) => {
    const price = parseFloat(specialty.price ?? '0') || 0;
    const cost = parseFloat(specialty.cost ?? '0') || 0;

    const numAppointments = appointments.filter(a => a.specialtyId === specialty.id).length;
    const revenue = numAppointments * price;
    const costTotal = numAppointments * cost;
    const profit = revenue - costTotal;

    acc[specialty.name] = {
      numAppointments,
      revenue,
      cost: costTotal,
      profit,
    };

    return acc;
  }, {} as Record<string, { numAppointments: number; revenue: number; cost: number; profit: number }>);

  const data = {
    labels: Object.keys(specialtyStats),
    datasets: [{
      label: 'Revenue by Specialty',
      data: Object.values(specialtyStats).map(stat => stat.revenue),
      backgroundColor: 'rgba(75, 192, 192, 0.8)',
      borderColor: 'rgba(75, 192, 192, 1)',
      borderWidth: 1,
    }],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: 'white',
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const specialty = context.label as string;
            const { revenue, cost, profit } = specialtyStats[specialty];
            return `Revenue: $${revenue.toFixed(2)}, Profit: $${profit.toFixed(2)}`;
          },
        },
        titleColor: 'white',
        bodyColor: 'white',
        titleFont: {
          size: 16,
        },
        bodyFont: {
          size: 14,
        },
      },
    },
    layout: {
      padding: {
        left: 10,
        right: 10,
        top: 10,
        bottom: 10,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: 'white',
        },
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        ticks: {
          color: 'white',
          callback: function(value: number | string) {
            if (typeof value === 'number') {
              return `$${value}`;
            }
            return value;
          },
        },
      },
    },
  };

  return <Bar data={data} options={options} />;
};

export default RevenueBySpecialtyChart;
