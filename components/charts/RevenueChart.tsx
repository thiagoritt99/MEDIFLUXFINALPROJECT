import React, { useState, useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';
import { Appointment, Specialty } from '@prisma/client';

// Register the necessary Chart.js components
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

interface RevenueChartProps {
  appointments: Appointment[];
  specialties: Specialty[];
}

const RevenueChart: React.FC<RevenueChartProps> = ({ appointments, specialties }) => {
  const [dateRange, setDateRange] = useState<'today' | '7days' | '30days'>('30days');

  // Create a map of specialty IDs to prices and costs
  const specialtyPriceMap = useMemo(() => {
    return specialties.reduce((acc, specialty) => {
      acc[specialty.id] = {
        price: parseFloat(specialty.price || '0'),
        cost: parseFloat(specialty.cost || '0')
      };
      return acc;
    }, {} as Record<string, { price: number; cost: number }>);
  }, [specialties]);

  // Get all dates for the selected date range
  const getAllDates = () => {
    const now = new Date();
    const startDate = new Date(now);
    switch (dateRange) {
      case 'today':
        startDate.setHours(0, 0, 0, 0);
        return [startDate];
      case '7days':
        startDate.setDate(now.getDate() - 7);
        break;
      case '30days':
        startDate.setDate(now.getDate() - 30);
        break;
      default:
        return [];
    }

    const dates = [];
    let currentDate = startDate;
    while (currentDate <= now) {
      dates.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }
    return dates;
  };

  const allDates = useMemo(() => getAllDates(), [dateRange]);

  // Aggregate revenue, cost, and profit data
  const aggregateData = useMemo(() => {
    const data = allDates.reduce((acc, date) => {
      const dateKey = date.toLocaleDateString();

      if (!acc[dateKey]) {
        acc[dateKey] = { revenue: 0, cost: 0, profit: 0 };
      }
      return acc;
    }, {} as Record<string, { revenue: number; cost: number; profit: number }>);

    appointments.forEach(appointment => {
      const specialty = specialtyPriceMap[appointment.specialtyId] || { price: 0, cost: 0 };
      const price = specialty.price;
      const cost = specialty.cost;
      const profit = price - cost;

      const appointmentDate = new Date(appointment.schedule);
      const dateKey = appointmentDate.toLocaleDateString();

      if (data[dateKey]) {
        data[dateKey].revenue += price;
        data[dateKey].cost += cost;
        data[dateKey].profit += profit;
      }
    });

    return data;
  }, [appointments, specialtyPriceMap, allDates]);

  // Format values as BRL currency
  const formatCurrency = (value: number) => {
    return `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  // Prepare the chart data
  const labels = allDates.map(date => date.toLocaleDateString());
  const data = {
    labels,
    datasets: [
      {
        label: 'Revenue',
        data: labels.map(label => aggregateData[label]?.revenue || 0),
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
      {
        label: 'Cost',
        data: labels.map(label => aggregateData[label]?.cost || 0),
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1,
      },
      {
        label: 'Profit',
        data: labels.map(label => aggregateData[label]?.profit || 0),
        backgroundColor: 'rgba(255, 205, 86, 0.6)',
        borderColor: 'rgba(255, 205, 86, 1)',
        borderWidth: 1,
      },
    ],
  };

  // Chart options to customize the appearance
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
            return `${context.dataset.label}: ${formatCurrency(context.raw)}`;
          },
        },
        titleColor: 'white',
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.2)',
        },
        ticks: {
          color: 'white',
        },
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.2)',
        },
        ticks: {
          color: 'white',
          callback: (value: any) => formatCurrency(value),
        },
      },
    },
    elements: {
      bar: {
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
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
  };

  return (
    <div>
      <div className="button-group">
        <button className='border border-neutral-500 rounded-xl mx-2 p-2' onClick={() => setDateRange('today')}>Today</button>
        <button className='border border-neutral-500 rounded-xl mx-2 p-2' onClick={() => setDateRange('7days')}>7 Days</button>
        <button className='border border-neutral-500 rounded-xl mx-2 p-2' onClick={() => setDateRange('30days')}>30 Days</button>
      </div>
      <Bar data={data} options={options} />
    </div>
  );
};

export default RevenueChart;
