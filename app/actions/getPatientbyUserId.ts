
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getPatientByUserId(id:any) {
    return await prisma.patient.findFirst({
        where: {
            userId: id
        },
    });
}