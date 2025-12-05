
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getAppointmentById(id:string) {
    return await prisma.appointment.findUnique({
        where: {
            id: id,
        },
    });
}