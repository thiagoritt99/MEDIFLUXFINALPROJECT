
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getDoctorById(id:any) {
    return await prisma.doctor.findFirst({
        where: {
            id: id
        },
    });
}