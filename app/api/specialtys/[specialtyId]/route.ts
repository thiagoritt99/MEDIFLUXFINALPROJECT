import prisma from '@/lib/prismadb';
import { NextResponse } from 'next/server';

export async function PUT(request: Request) {
  const body = await request.json();
  const { name, description, cost, price, specialtyId } = body;

  try {
    const updatedDoctor = await prisma.specialty.update({
      where: {
        id: specialtyId,
      },
      data: {
        name,
        description,
        cost,
        price,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json(updatedDoctor);
  } catch (error) {
    console.error('Error updating specialty:', error);
    return NextResponse.error();
  }
}

export async function DELETE(request: Request) {
  // Extract the specialtyId from the URL or request body
  const { url } = request;
  const urlObject = new URL(url);
  const specialtyId = urlObject.pathname.split('/').pop(); // Assumes the ID is the last segment of the path

  if (!specialtyId) {
    return NextResponse.error();
  }

  try {
    // Perform the delete operation
    await prisma.specialty.delete({
      where: {
        id: specialtyId,
      },
    });

    return NextResponse.json({ message: 'Doctor deleted successfully' });
  } catch (error) {
    console.error('Error deleting specialty:', error);
    return NextResponse.error();
  }
}