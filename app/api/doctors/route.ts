import prisma from '@/lib/prismadb'
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    const body = await request.json();

    const { 
      name,
      email,
      phone
     } = body;

    console.log("BODY IN THE ROUTE",body)

    const user = await prisma.doctor.create({
        data: { 
          name,
          email,
          phone
        }
    });

    return NextResponse.json(user);
}

export async function GET() {
    const doctors = await prisma.doctor.findMany();
    return new Response(JSON.stringify(doctors), {
        headers: { 'Content-Type': 'application/json' }
    });
}
