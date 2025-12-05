'use client';

import { SafeAppointment, SafePatient } from '@/types';
import React from 'react';
import AppointmentCard from '../../../../../components/AppointmentCard';
import PatientDetails from '../../../../../components/PatientDetails';
import BackButton from '@/components/BackButton';
import { useRouter } from 'next/navigation';
import { StatCard } from '@/components/StatCard';
import Link from 'next/link';

interface DetailsClientProps {
  patient: SafePatient;
  appointments: SafeAppointment[];
}

const DetailsClient: React.FC<DetailsClientProps> = ({ patient, appointments }) => {
  const router = useRouter()
  return (
    <div className="max-w-screen space-y-14 mt-20">
    <main className="flex flex-col space-y-6 px-[5%] pb-12 xl:space-y-12 xl:px-12">
  <BackButton
  className='left-0 mr-auto'
  arrow
  onClick={() => router.back()}
  />
      <section className="w-full space-y-4 flex">
      <div className='mx-auto'>
      <h2 className="text-2xl font-bold mb-4 border-gray-300 text-center">
        ⚕️Detalhes do Paciente⚕️<br/>
          {patient.name}
        </h2>
      </div>
    </section>
    <section className="md:flex w-full justify-between gap-5 grid grid-cols-2 xl:gap-10">
    <StatCard
        count={appointments.length}
        label={`O Paciente ${patient.name} se consultou ${appointments.length} ${appointments.length > 1 ? ("vezes"):("vez")} conosco!`}
        icon={"/assets/icons/user.svg"}
        type='completed'
      />
    </section>
    <div className='flex justify-between w-full px-4'>
      <BackButton
      label='Editar Paciente'
      onClick={() => router.push(`/patients/${[patient.userId]}/register`)}
       />
      <BackButton
      label='Nova Consulta +'
      onClick={() => router.push(`/patients/${[patient.id]}/new-appointment`)}
      />
    </div>

    <div className="p-6 rounded-lg shadow-lg">
      <div className="mb-8">
        
        <PatientDetails 
        patient={patient}
        />
      </div>

      <div>
  <h3 className="text-2xl font-semibold mb-4 border-b-2 border-gray-300 pb-2">
    Consultas 📓
  </h3>
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
    {appointments.length > 0 ? (
      appointments.map((appointment) => (
        <Link key={appointment.id} href={`/patients/appointment/${appointment.id}`}>
          <AppointmentCard appointment={appointment} />
        </Link>
      ))
    ) : (
      <p className="text-center text-gray-500 col-span-full">Nenhuma Consulta Encontrada</p>
    )}
  </div>
</div>

    </div>
    </main>
    </div>
  );
};

export default DetailsClient;
