
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getPatientById(id:any) {
    return await prisma.patient.findFirst({
        where: {
            id: id
        },
    });
}