import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function prune() {
    console.log('Starting data pruning...');

    try {
        // Order matters due to foreign key constraints
        console.log('Clearing EventRelative associations...');
        await prisma.eventRelative.deleteMany({});

        console.log('Clearing Memory associations...');
        await prisma.memory.deleteMany({});

        console.log('Clearing Partnership associations...');
        await prisma.partnership.deleteMany({});

        console.log('Clearing Relative nodes...');
        // We want to keep relatives that are actually linked to USERS if possible,
        // but the user specifically asked to "delete mock data".
        // The safest way is to delete relatives that don't have a userId or 
        // relatives that were part of the seed (Ismail Kato, etc.)

        // However, usually "delete mock data" implies a reset. 
        // Let's delete all Relatives EXCEPT those belonging to existing users.
        await prisma.relative.deleteMany({
            where: {
                userId: null
            }
        });

        console.log('Clearing Event records...');
        await prisma.event.deleteMany({});

        console.log('Clearing Clan records...');
        await prisma.clan.deleteMany({});

        console.log('Clearing Tribe records...');
        await prisma.tribe.deleteMany({});

        console.log('Data pruning completed successfully.');
    } catch (error) {
        console.error('Error during pruning:', error);
    } finally {
        await prisma.$disconnect();
    }
}

prune();
