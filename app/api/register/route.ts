import prisma from '@/lib/prismadb';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    const body = await request.json();
    const { cpf, rg, name } = body;

    console.log("Received request body:", body);

    try {
        const queryCondition: any = { OR: [] };

        if (cpf && cpf.trim() !== '') queryCondition.OR.push({ cpf });
        if (rg && rg.trim() !== '') queryCondition.OR.push({ rg });

        let existingUser = null;

        if (queryCondition.OR.length > 0) {
            existingUser = await prisma.user.findFirst({
                where: queryCondition
            });

            if (existingUser) {
                console.log("Existing user found:", existingUser);
                return NextResponse.json({ existingUser, created: false });
            }
        }

        // CREATE USER
        const newUser = await prisma.user.create({
            data: {
                cpf,
                rg,
            }
        });

        console.log("New user created:", newUser);

        // IMPORTANT: DO NOT USE CPF AS NAME
        const patientName = name && name.trim() !== '' ? name : "";

        // CREATE PATIENT
        const newPatient = await prisma.patient.create({
            data: {
                cpf,
                rg,
                name: patientName, 
                userId: newUser.id,

                email: '',
                phone: '',
                birthDate: null,
                gender: '',
                address: '',
                occupation: '',
                emergencyContactName: '',
                emergencyContactNumber: '',
                doctorName: '',
                insuranceProvider: '',
                insurancePolicyNumber: '',
                allergies: '',
                currentMedication: '',
                familyMedicalHistory: '',
                pastMedicalHistory: '',
                identificationType: '',
            }
        });

        console.log("New patient created:", newPatient);

        return NextResponse.json({ existingUser: newUser, created: true });

    } catch (error) {
        console.error("An error occurred:", error);
        return NextResponse.json({ error: 'An error occurred' }, { status: 500 });
    }
}
