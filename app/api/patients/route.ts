import prisma from '@/lib/prismadb'
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    const body = await request.json();

    const { cpf, rg, name, email, phone, birthDate, gender, address, occupation, emergencyContactName, emergencyContactNumber, doctorName, insuranceProvider, insurancePolicyNumber,
        allergies, currentMedication, familyMedicalHistory, pastMedicalHistory, identificationType, userId
     } = body;

    console.log("BODY IN THE ROUTE", body);

    // Find the patient based on userId and other identifying information
    const existingPatient = await prisma.patient.findFirst({
        where: {
            userId: userId,
        },
    });

    if (!existingPatient) {
        // If no existing patient is found, throw an error
        return NextResponse.json({ error: 'Patient not found.' }, { status: 404 });
    }

    // Update the existing patient's details
    const updatedPatient = await prisma.patient.update({
        where: {
            id: existingPatient.id, // Use the unique id of the patient to update
        },
        data: {
            cpf,
            rg,
            name,
            email,
            phone,
            birthDate,
            gender,
            address,
            occupation,
            emergencyContactName,
            emergencyContactNumber,
            doctorName,
            insuranceProvider,
            insurancePolicyNumber,
            allergies,
            currentMedication,
            familyMedicalHistory,
            pastMedicalHistory,
            identificationType,
        },
    });

    return NextResponse.json(updatedPatient);
}
