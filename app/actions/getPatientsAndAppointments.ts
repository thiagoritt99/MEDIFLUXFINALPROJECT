import prisma from '@/lib/prismadb'

export async function getPatientAndAppointments(userId: string) {
  try {
    // Fetch the patient and include their appointments
    const patientWithAppointments = await prisma.patient.findFirst({
      where: { userId: userId },
      include: {
        appointments: true, // Include associated appointments
      },
    });

    // Ensure data is returned in a consistent format
    const safePatientWithAppointments = patientWithAppointments ? {
      ...patientWithAppointments,
      createdAt: patientWithAppointments.createdAt.toISOString(),
      updatedAt: patientWithAppointments.updatedAt.toISOString(),
      appointments: patientWithAppointments.appointments.map(appointment => ({
        ...appointment,
        schedule: appointment.schedule.toISOString(),
        createdAt: appointment.createdAt.toISOString(),
        updatedAt: appointment.updatedAt.toISOString(),
      })),
    } : null;

    return safePatientWithAppointments;
  } catch (error) {
    console.error('Error fetching patient and appointments:', error);
    throw new Error('Unable to fetch patient and appointments');
  }
}
