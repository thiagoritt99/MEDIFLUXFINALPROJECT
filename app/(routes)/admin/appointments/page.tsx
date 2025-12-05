import { getAllAppointmentList } from "@/app/actions/getAllAppointments";
import AdminClient from "./AllClient";
import PageContainer from "@/components/Elements/PageContainer";

export const dynamic = "force-dynamic";

const AdminPage = async () => {
  const appointments = await getAllAppointmentList();

  const now = new Date();

  // Filter out cancelled appointments and appointments scheduled before today
  const filteredAppointments = appointments.documents.filter((appointment) => {
    const appointmentDate = new Date(appointment.schedule);

    // Check if the appointment is is scheduled for a day before today
    return (
      appointment.status === "completed" ||
      appointment.status === "scheduled" &&
      appointmentDate <= now
    );
  });

  return (
    <PageContainer>    
      <AdminClient
        data={appointments.documents}
        pendingCount={appointments.pendingCount}
        cancelledCount={appointments.cancelledCount}
        scheduledCount={appointments.scheduledCount}
        completedCount={appointments.completedCount}
        totalCount={appointments.totalCount}
        completedData={filteredAppointments}
      />
    </PageContainer>
  );
};

export default AdminPage;
