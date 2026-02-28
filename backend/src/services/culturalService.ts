import prisma from '../utils/prisma';

/**
 * List of common twin naming patterns in East African (especially Ugandan) traditions.
 * Mapping: [Elder Twin Name(s), younger Twin Name(s)]
 */
const TWIN_PAIRS = [
    { elder: ['Kakuru', 'Wasswa'], younger: ['Kato'] },          // Male pairs
    { elder: ['Babirye'], younger: ['Nakato'] },                 // Female pairs
    { elder: ['Nyangoma', 'Nshoma'], younger: ['Nyakato'] },     // Western UG / Bunyoro / Toro
    { elder: ['Opiyo'], younger: ['Odongo'] },                   // Acholi / Langi
    { elder: ['Apiyo'], younger: ['Adongo'] },                   // Acholi / Langi
    { elder: ['Epajja'], younger: ['Emaru'] },                   // Iteso
];

export async function detectTwins(userId: string) {
    try {
        const relatives = await prisma.relative.findMany({
            select: {
                id: true,
                firstName: true,
                lastName: true,
                fatherId: true,
                motherId: true,
                dateOfBirth: true,
                gender: true
            }
        });

        const twins: Array<{ personA: any, personB: any, reason: 'NAME' | 'BIRTH_YEAR' }> = [];
        const processedPairs = new Set<string>();

        for (let i = 0; i < relatives.length; i++) {
            for (let j = i + 1; j < relatives.length; j++) {
                const r1 = relatives[i];
                const r2 = relatives[j];

                // Skip if we've already paired them
                const pairKey = [r1.id, r2.id].sort().join('-');
                if (processedPairs.has(pairKey)) continue;

                let isTwin = false;
                let reason: 'NAME' | 'BIRTH_YEAR' = 'BIRTH_YEAR';

                // 1. Check shared parents + shared birth year (Robust detection)
                const shareParent = (r1.fatherId && r1.fatherId === r2.fatherId) ||
                    (r1.motherId && r1.motherId === r2.motherId);

                if (shareParent && r1.dateOfBirth && r2.dateOfBirth) {
                    const year1 = new Date(r1.dateOfBirth).getFullYear();
                    const year2 = new Date(r2.dateOfBirth).getFullYear();
                    const month1 = new Date(r1.dateOfBirth).getMonth();
                    const month2 = new Date(r2.dateOfBirth).getMonth();

                    // If same parents and born within the same month/year
                    if (year1 === year2 && month1 === month2) {
                        isTwin = true;
                        reason = 'BIRTH_YEAR';
                    }
                }

                // 2. Check Naming Patterns (Cultural detection)
                if (!isTwin) {
                    const name1 = r1.firstName.toLowerCase();
                    const name2 = r2.firstName.toLowerCase();

                    for (const pair of TWIN_PAIRS) {
                        const isR1Elder = pair.elder.some(n => name1.includes(n.toLowerCase()));
                        const isR2Younger = pair.younger.some(n => name2.includes(n.toLowerCase()));

                        const isR2Elder = pair.elder.some(n => name2.includes(n.toLowerCase()));
                        const isR1Younger = pair.younger.some(n => name1.includes(n.toLowerCase()));

                        if ((isR1Elder && isR2Younger) || (isR2Elder && isR1Younger)) {
                            // If they also share a parent OR have no parents recorded but same last name
                            if (shareParent || (r1.lastName === r2.lastName)) {
                                isTwin = true;
                                reason = 'NAME';
                            }
                        }
                    }
                }

                if (isTwin) {
                    twins.push({ personA: r1, personB: r2, reason });
                    processedPairs.add(pairKey);
                }
            }
        }

        return twins;
    } catch (err) {
        console.error('[CulturalService] Error detecting twins:', err);
        return [];
    }
}

export async function getCulturalContext(userId: string) {
    const twins = await detectTwins(userId);
    let context = '\n=== CULTURAL & RELATIONAL INSIGHTS ===';

    if (twins.length > 0) {
        context += `\nI have identified ${twins.length} twin pair(s) in your family tree:`;
        twins.forEach(t => {
            const pairType = t.reason === 'NAME' ? 'identifiable by their traditional names' : 'sharing the same birth period';
            context += `\n• **${t.personA.firstName} ${t.personA.lastName}** and **${t.personB.firstName} ${t.personB.lastName}** (${pairType}).`;
        });
        context += `\n\nNote: In East African traditions, twins are considered a special blessing. The elder twin (like Kakuru, Babirye, or Nyangoma) and the younger (Kato, Nakato, Nyakato) have specific roles and respect within the lineage.`;
    } else {
        context += '\nNo specific twin pairings identified yet based on naming patterns or shared birth years.';
    }

    return context;
}
