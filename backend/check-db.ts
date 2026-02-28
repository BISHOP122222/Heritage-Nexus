import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkDb() {
    try {
        const userCount = await prisma.user.count();
        const users = await prisma.user.findMany({ select: { email: true, role: true } });
        console.log(`User count: ${userCount}`);
        console.log('Users:', JSON.stringify(users, null, 2));

        const relativeCount = await prisma.relative.count();
        console.log(`Relative count: ${relativeCount}`);
    } catch (err) {
        console.error('Error checking DB:', err);
    } finally {
        await prisma.$disconnect();
    }
}

checkDb();
