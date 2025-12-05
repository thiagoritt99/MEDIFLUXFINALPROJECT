
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getUserById(id:string) {
    return await prisma.user.findUnique({
        where: {
            id: id,
        },
    });
}