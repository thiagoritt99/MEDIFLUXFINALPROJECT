// /app/actions/updateAppointmentStatus.ts

import prisma from '@/lib/prismadb';

export async function useAppointmentStatus(appointmentId: string, status: string) {
  try {
    const updatedAppointment = await prisma.appointment.update({
      where: {
        id: appointmentId,
      },
      data: {
        status,
        updatedAt: new Date(),
      },
    });
    return updatedAppointment;
  } catch (error) {
    console.error('Error updating appointment status:', error);
    throw new Error('Failed to update appointment status');
  }
}
