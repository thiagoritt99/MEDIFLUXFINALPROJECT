import { getAllAppointmentList } from "@/app/actions/getAllAppointments";
import ReportsClient from "./ReportsClient";
import { getAllSpecialties } from "@/app/actions/getAllSpecialties";
import { getAllPatients } from "@/app/actions/getAllPatients";
import PageContainer from "@/components/Elements/PageContainer";

export const dynamic = "force-dynamic";

const ReportsPage = async () => {
  const appointments = await getAllAppointmentList();
  const specialties = await getAllSpecialties();
  const patients = await getAllPatients();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

  const apiUrl = `${baseUrl}/api/updateStatus`;

  try {
    await fetch(apiUrl, { method: 'POST' });
  } catch (error) {
    console.error('Error updating appointment statuses:', error);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
      <PageContainer>
        <ReportsClient
          completedCount={appointments.completedCount}
          cancelledCount={appointments.cancelledCount}
          patients={patients || []}
          appointments={appointments.documents}
          specialties={specialties || []}
        />
    </PageContainer>
  );
};

export default ReportsPage;
