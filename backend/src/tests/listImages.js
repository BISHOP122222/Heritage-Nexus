const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        const relatives = await prisma.relative.findMany({
            select: {
                id: true,
                firstName: true,
                lastName: true,
                imageUrl: true
            }
        });
        console.log('Relatives and their images:');
        relatives.forEach(r => {
            console.log(`${r.firstName} ${r.lastName} (${r.id}): ${r.imageUrl}`);
        });
    } catch (err) {
        console.error(err);
    } finally {
        await prisma.$disconnect();
    }
}
main();
