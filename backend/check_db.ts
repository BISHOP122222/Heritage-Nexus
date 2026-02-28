import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function check() {
    const userCount = await prisma.user.count();
    const relativeCount = await prisma.relative.count();
    const partnershipCount = await prisma.partnership.count();

    console.log('--- DATABASE STATUS ---');
    console.log('Users:', userCount);
    console.log('Relatives:', relativeCount);
    console.log('Partnerships:', partnershipCount);

    if (relativeCount > 0) {
        const relatives = await prisma.relative.findMany({
            select: { id: true, firstName: true, lastName: true, userId: true }
        });
        console.log('Relatives Detail:', relatives);
    }
}

check().finally(() => prisma.$disconnect());
