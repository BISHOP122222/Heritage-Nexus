import { PrismaClient } from '@prisma/client';
import axios from 'axios';

const prisma = new PrismaClient();

async function testFixes() {
    console.log('--- VERIFYING CHATBOT FIXES ---');

    const firstUser = await prisma.user.findFirst();
    if (!firstUser) {
        console.error('No user found to test with.');
        return;
    }

    console.log(`Testing with User: ${firstUser.name} (Linked: ${!!firstUser.relativeId})`);

    // We can't easily call the API directly here if it needs Auth, 
    // but we can test the Name Extraction and search logic if we exported it, 
    // or just use a mock request if we had a test harness.
    // For now, let's just simulate the DB lookup that was failing.

    const testName = "Rose?";
    const sanitized = testName.replace(/[^\w\s].*$/, '').trim();
    console.log(`Input: "${testName}" -> Sanitized: "${sanitized}"`);

    const relative = await prisma.relative.findFirst({
        where: {
            OR: [
                { firstName: { contains: sanitized } },
                { lastName: { contains: sanitized } }
            ]
        }
    });

    if (relative) {
        console.log(`✅ SUCCESS: Found ${relative.firstName} ${relative.lastName} using sanitized query.`);
    } else {
        console.log(`❌ FAILURE: Could not find relative using "${sanitized}".`);
    }

    // Keyword threshold test
    const query = "who is rose";
    const keywords = query.toLowerCase().split(' ').map(w => w.replace(/[^\w]/g, '')).filter(word => word.length >= 3 && !['about', 'describe', 'where', 'which', 'their', 'the', 'and'].includes(word));
    console.log(`Keywords for "${query}":`, keywords);
    if (keywords.includes('rose')) {
        console.log('✅ SUCCESS: "rose" included in keywords.');
    } else {
        console.log('❌ FAILURE: "rose" filtered out.');
    }

    await prisma.$disconnect();
}

testFixes();
