import React from 'react';
import DetailsClient from './DetailsClient';
import { getPatientAndAppointments } from '@/app/actions/getPatientsAndAppointments';

export const dynamic = "force-dynamic";

interface DetailsPageProps {
  params: {
    appointmentId: string;
  };
}

const DetailsPage: React.FC<DetailsPageProps> = async ({ params }) => {
  const { appointmentId } = params;

  // Fetch the patient and appointments using the new function
  const patientWithAppointments = await getPatientAndAppointments(appointmentId);

  console.log("userId", appointmentId)

  if (!patientWithAppointments) {
    return <p>Patient not found.</p>;
  }

  return (
    <div className='mb-20'>
      <DetailsClient 
        patient={patientWithAppointments}
        appointments={patientWithAppointments.appointments}
      />
    </div>
  );
};

export default DetailsPage;
