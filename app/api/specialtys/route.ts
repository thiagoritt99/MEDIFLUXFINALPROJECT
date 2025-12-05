import prisma from '@/lib/prismadb'
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    const body = await request.json();

    const { 
      name,
      description,
      cost,
      price
     } = body;

    console.log("BODY IN THE ROUTE",body)

    const user = await prisma.specialty.create({
        data: { 
          name,
          description,
          cost,
          price
        }
    });

    return NextResponse.json(user);
}


export async function GET() {
  const specialtys = await prisma.specialty.findMany();
  return new Response(JSON.stringify(specialtys), {
      headers: { 'Content-Type': 'application/json' }
  });
}
