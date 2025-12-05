import prisma from '@/lib/prismadb';
import { NextResponse } from 'next/server';

export async function PUT(request: Request) {
  const body = await request.json();
  const { name, email, phone, doctorId } = body;

  try {
    const updatedDoctor = await prisma.doctor.update({
      where: {
        id: doctorId,
      },
      data: {
        name,
        email,
        phone,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json(updatedDoctor);
  } catch (error) {
    console.error('Error updating doctor:', error);
    return NextResponse.error();
  }
}

export async function DELETE(request: Request) {
  // Extract the doctorId from the URL or request body
  const { url } = request;
  const urlObject = new URL(url);
  const doctorId = urlObject.pathname.split('/').pop(); // Assumes the ID is the last segment of the path

  if (!doctorId) {
    return NextResponse.error();
  }

  try {
    // Perform the delete operation
    await prisma.doctor.delete({
      where: {
        id: doctorId,
      },
    });

    return NextResponse.json({ message: 'Doctor deleted successfully' });
  } catch (error) {
    console.error('Error deleting doctor:', error);
    return NextResponse.error();
  }
}