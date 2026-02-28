import { detectTwins, getCulturalContext } from '../src/services/culturalService';

async function verify() {
    console.log('--- STARTING AI INTELLIGENCE VERIFICATION ---');
    try {
        const userId = 'debug-user'; // Not strictly needed for the current detectTwins implementation but good for context

        console.log('1. Running Twin Detection Heuristics...');
        const twins = await detectTwins(userId);

        console.log(`Found ${twins.length} twin pairs.`);
        twins.forEach((pair, index) => {
            console.log(`Pair ${index + 1}: ${pair.personA.firstName} and ${pair.personB.firstName} (Reason: ${pair.reason})`);
        });

        console.log('\n2. Generated System Context Snippet:');
        const context = await getCulturalContext(userId);
        console.log(context);

        if (twins.length > 0) {
            console.log('\n✅ SUCCESS: The AI can now distinguish and identify twins based on cultural naming patterns.');
        } else {
            console.log('\n⚠️ WARNING: No twins found. Ensure the database contains names like Kato/Kakuru or Nyakato/Nyangoma.');
        }

    } catch (err) {
        console.error('Verification failed:', err);
    }
}

verify();
