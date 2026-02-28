import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function wipe() {
    console.log('--- STARTING TOTAL DATABASE WIPE ---');

    // High-level relations first
    await prisma.verificationRequest.deleteMany({});
    await prisma.comment.deleteMany({});
    await prisma.memory.deleteMany({});
    await prisma.eventRelative.deleteMany({});
    await prisma.event.deleteMany({});
    await prisma.partnership.deleteMany({});
    await prisma.photo.deleteMany({});

    // Mid-level
    await prisma.relative.deleteMany({});
    await prisma.user.deleteMany({});
    await prisma.clan.deleteMany({});
    await prisma.tribe.deleteMany({});

    // System
    await prisma.systemSettings.deleteMany({});

    console.log('--- DATABASE WIPED SUCCESSFULLY ---');
}

wipe().finally(() => prisma.$disconnect());
