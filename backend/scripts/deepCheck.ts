import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const users = await prisma.user.findMany({ include: { relative: true } });
    const relatives = await prisma.relative.findMany({ include: { user: true } });

    console.log('--- USERS ---');
    users.forEach(u => {
        console.log(`User: ${u.name} | ID: ${u.id}`);
        console.log(`  relativeId (direct field): ${u.relativeId}`);
        console.log(`  relative (relation): ${u.relative ? u.relative.firstName + ' ' + u.relative.lastName : 'NONE'}`);
    });

    console.log('\n--- RELATIVES ---');
    relatives.forEach(r => {
        console.log(`Relative: ${r.firstName} ${r.lastName} | ID: ${r.id}`);
        console.log(`  userId (field): ${r.userId}`);
        console.log(`  user (relation): ${r.user ? r.user.name : 'NONE'}`);
    });

    await prisma.$disconnect();
}

main();
