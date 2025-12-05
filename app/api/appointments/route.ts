import prisma from '@/lib/prismadb'
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    const body = await request.json();

    const { 
        userId,
        patientId,
        doctorId,
        specialtyId,
        patientName,
        note,
        patient,
        doctorName,
        specialtyName,
        reason,
        schedule,
        status,
     } = body;

    console.log("BODY IN THE ROUTE",body)

    const user = await prisma.appointment.create({
        data: {
            userId,
            patientId,
            doctorId,
            specialtyId,
            patientName,
            note,
            patient,
            doctorName,
            specialtyName,
            reason,
            schedule,
            status,
        }
    });

    return NextResponse.json(user);
}


export async function PUT(request: Request) {
    const body = await request.json();
    const { appointmentId, appointment } = body;
  
    try {
      const updatedAppointment = await prisma.appointment.update({
        where: {
          id: appointmentId,
        },
        data: {
          ...appointment,
          updatedAt: new Date(),
        },
      });
  
      return NextResponse.json(updatedAppointment);
    } catch (error) {
      console.error('Error updating appointment:', error);
      return NextResponse.error();
    }
  }