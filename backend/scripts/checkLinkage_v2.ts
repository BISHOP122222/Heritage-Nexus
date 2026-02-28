import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkLinkage() {
    try {
        const users = await prisma.user.findMany();
        const relatives = await prisma.relative.findMany();

        console.log('--- USERS ---');
        users.forEach(u => console.log(`ID: ${u.id} | Name: ${u.name} | relativeId: ${u.relativeId}`));

        console.log('\n--- RELATIVES ---');
        relatives.forEach(r => console.log(`ID: ${r.id} | Name: ${r.firstName} ${r.lastName} | userId: ${r.userId}`));

    } catch (err) {
        console.error(err);
    } finally {
        await prisma.$disconnect();
    }
}

checkLinkage();
