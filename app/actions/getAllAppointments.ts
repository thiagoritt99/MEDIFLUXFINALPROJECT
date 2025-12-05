import prisma from '@/lib/prismadb';

export const getAllAppointmentList = async () => {
  try {
    // Fetch recent appointments sorted by creation date in descending order
    const appointments = await prisma.appointment.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Get the current date and time
    const now = new Date();

    const initialCounts = {
      scheduledCount: 0,
      pendingCount: 0,
      cancelledCount: 0,
      completedCount: 0,
    };

    // Count appointments by status and determine completed appointments
    const counts = appointments.reduce((acc, appointment) => {
      const appointmentDate = new Date(appointment.schedule);

      // Count appointments by status
      switch (appointment.status) {
        case 'scheduled':
          acc.scheduledCount++;
          break;
        case 'pending':
          acc.pendingCount++;
          break;
        case 'cancelled':
          acc.cancelledCount++;
          break
        case 'completed':
          acc.completedCount++;
          break;
      }
      return acc;
    }, initialCounts);

    // Prepare the response data
    const data = {
      totalCount: appointments.length,
      ...counts,
      documents: appointments,
    };

    return data; // or parseStringify(data) if you need to stringify the response
  } catch (error) {
    console.error('An error occurred while retrieving the recent appointments:', error);
    throw new Error('An error occurred while retrieving the recent appointments');
  }
};
