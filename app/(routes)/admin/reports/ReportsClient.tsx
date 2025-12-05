'use client';

import CancellationReasonChart from '@/components/charts/CancellationReasonChart';
import { CustomerTrafficChart } from '@/components/charts/CustomerTrafficChart';
import DoctorChart from '@/components/charts/DoctorChart';
import ProfitChart from '@/components/charts/ProfitChart';
import RevenueBySpecialtyChart from '@/components/charts/RevenueBySpeciality';
import RevenueChart from '@/components/charts/RevenueChart';
import SpecialtyChart from '@/components/charts/SpecialtyChart';
import Main from '@/components/Elements/Main';
import { StatCard } from '@/components/StatCard';
import { Appointment, Patient, Specialty } from '@prisma/client';
import React from 'react';

interface ReportsClientProps {
  completedCount: number;
  patients: Patient[];
  appointments: Appointment[];
  specialties: Specialty[];
  cancelledCount: number
}

const ReportsClient: React.FC<ReportsClientProps> = ({
  completedCount,
  patients,
  appointments,
  specialties,
  cancelledCount
}) => {
  return (
    <Main>
      <section className="w-full space-y-5 flex flex-col">
        <div className="my-auto flex-col md:flex justify-between items-center">
          <div className='mb-3'>
            <h1 className="header">
              Pagina de Relatorios
            </h1>
            <p className="text-dark-700">
              Gerencie e visualize relatórios de consultas, pacientes e especialidades.
            </p>
          </div>
          <div className='flex w-full gap-5'>
            <StatCard
              type="completed"
              count={completedCount}
              label="Consultas Concluidas"
              icon={"/assets/icons/check.svg"}
            />
            <StatCard
              type="cancelled"
              count={cancelledCount}
              label="Consultas Cancelladas"
              icon={"/assets/icons/cancelled.svg"}
            />
          </div>
        </div>        
      </section>
      <section className="w-full space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          
          <div className="p-4 border-neutral-500 border rounded-xl w-full h-full m-2">
            <h2 className="text-lg font-bold mb-4">
              Revenue This Month
            </h2>
            <RevenueChart appointments={appointments} specialties={specialties} />
          </div>
          
          <div className="w-full h-full p-4 border-neutral-500 border rounded-xl m-2">
            <CustomerTrafficChart patients={patients} appointments={appointments} />
          </div>

          <div className="w-full h-full border-neutral-500 border rounded-xl m-2 p-4">
            <h2 className="text-lg font-bold">
                Palavras Mais Utilizadas em Motivos de Cancelamento
            </h2>
            <CancellationReasonChart appointments={appointments} /> 
          </div>

          <div className="gap-20 border-neutral-500 border rounded-xl m-2 p-4 justify-center items-center align-center h-full w-full">     
              <h2 className="text-lg font-bold">
                Renda por Especialidade
              </h2>
              <RevenueBySpecialtyChart specialties={specialties} appointments={appointments} />
          </div>

          
        <div className="border-neutral-500 border rounded-xl m-2 justify-center items-center align-center h-full w-full">          
          <SpecialtyChart appointments={appointments || null}/>
          </div>
          <div className="border-neutral-500 border rounded-xl m-2 justify-center items-center align-center h-full w-full">
            <DoctorChart appointments={appointments || null}/>
          </div>
          <div className="gap-20 border-neutral-500 border rounded-xl m-2 p-4 justify-center items-center align-center h-full w-full">
          <ProfitChart
            specialties={specialties || null}
            appointments={appointments || null}
          />
        </div>
        </div>

      </section>
    </Main>
  );
};

export default ReportsClient;
