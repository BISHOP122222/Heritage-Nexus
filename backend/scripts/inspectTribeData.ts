import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
    // Get user and their relative
    const user = await prisma.user.findFirst({ include: { relative: true } });
    console.log('User:', user?.name, '| relativeId:', user?.relativeId);
    console.log('Relative fields:', user?.relative);

    // Get families - show all relatives and their tribe/clan
    const allRelatives = await prisma.relative.findMany({
        select: { id: true, firstName: true, lastName: true, tribeId: true, clanId: true }
    });
    console.log('\nAll relatives:');
    allRelatives.forEach(r => console.log(`- ${r.firstName} ${r.lastName} | tribe: ${r.tribeId} | clan: ${r.clanId}`));

    // Check available tribes
    const tribes = await prisma.tribe.findMany({ select: { id: true, name: true }, take: 10 });
    console.log('\nSample Tribes:');
    tribes.forEach(t => console.log(`- ${t.name} (${t.id})`));

    await prisma.$disconnect();
}
main();
