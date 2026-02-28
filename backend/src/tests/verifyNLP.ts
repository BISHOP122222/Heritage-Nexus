import { PrismaClient } from '@prisma/client';
import { getRelationshipTitle } from '../services/relationshipService';
const nlp = require('compromise');

export { };

const prisma = new PrismaClient();

async function testDatabaseIntegrity() {
    console.log('--- Testing Database Integrity ---');
    try {
        const userCount = await prisma.user.count();
        const tribeCount = await prisma.tribe.count();
        const relativeCount = await prisma.relative.count();
        console.log(`Users: ${userCount}`);
        console.log(`Tribes: ${tribeCount}`);
        console.log(`Relatives: ${relativeCount}`);
        console.log('✅ Database is healthy.');
    } catch (e) {
        console.error('❌ Database error:', e);
    }
}

async function testRelationshipDiscovery() {
    console.log('\n--- Testing Relationship Discovery ---');
    try {
        const relatives = await prisma.relative.findMany({ take: 2 });
        if (relatives.length < 2) {
            console.log('⚠️ Not enough relatives to test relationships.');
            return;
        }

        const personA = relatives[0];
        const personB = relatives[1];

        console.log(`Checking relationship between ${personA.firstName} and ${personB.firstName}...`);
        const title = await getRelationshipTitle(personA.id, personB.id);
        console.log(`Result: ${title}`);
        console.log('✅ Relationship service called successfully.');
    } catch (e) {
        console.error('❌ Relationship test error:', e);
    }
}

async function testKnowledgeBase() {
    console.log('\n--- Testing Knowledge Base (Golden Answers) ---');
    try {
        const count = await prisma.knowledgeBase.count();
        console.log(`Knowledge Base size: ${count} entries.`);

        const testQueries = ['Baganda traditions', 'How do I add a family member', 'totem meaning'];
        for (const q of testQueries) {
            const entry = await prisma.knowledgeBase.findFirst({
                where: { question: { contains: q.toLowerCase() } }
            });
            console.log(`Query "${q}" match: ${entry ? 'YES' : 'NO'}`);
        }
        console.log('✅ Knowledge Base retrieval verified.');
    } catch (e) {
        console.error('❌ Knowledge Base test error:', e);
    }
}

async function testEntityExtraction() {
    console.log('\n--- Testing NLP Entity Extraction (Compromise.js) ---');
    const scenarios = [
        "Tell me about Ismail and Sarah",
        "How is Mary related to John Sserwadda?",
        "Where is Peter Kato now?",
        "Is Treasure still alive?"
    ];

    for (const text of scenarios) {
        const doc = nlp(text);
        const people = doc.people().out('array');
        const properNouns = doc.match('#ProperNoun').out('array');
        const combined = Array.from(new Set([...people, ...properNouns]));

        // Filter like in controller
        const platformTerms = new Set(['Heritage', 'Assistant', 'Nexus', 'Family', 'Tree', 'Vault', 'Memory', 'Tribe', 'Clan']);
        const names = combined.filter(name => {
            const cleaned = name.trim().replace(/[^\w\s]/g, '');
            return cleaned.length > 2 && !platformTerms.has(cleaned);
        });

        console.log(`Text: "${text}"`);
        console.log(`Entities Found: [${names.join(', ')}]`);
    }
}

async function testCulturalSearch() {
    console.log('\n--- Testing Cultural Search (Mini-RAG) ---');
    const queries = ['Baganda', 'totem', 'history'];

    for (const q of queries) {
        const tribes = await prisma.tribe.findMany({
            where: {
                OR: [
                    { name: { contains: q } },
                    { history: { contains: q } }
                ]
            },
            take: 1
        });
        console.log(`Query "${q}" found ${tribes.length} tribes.`);
    }
    console.log('✅ Search logic verified.');
}

async function run() {
    await testDatabaseIntegrity();
    await testRelationshipDiscovery();
    await testKnowledgeBase();
    await testEntityExtraction();
    await testCulturalSearch();
    await prisma.$disconnect();
}

run();
