import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function heal() {
    console.log('--- HEALING USER-RELATIVE LINKAGE ---');

    try {
        // Find all relatives that have a userId but the user doesn't have that relativeId
        const relatives = await prisma.relative.findMany({
            where: {
                userId: { not: null }
            },
            include: {
                user: true
            }
        });

        console.log(`Found ${relatives.length} relatives with linked users.`);

        for (const relative of relatives) {
            if (relative.userId && relative.user && relative.user.relativeId !== relative.id) {
                console.log(`Fixing User: ${relative.user.name} (${relative.user.email})`);
                console.log(`  Current relativeId: ${relative.user.relativeId}`);
                console.log(`  Correct relativeId: ${relative.id}`);

                await prisma.user.update({
                    where: { id: relative.userId },
                    data: { relativeId: relative.id }
                });

                console.log(`  ✅ Fixed!`);
            } else {
                console.log(`User: ${relative.user?.name} is already correctly linked.`);
            }
        }

        console.log('\n--- HEALING COMPLETE ---');
    } catch (err) {
        console.error('Heal Error:', err);
    } finally {
        await prisma.$disconnect();
    }
}

heal();
