import { PrismaClient } from '@prisma/client';
import path from 'path';

async function checkOtherDb() {
    const dbPath = path.resolve(process.cwd(), 'prisma/prisma/heritage.db');
    console.log(`Checking absolute path: ${dbPath}`);

    const prisma = new PrismaClient({
        datasources: {
            db: {
                url: `file:${dbPath}`,
            },
        },
    });

    try {
        const userCount = await prisma.user.count();
        const users = await prisma.user.findMany({ select: { email: true, name: true, role: true } });
        console.log(`Other DB User count: ${userCount}`);
        console.log('Other DB Users:', JSON.stringify(users, null, 2));
    } catch (err: any) {
        console.error('Error checking other DB:', err.message);
    } finally {
        await prisma.$disconnect();
    }
}

checkOtherDb();
