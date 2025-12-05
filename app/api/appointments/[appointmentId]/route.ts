import prisma from '@/lib/prismadb';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  const { appointmentId, doctorName, schedule, note, status, specialtyName, cancellationReason } = body;

  try {
    const updatedAppointment = await prisma.appointment.update({
      where: {
        id: appointmentId,
      },
      data: {
        doctorName,
        schedule: new Date(schedule),
        note,
        status,
        cancellationReason,
        specialtyName,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json(updatedAppointment);
  } catch (error) {
    console.error('Error updating appointment:', error);
    return NextResponse.error();
  }
}


export async function DELETE(request: Request) {
  // Extract the doctorId from the URL or request body
  const { url } = request;
  const urlObject = new URL(url);
  const appointmentId = urlObject.pathname.split('/').pop(); // Assumes the ID is the last segment of the path

  if (!appointmentId) {
    return NextResponse.error();
  }

  try {
    // Perform the delete operation
    await prisma.appointment.delete({
      where: {
        id: appointmentId,
      },
    });

    return NextResponse.json({ message: 'Appointment deleted successfully' });
  } catch (error) {
    console.error('Error deleting appointment:', error);
    return NextResponse.error();
  }
}