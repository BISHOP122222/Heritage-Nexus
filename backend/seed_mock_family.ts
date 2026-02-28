import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('--- SEEDING MOCK FAMILY TREE ---');

    // 1. Create Tribe/Clan
    const tribe = await prisma.tribe.upsert({
        where: { name: 'Mock Tribe' },
        update: {},
        create: { name: 'Mock Tribe', description: 'For Visual Verification' },
    });

    const clan = await prisma.clan.upsert({
        where: { name_tribeId: { name: 'Mock Clan', tribeId: tribe.id } },
        update: {},
        create: { name: 'Mock Clan', tribeId: tribe.id },
    });

    // 2. Create User (Milan Johnso)
    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('password123', salt);

    const user = await prisma.user.upsert({
        where: { email: 'milanjohnso09@gmail.com' },
        update: { onboardingStep: 4, hasCompletedOnboarding: true },
        create: {
            email: 'milanjohnso09@gmail.com',
            password,
            name: 'Milan Johnso',
            onboardingStep: 4,
            hasCompletedOnboarding: true,
            role: 'USER',
        },
    });

    // 3. Create Root Parents (Wilson & Moneca)
    const wilson = await prisma.relative.create({
        data: {
            firstName: 'Banyangiraki',
            lastName: 'Wilson',
            gender: 'MALE',
            dateOfBirth: new Date('1970-01-01'),
            dateOfDeath: new Date('2008-01-01'),
            isAlive: false,
            tribeId: tribe.id,
            clanId: clan.id,
        },
    });

    const moneca = await prisma.relative.create({
        data: {
            firstName: 'Abarinde',
            lastName: 'Moneca',
            gender: 'FEMALE',
            dateOfBirth: new Date('1975-01-01'),
            isAlive: true,
            tribeId: tribe.id,
            clanId: clan.id,
        },
    });

    // Marriage: Wilson & Moneca
    await prisma.partnership.create({
        data: {
            personAId: wilson.id,
            personBId: moneca.id,
            type: 'MARRIAGE',
        },
    });

    // 4. Create Children (Generation 2)

    // 4a. Gerald (1990) - SON-IN-LAW
    const gerald = await prisma.relative.create({
        data: {
            firstName: 'Gerald',
            lastName: '',
            gender: 'MALE',
            dateOfBirth: new Date('1990-01-01'),
            isAlive: true,
            tribeId: tribe.id,
            clanId: clan.id,
        },
    });

    // Gerald's Spouse: Atuhaire Sonia (1994) - DAUGHTER
    const sonia = await prisma.relative.create({
        data: {
            firstName: 'Atuhaire',
            lastName: 'Sonia',
            gender: 'FEMALE',
            dateOfBirth: new Date('1994-01-01'),
            isAlive: true,
            fatherId: wilson.id,
            motherId: moneca.id,
            tribeId: tribe.id,
            clanId: clan.id,
        },
    });

    await prisma.partnership.create({
        data: {
            personAId: gerald.id,
            personBId: sonia.id,
            type: 'MARRIAGE',
        },
    });

    // 4b. Akampurira Shallot (2000)
    const shallot = await prisma.relative.create({
        data: {
            firstName: 'Akampurira',
            lastName: 'Shallot',
            gender: 'FEMALE',
            dateOfBirth: new Date('2000-01-01'),
            isAlive: true,
            fatherId: wilson.id,
            motherId: moneca.id,
            tribeId: tribe.id,
            clanId: clan.id,
        },
    });

    // 4c. omodi Ivan (1998) - PARTNER of Shallot
    const ivan = await prisma.relative.create({
        data: {
            firstName: 'omodi',
            lastName: 'Ivan',
            gender: 'MALE',
            dateOfBirth: new Date('1998-01-01'),
            isAlive: true,
            tribeId: tribe.id,
            clanId: clan.id,
        },
    });

    // Partnership: Shallot & Ivan
    await prisma.partnership.create({
        data: {
            personAId: shallot.id,
            personBId: ivan.id,
            type: 'MARRIAGE',
        },
    });

    // 4d. Milan Johnso (2002) - THE USER
    const milan = await prisma.relative.create({
        data: {
            firstName: 'Milan',
            lastName: 'Johnso',
            gender: 'MALE',
            dateOfBirth: new Date('2002-01-01'),
            isAlive: true,
            fatherId: wilson.id,
            motherId: moneca.id,
            tribeId: tribe.id,
            clanId: clan.id,
        },
    });

    // Link relative to user
    await prisma.user.update({
        where: { id: user.id },
        data: { relativeId: milan.id }
    });


    // 5. Create Grandchildren (Generation 3)

    // 5a. Gerald & Sonia's Kids
    await prisma.relative.create({
        data: {
            firstName: 'Nyangoma',
            lastName: '',
            gender: 'FEMALE',
            dateOfBirth: new Date('2020-01-01'),
            isAlive: true,
            fatherId: gerald.id,
            motherId: sonia.id,
            tribeId: tribe.id,
            clanId: clan.id,
        },
    });

    await prisma.relative.create({
        data: {
            firstName: 'Nyakato',
            lastName: '',
            gender: 'FEMALE',
            dateOfBirth: new Date('2020-01-01'),
            isAlive: true,
            fatherId: gerald.id,
            motherId: sonia.id,
            tribeId: tribe.id,
            clanId: clan.id,
        },
    });

    // 5b. Shallot & Ivan's Kid (Ojay Wilmer)
    await prisma.relative.create({
        data: {
            firstName: 'Ojay',
            lastName: 'Wilmer',
            gender: 'MALE',
            dateOfBirth: new Date('2022-01-01'),
            isAlive: true,
            fatherId: ivan.id,
            motherId: shallot.id,
            tribeId: tribe.id,
            clanId: clan.id,
        },
    });

    console.log('--- MOCK SEEDING COMPLETE ---');
}

main()
    .catch((e) => {
        console.error(e);
        // @ts-ignore
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
