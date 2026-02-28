const { PrismaClient } = require('@prisma/client');
export { };
const prisma = new PrismaClient();

async function testActionableAI() {
    console.log('--- Testing Actionable AI (Event Creation) ---');

    // Simulate intent detection logic
    const testMessage = "Create a family reunion event for 2026-03-25";
    const lower = testMessage.toLowerCase();

    if (lower.match(/\b(create|schedule|add|set up)\b.*\b(event|reunion|gathering|meeting)\b/)) {
        console.log('✅ Intent Detected: CREATE_EVENT');

        const title = testMessage.split(/(?:event|reunion|gathering|meeting) (?:called|named|titled|for) /i)[1] || "Family Gathering";
        const dateStr = testMessage.match(/\d{4}-\d{2}-\d{2}/) ? testMessage.match(/\d{4}-\d{2}-\d{2}/)![0] : "2026-03-25";

        const event = await prisma.event.create({
            data: {
                title: 'Test Reunion',
                type: 'REUNION',
                date: new Date(dateStr),
                description: 'Verification test event',
                isPublic: true
            }
        });
        console.log(`✅ Event Created: ${event.title} on ${event.date}`);

        // Cleanup
        await prisma.event.delete({ where: { id: event.id } });
        console.log('✅ Cleanup completed.');
    } else {
        console.error('❌ Intent detection failed.');
    }
}

testActionableAI().catch(console.error).finally(() => prisma.$disconnect());
