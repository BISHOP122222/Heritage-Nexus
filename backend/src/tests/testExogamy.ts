import { PrismaClient } from '@prisma/client';
import { deduceComplexRelationships } from '../services/reasoningEngine';

const prisma = new PrismaClient();

async function testExogamy() {
    console.log('--- Testing Clan Exogamy Logic ---');

    try {
        // 1. Create a Tribe and a Clan
        const tribe = await prisma.tribe.upsert({
            where: { name: 'Test Tribe' },
            update: {},
            create: { name: 'Test Tribe' }
        });

        const clan = await prisma.clan.upsert({
            where: { name_tribeId: { name: 'Test Clan', tribeId: tribe.id } },
            update: {},
            create: { name: 'Test Clan', tribeId: tribe.id }
        });

        // 2. Create two relatives in the same clan
        const personA = await prisma.relative.create({
            data: { firstName: 'Person', lastName: 'A', clanId: clan.id, gender: 'MALE' }
        });

        const personB = await prisma.relative.create({
            data: { firstName: 'Person', lastName: 'B', clanId: clan.id, gender: 'FEMALE' }
        });

        // 3. Create a partnership between them (Violation)
        await prisma.partnership.create({
            data: { personAId: personA.id, personBId: personB.id, type: 'MARRIAGE' }
        });

        // 4. Run deduction for personA
        const insights = await deduceComplexRelationships(personA.id);

        console.log('Insights for Person A:');
        insights.forEach((i: any) => console.log(`- ${i.text} (Confidence: ${i.confidence})`));

        const violation = insights.find((i: any) => i.text.includes('Traditional Rule Alert'));
        if (violation) {
            console.log('✅ SUCCESS: Clan Exogamy violation detected correctly.');
        } else {
            console.log('❌ FAILURE: Clan Exogamy violation NOT detected.');
        }

    } catch (error: any) {
        console.error('Test failed:', error.message);
    } finally {
        await prisma.$disconnect();
    }
}

testExogamy();
