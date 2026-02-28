const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
    try {
        const relatives = await prisma.relative.findMany({
            where: {
                firstName: { contains: 'kato' }
            }
        });

        if (relatives.length > 0) {
            console.log('Found relatives:', JSON.stringify(relatives, null, 2));
        } else {
            console.log('Kato not found');
            // List all relatives to see what's there
            const all = await prisma.relative.findMany({ take: 10 });
            console.log('First 10 relatives:', JSON.stringify(all.map(r => r.firstName), null, 2));
        }
    } catch (err) {
        console.error('Error:', err);
    } finally {
        await prisma.$disconnect();
    }
}

main();
