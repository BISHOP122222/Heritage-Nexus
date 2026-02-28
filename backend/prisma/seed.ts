import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    console.log('Seeding Heritage System (Rich Data)...');

    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Clear existing data (optional, but good for clean seed)
    // Note: In SQLite we might need to be careful with foreign keys
    await (prisma.comment as any).deleteMany({});
    await (prisma.memory as any).deleteMany({});
    await (prisma.eventRelative as any).deleteMany({});
    await (prisma.event as any).deleteMany({});
    await (prisma.partnership as any).deleteMany({});
    await (prisma.relative as any).deleteMany({});
    await (prisma.clan as any).deleteMany({});
    await (prisma.tribe as any).deleteMany({});
    await (prisma.user as any).deleteMany({});

    const admin = await prisma.user.create({
        data: {
            email: 'milanjohnson09@gmail.com',
            name: 'Ismail Kato',
            password: hashedPassword,
            role: 'ADMIN',
            hasCompletedOnboarding: true
        },
    });

    const tribe = await (prisma.tribe as any).create({
        data: {
            name: 'Buganda',
            description: 'The largest of the traditional kingdoms in present-day Uganda.',
            history: 'The Kingdom of Buganda has a long and storied history, dating back to the 14th century. It is known for its sophisticated administrative system and rich cultural traditions.',
            totem: 'Monkey (Nkima)',
            password: await bcrypt.hash('heritage123', 10),
        },
    });

    const clan = await (prisma.clan as any).create({
        data: {
            name: 'Nkima (Monkey)',
            description: 'One of the oldest and most respected clans in Buganda.',
            totem: 'Nkima',
            tribeId: tribe.id,
        },
    });

    // Generation 1: Patriarchs
    const patriarch = await (prisma.relative as any).create({
        data: {
            firstName: 'Ismail',
            lastName: 'Kato',
            gender: 'MALE',
            dateOfBirth: new Date('1945-05-12'),
            isAlive: true,
            isVerified: true,
            tribeId: tribe.id,
            clanId: clan.id,
            bio: 'The root of our family tree, a man of great wisdom and strength who built our family legacy from nothing.',
            imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop'
        }
    });

    const matriarch = await (prisma.relative as any).create({
        data: {
            firstName: 'Sarah',
            lastName: 'Namazzi',
            gender: 'FEMALE',
            dateOfBirth: new Date('1950-08-20'),
            isAlive: true,
            isVerified: true,
            tribeId: tribe.id,
            clanId: clan.id,
            imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&h=200&auto=format&fit=crop'
        }
    });

    await (prisma.partnership as any).create({
        data: {
            personAId: patriarch.id,
            personBId: matriarch.id,
            type: 'MARRIAGE',
            startDate: new Date('1970-01-01')
        }
    });

    // Generation 2: Children for Patriarch
    const son1 = await (prisma.relative as any).create({
        data: {
            firstName: 'John',
            lastName: 'Sserwadda',
            gender: 'MALE',
            dateOfBirth: new Date('1975-03-15'),
            fatherId: patriarch.id,
            motherId: matriarch.id,
            isAlive: true,
            isVerified: true,
            tribeId: tribe.id,
            clanId: clan.id,
            imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop'
        }
    });

    const daughter1 = await (prisma.relative as any).create({
        data: {
            firstName: 'Mary',
            lastName: 'Nakato',
            gender: 'FEMALE',
            dateOfBirth: new Date('1980-11-25'),
            fatherId: patriarch.id,
            motherId: matriarch.id,
            isAlive: true,
            isVerified: true,
            tribeId: tribe.id,
            clanId: clan.id,
            imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop'
        }
    });

    // Spouse for John (son1)
    const son1Spouse = await (prisma.relative as any).create({
        data: {
            firstName: 'Grace',
            lastName: 'Nanteza',
            gender: 'FEMALE',
            dateOfBirth: new Date('1978-05-10'),
            isAlive: true,
            isVerified: true,
            tribeId: tribe.id,
            imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&h=200&auto=format&fit=crop'
        }
    });

    await (prisma.partnership as any).create({
        data: {
            personAId: son1.id,
            personBId: son1Spouse.id,
            type: 'MARRIAGE'
        }
    });

    // Generation 3: Grandchildren (John's children)
    const grandson1 = await (prisma.relative as any).create({
        data: {
            firstName: 'Peter',
            lastName: 'Kato',
            gender: 'MALE',
            dateOfBirth: new Date('2005-06-10'),
            fatherId: son1.id,
            motherId: son1Spouse.id,
            isAlive: true,
            isVerified: false,
            tribeId: tribe.id,
            clanId: clan.id,
            imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&h=200&auto=format&fit=crop'
        }
    });

    const granddaughter1 = await (prisma.relative as any).create({
        data: {
            firstName: 'Alice',
            lastName: 'Namazzi',
            gender: 'FEMALE',
            dateOfBirth: new Date('2008-09-22'),
            fatherId: son1.id,
            motherId: son1Spouse.id,
            isAlive: true,
            isVerified: false,
            tribeId: tribe.id,
            clanId: clan.id,
            imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&h=200&auto=format&fit=crop'
        }
    });

    // Memories for visual flair
    await (prisma.memory as any).createMany({
        data: [
            {
                title: 'Family Reunion 2024',
                description: 'A beautiful gathering of all generations at the lakeside estate.',
                imageUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop',
                relativeId: patriarch.id,
                date: new Date('2024-12-25')
            },
            {
                title: 'John\'s Graduation',
                description: 'A proud moment for the entire family as John completed his Master\'s degree.',
                imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop',
                relativeId: son1.id,
                date: new Date('1998-05-20')
            }
        ]
    });

    // System Stats Simulation
    await (prisma.systemSettings as any).create({
        data: {
            appName: 'Heritage Nexus',
            organizationName: 'Kato Family Trust',
            discoveryGoal: 1000,
            preservationRate: 95
        }
    });

    console.log('Rich family heritage data seeded successfully.');
}

main()
    .catch((e) => {
        console.error('Error detail:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
