
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getAllPatients() {
    return await prisma.patient.findMany();
}