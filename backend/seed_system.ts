import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
import bcrypt from 'bcryptjs';

async function seedSystem() {
    console.log('Seeding Heritage System Infrastructure...');

    // Tribe: Buganda
    const buganda = await prisma.tribe.upsert({
        where: { name: 'Buganda' },
        update: {},
        create: {
            name: 'Buganda',
            description: 'The largest of the traditional kingdoms in present-day Uganda.',
            history: 'The Kingdom of Buganda has a long and storied history, dating back to the 14th century.',
            totem: 'Monkey (Nkima)',
            password: await bcrypt.hash('heritage123', 10),
        },
    });

    // Clan: Nkima
    await prisma.clan.upsert({
        where: {
            name_tribeId: {
                name: 'Nkima (Monkey)',
                tribeId: buganda.id
            }
        },
        update: {},
        create: {
            name: 'Nkima (Monkey)',
            description: 'One of the oldest and most respected clans in Buganda.',
            totem: 'Nkima',
            tribeId: buganda.id,
        },
    });

    // Tribe: Toro
    const toro = await prisma.tribe.upsert({
        where: { name: 'Toro' },
        update: {},
        create: {
            name: 'Toro',
            description: 'A kingdom in western Uganda.',
            history: 'Founded by Prince Olimi I.',
            totem: 'Lion',
            password: await bcrypt.hash('heritage123', 10),
        },
    });

    // System Settings
    await prisma.systemSettings.create({
        data: {
            appName: 'Heritage Nexus',
            organizationName: 'Heritage Foundation',
            discoveryGoal: 1000,
            preservationRate: 0
        }
    });

    console.log('Tribes and Clans seeded successfully.');
}

seedSystem().finally(() => prisma.$disconnect());
