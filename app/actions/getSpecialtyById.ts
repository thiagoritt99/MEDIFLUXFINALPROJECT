
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getSpecialtyById(id:string) {
    return await prisma.specialty.findFirst({
        where: {
            id: id
        },
    });
}