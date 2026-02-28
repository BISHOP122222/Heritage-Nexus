import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    try {
        const result = await prisma.$queryRaw`SELECT name FROM sqlite_master WHERE type='table';`;
        console.log('Tables:', result);

        const users = await prisma.user.findMany({ include: { relative: true } });
        console.log('\nUsers:');
        users.forEach(u => console.log(`- ${u.name} | relativeId: ${u.relativeId} | Link: ${u.relative ? u.relative.firstName : 'NONE'}`));

        const relatives = await prisma.relative.findMany();
        console.log('\nRelatives:');
        relatives.forEach(r => console.log(`- ${r.firstName} ${r.lastName} (ID: ${r.id})`));

    } catch (err) {
        console.error(err);
    } finally {
        await prisma.$disconnect();
    }
}

main();
