
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getAllDoctors() {
    return await prisma.doctor.findMany();
}
