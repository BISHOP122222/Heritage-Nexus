import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
    const allRelatives = await prisma.relative.findMany({
        select: { id: true, firstName: true, lastName: true, tribeId: true, clanId: true, userId: true }
    });
    console.log('Relatives:');
    allRelatives.forEach(r => console.log(`${r.firstName} ${r.lastName} | tribeId: ${r.tribeId} | clanId: ${r.clanId} | userId: ${r.userId}`));

    const tribes = await prisma.tribe.findMany({ select: { id: true, name: true } });
    console.log('\nTribes:');
    tribes.forEach(t => console.log(`${t.name} | id: ${t.id}`));

    await prisma.$disconnect();
}
main();
