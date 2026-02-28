import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    try {
        const users = await prisma.user.findMany();
        const relatives = await prisma.relative.findMany();
        const tribes = await prisma.tribe.findMany();
        const clans = await prisma.clan.findMany();

        console.log('--- DATABASE STATUS ---');
        console.log(`Users: ${users.length}`);
        console.log(`Relatives: ${relatives.length}`);
        console.log(`Tribes: ${tribes.length}`);
        console.log(`Clans: ${clans.length}`);

        console.log('\n--- FIRST 5 RELATIVES ---');
        relatives.slice(0, 5).forEach(r => console.log(`- ${r.firstName} ${r.lastName}`));

        console.log('\n--- USER LINKS ---');
        users.forEach(u => console.log(`- ${u.name} (${u.email}): relativeId=${u.relativeId}`));

    } catch (err) {
        console.error('Prisma Error:', err);
    } finally {
        await prisma.$disconnect();
    }
}

main();
