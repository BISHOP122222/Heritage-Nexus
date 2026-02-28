import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
    const users = await prisma.user.findMany();
    users.forEach(u => {
        console.log(`User: ${u.name}`);
        console.log(`  relativeId: ${u.relativeId ? '✅ ' + u.relativeId : '❌ NULL'}`);
    });
    const relatives = await prisma.relative.findMany();
    relatives.forEach(r => {
        console.log(`\nRelative: ${r.firstName} ${r.lastName} | ID: ${r.id} | userId: ${r.userId}`);
    });
    await prisma.$disconnect();
}
main();
