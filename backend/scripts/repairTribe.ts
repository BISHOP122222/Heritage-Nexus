import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function repair() {
    console.log('=== TRIBE REPAIR SCRIPT ===\n');

    // Show available tribes
    const tribes = await prisma.tribe.findMany({ select: { id: true, name: true } });
    if (tribes.length === 0) {
        console.log('No tribes found in the database. Please add a tribe first via the Tribes & Clans section.');
        await prisma.$disconnect();
        return;
    }
    console.log('Available tribes:');
    tribes.forEach((t, i) => console.log(`  [${i}] ${t.name}  (id: ${t.id})`));

    // Find the user and their relative
    const user = await prisma.user.findFirst({ include: { relative: true } });
    if (!user || !user.relative) {
        console.log('\nNo linked user/relative found.');
        await prisma.$disconnect();
        return;
    }
    console.log(`\nTarget relative: ${user.relative.firstName} ${user.relative.lastName} (id: ${user.relative.id})`);
    console.log(`Current tribeId: ${user.relative.tribeId ?? 'NULL'}`);

    if (user.relative.tribeId) {
        console.log('\nRelative already has a tribe. No repair needed.');
        await prisma.$disconnect();
        return;
    }

    // Assign the first available tribe (safest default)
    const firstTribe = tribes[0];
    await prisma.relative.update({
        where: { id: user.relative.id },
        data: { tribeId: firstTribe.id }
    });
    console.log(`\n✅ Assigned tribe "${firstTribe.name}" to ${user.relative.firstName} ${user.relative.lastName}.`);
    console.log('   You can change this from Profile Settings in the app.');

    await prisma.$disconnect();
}

repair();
