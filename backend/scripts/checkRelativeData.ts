import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
    const users = await prisma.user.findMany({ include: { relative: { include: { tribe: true, clan: true } } } });
    users.forEach(u => {
        console.log(`User: ${u.name} | relativeId: ${u.relativeId}`);
        if (u.relative) {
            console.log(`  Relative: ${u.relative.firstName} ${u.relative.lastName}`);
            console.log(`  tribeId: ${u.relative.tribeId}`);
            console.log(`  tribe: ${u.relative.tribe?.name ?? 'NULL'}`);
            console.log(`  clanId: ${u.relative.clanId}`);
            console.log(`  clan: ${u.relative.clan?.name ?? 'NULL'}`);
            console.log(`  totem: ${u.relative.totem}`);
        } else {
            console.log(`  relative: NOT LINKED`);
        }
    });
    await prisma.$disconnect();
}
main();
