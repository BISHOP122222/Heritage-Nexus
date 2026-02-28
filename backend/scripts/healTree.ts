import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function heal() {
    console.log('--- STARTING HEAL PROCESS FOR FAMILY TREE ---');
    try {
        // Find relatives where BOTH parents are set
        const relatives = await prisma.relative.findMany({
            where: {
                fatherId: { not: null },
                motherId: { not: null }
            },
            select: { id: true, firstName: true, lastName: true, fatherId: true, motherId: true }
        });

        console.log(`Checking ${relatives.length} relatives with both parents...`);

        let fixedCount = 0;
        for (const rel of relatives) {
            const fatherId = rel.fatherId!;
            const motherId = rel.motherId!;

            // Check if partnership exists
            const existing = await (prisma.partnership as any).findFirst({
                where: {
                    OR: [
                        { personAId: fatherId, personBId: motherId },
                        { personAId: motherId, personBId: fatherId }
                    ]
                }
            });

            if (!existing) {
                console.log(`[FIX] Creating missing partnership between Father(${fatherId}) and Mother(${motherId}) for child ${rel.firstName} ${rel.lastName}`);
                await (prisma.partnership as any).create({
                    data: {
                        personAId: fatherId,
                        personBId: motherId,
                        type: 'MARRIAGE'
                    }
                });
                fixedCount++;
            }
        }

        console.log(`\nHeal completed. Fixed ${fixedCount} missing partnerships.`);

    } catch (err) {
        console.error('Heal failed:', err);
    } finally {
        await prisma.$disconnect();
    }
}

heal();
