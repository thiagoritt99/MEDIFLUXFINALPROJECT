'use client'

import BackButton from '@/components/BackButton';
import { AppointmentChart } from '@/components/charts/AppointmentChart';
import Main from '@/components/Elements/Main';
import { StatCard } from '@/components/StatCard'
import { columns } from '@/components/table/columns';
import { DataTable } from '@/components/table/DataTable'
import { Appointment } from '@prisma/client';
import React, { useState } from 'react'

interface AdminClientProps {
  pendingCount: number
  cancelledCount: number
  scheduledCount: number
  completedCount: number;
  appointmentToday: Appointment[];
  createdToday: Appointment[];
  appointments: Appointment[]
}

const AdminClient: React.FC<AdminClientProps> = ({
    pendingCount,
    scheduledCount,
    cancelledCount,
    completedCount,
    appointmentToday,
    createdToday,
    appointments,
}) => {
  const [filter, setFilter] = useState(appointmentToday);
  const [showStatuses, setShowStatuses] = useState<{ completed: boolean, cancelled: boolean }>({
    completed: true,
    cancelled: true
  });

  const ToggleFilter = () => {
    setFilter(prevFilter => prevFilter === appointmentToday ? createdToday : appointmentToday);
  };

  const ToggleStatusFilter = () => {
    setShowStatuses(prev => ({
      completed: !prev.completed,
      cancelled: !prev.cancelled
    }));
  };

  const applyStatusFilter = (appointments: Appointment[]) => {
    return appointments.filter(appointment => 
      (showStatuses.completed || appointment.status !== 'completed') &&
      (showStatuses.cancelled || appointment.status !== 'cancelled')
    );
  };

  const filteredAppointments = applyStatusFilter(filter);

  return (
    <Main>
      <section className="space-y-5 flex justify-between">
        <div className='my-auto'>
          <h1 className="header mb-1">
            Admin Dashboard
          </h1>
          <p className="text-dark-700">
            Gerencie as Consultas {filter === createdToday ? "Criadas Hoje" : "Marcadas para Hoje"} aqui!
          </p>
        </div>
      </section>

      <section className="md:flex w-full justify-between gap-5 grid grid-cols-2 xl:gap-10">
        <StatCard
          type="pending"
          count={pendingCount}
          label="Consultas Pendentes"
          icon={"/assets/icons/pending.svg"}
        />
        <StatCard
          type="scheduled"
          count={scheduledCount}
          label="Consultas Marcadas"
          icon={"/assets/icons/appointments.svg"}
        />
        <StatCard
          type="cancelled"
          count={cancelledCount}
          label="Consultas Canceladas"
          icon={"/assets/icons/cancelled.svg"}
        />
        <StatCard
          type="completed"
          count={completedCount}
          label="Consultas Concluidas"
          icon={"/assets/icons/check.svg"}
        />
      </section>
      <div className='w-full'>
        <div className='flex'>
          <span className='-mb-9 bg-dark-500 p-1 px-3 pb-10 ml-3 rounded-3xl'>
            {filter === createdToday ? "Consultas Criadas Hoje" : "Consultas Marcadas para Hoje"}
          </span>
          <span className='text-sm text-neutral-500 px-2 mt-3'>
            Total de Consultas: {filteredAppointments.length}
          </span>
          <div className='right-0 ml-auto -mt-3 md:flex gap-5'>
            <BackButton
            onClick={ToggleStatusFilter}
            label={showStatuses.completed && showStatuses.cancelled 
              ? 'Esconder Passadas'
              : 'Mostrar Passadas'
            }
            className='mb-2 md:mb-0 w-fit'
            />
            <BackButton 
              onClick={ToggleFilter}
              className='w-fit'
              label={filter === createdToday 
                ? "Ver Consultas Marcadas para Hoje" 
                : "Ver Consultas Criadas Hoje"
              }
            />
          </div>
        </div>
        <DataTable columns={columns} data={filteredAppointments} />
        <div className='mt-10'>
          <AppointmentChart appointments={appointments}/>
        </div>
      </div>
    </Main>
  )
}

export default AdminClient
