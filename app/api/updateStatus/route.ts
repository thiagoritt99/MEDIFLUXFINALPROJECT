import prisma from '@/lib/prismadb';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    // Get the current UTC time
    const nowUtc = new Date();
    
    // Convert UTC time to Brasília Time (UTC-3)
    const nowBrt = new Date(nowUtc.getTime() - (3 * 60 * 60 * 1000)); // Subtract 3 hours

    console.log("CURRENT UTC TIME:", nowUtc.toISOString());
    console.log("BRASÍLIA TIME:", nowBrt.toISOString());

    // Update status for all appointments scheduled before Brasília Time that are not cancelled
    await prisma.appointment.updateMany({
      where: {
        status: {
          in: ['scheduled', 'pending'], // Add other statuses if necessary
        },
        schedule: {
          lt: nowBrt, // Use the Brasília Time
        },
      },
      data: {
        status: 'completed',
      },
    });

    return NextResponse.json({ message: 'Appointments updated to completed' });
  } catch (error) {
    console.error('Error updating appointments:', error);
    return NextResponse.error();
  }
}
