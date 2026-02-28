import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function checkSystem() {
    const tribeCount = await prisma.tribe.count();
    const clanCount = await prisma.clan.count();

    console.log('--- SYSTEM DATA STATUS ---');
    console.log('Tribes:', tribeCount);
    console.log('Clans:', clanCount);
}

checkSystem().finally(() => prisma.$disconnect());
