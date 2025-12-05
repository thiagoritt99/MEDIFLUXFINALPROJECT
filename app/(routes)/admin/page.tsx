import { getAllAppointmentList } from "@/app/actions/getAllAppointments";
import AdminClient from "./AdminClient";
import PageContainer from "@/components/Elements/PageContainer";

export const dynamic = "force-dynamic";

const AdminPage = async () => {
  const appointments = await getAllAppointmentList();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

  const apiUrl = `${baseUrl}/api/updateStatus`;
  // Call the API to update appointment statuses to "completed"
  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to update statuses: ${response.statusText}`);
    }
  } catch (error) {
    console.error('Error updating appointment statuses:', error);
  }

  // Get the current date
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Filter out cancelled appointments and appointments scheduled today
  const filteredSchedule = appointments.documents.filter((appointment) => {
    const appointmentDate = new Date(appointment.schedule);
    appointmentDate.setHours(0, 0, 0, 0);

    // Check if the appointment is scheduled for today
    return appointmentDate.getTime() === today.getTime();
  });

  const filteredCreatedAt = appointments.documents.filter((appointment) => {
    const appointmentDate = new Date(appointment.createdAt);
    appointmentDate.setHours(0, 0, 0, 0);

    // Check if the appointment was created today
    return appointmentDate.getTime() === today.getTime();
  });

  return (
    <PageContainer>
        <AdminClient
          appointmentToday={filteredSchedule}
          createdToday={filteredCreatedAt}
          pendingCount={appointments.pendingCount}
          cancelledCount={appointments.cancelledCount}
          scheduledCount={appointments.scheduledCount}
          completedCount={appointments.completedCount}
          appointments={appointments.documents}
        />
    </PageContainer>
  );
};

export default AdminPage;
