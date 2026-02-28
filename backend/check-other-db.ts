import { PrismaClient } from '@prisma/client';

async function checkOtherDb() {
    // We override the DATABASE_URL environment variable temporarily
    process.env.DATABASE_URL = 'file:./prisma/prisma/heritage.db';
    const prisma = new PrismaClient({
        datasources: {
            db: {
                url: 'file:./prisma/prisma/heritage.db',
            },
        },
    });

    try {
        const userCount = await prisma.user.count();
        const users = await prisma.user.findMany({ select: { email: true, role: true } });
        console.log(`Other DB User count: ${userCount}`);
        console.log('Other DB Users:', JSON.stringify(users, null, 2));
    } catch (err) {
        console.error('Error checking other DB:', err);
    } finally {
        await prisma.$disconnect();
    }
}

checkOtherDb();
