import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    console.log('Wiping all data from Heritage System...');

    // Delete in order to respect foreign key constraints
    await prisma.notification.deleteMany({});
    await prisma.comment.deleteMany({});
    await prisma.memory.deleteMany({});
    await prisma.eventRelative.deleteMany({});
    await prisma.event.deleteMany({});
    await prisma.partnership.deleteMany({});
    await prisma.verificationRequest.deleteMany({});
    await prisma.photo.deleteMany({});
    await prisma.relative.deleteMany({});
    await prisma.clan.deleteMany({});
    await prisma.tribe.deleteMany({});
    await prisma.user.deleteMany({});
    await prisma.knowledgeBase.deleteMany({});
    await prisma.systemSettings.deleteMany({});

    console.log('All data wiped successfully.');
}

main()
    .catch((e) => {
        console.error('Error wiping data:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
