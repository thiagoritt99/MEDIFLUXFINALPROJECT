'use client'

import BackButton from '@/components/BackButton';
import Main from '@/components/Elements/Main';
import { StatCard } from '@/components/StatCard';
import { columns } from '@/components/table/columns';
import { DataTable } from '@/components/table/DataTable';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

interface AdminClientProps {
    pendingCount: number;
    cancelledCount: number;
    scheduledCount: number;
    completedCount: number;
    totalCount: number;
    data: any;
    completedData: any;
}

const AdminClient: React.FC<AdminClientProps> = ({
    pendingCount,
    scheduledCount,
    cancelledCount,
    completedCount,
    totalCount,
    data,
    completedData,
}) => {
    const router = useRouter();
    const [filteredData, setFilteredData] = useState(data);

    const handleCardClick = (status: string) => {
      if (status === 'completed') {
          setFilteredData(completedData);
      } else if (status === '') {
          setFilteredData(data);
      } else {
          const newFilteredData = data.filter((item: any) => item.status === status);
          setFilteredData(newFilteredData);
      }
  };

    return (
        <Main>
            <BackButton
                className='left-0 mr-auto'
                arrow
                onClick={() => router.back()}
            />
            <section className="w-full space-y-4 flex">
                <div>
                    <h1 className="header">Todas as Consultas 🪪</h1>
                    <p className="text-dark-700">
                        Gerencie todas as consultas aqui
                    </p>
                </div>
            </section>
            <section className="md:flex w-full justify-between gap-5 grid grid-cols-2 xl:gap-10">
                <StatCard
                    type="scheduled"
                    count={totalCount}
                    label="Histórico de Todas Consultas"
                    icon="/assets/icons/card.svg"
                    onClick={() => handleCardClick('')}
                />
            </section>
            <section className="md:flex w-full justify-between gap-5 grid grid-cols-2 xl:gap-10">
                <StatCard
                    type="pending"
                    count={pendingCount}
                    icon="/assets/icons/pending.svg"
                    onClick={() => handleCardClick('pending')}
                    label='Consultas Pendentes'
                />
                <StatCard
                    type="scheduled"
                    count={scheduledCount}
                    icon="/assets/icons/appointments.svg"
                    onClick={() => handleCardClick('scheduled')}
                    label='Consultas Confirmadas'
                />
                <StatCard
                    type="cancelled"
                    count={cancelledCount}
                    icon="/assets/icons/cancelled.svg"
                    onClick={() => handleCardClick('cancelled')}
                    label='Consultas Canceladas'
                />
                <StatCard
                    type="completed"
                    count={completedCount}
                    icon="/assets/icons/check.svg"
                    onClick={() => handleCardClick('completed')}
                    label='Consultas Completas'
                />
            </section>
            <DataTable columns={columns} data={filteredData} />
        </Main>
    );
}

export default AdminClient;
