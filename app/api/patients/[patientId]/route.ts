import prisma from '@/lib/prismadb';
import { NextResponse } from 'next/server';

export async function DELETE(request: Request) {
  // Extract the doctorId from the URL or request body
  const { url } = request;
  const urlObject = new URL(url);
  const patientId = urlObject.pathname.split('/').pop();
  const userId = urlObject.searchParams.get('userId');

  if (!patientId || !userId) {
    return NextResponse.error();
  }

  try {
    // Perform the delete operation
    await prisma.patient.delete({
      where: {
        id: patientId,
      },
    });
    await prisma.user.delete({
        where: {
          id: userId,
        },
      });

    return NextResponse.json({ message: 'Doctor deleted successfully' });
  } catch (error) {
    console.error('Error deleting Patient:', error);
    return NextResponse.error();
  }
}