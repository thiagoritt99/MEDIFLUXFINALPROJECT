
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getAllSpecialties() {
    return await prisma.specialty.findMany();
}