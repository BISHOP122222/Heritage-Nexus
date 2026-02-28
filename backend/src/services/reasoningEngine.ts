import prisma from '../utils/prisma';

interface RelativeNode {
    id: string;
    firstName: string;
    lastName: string;
    fatherId: string | null;
    motherId: string | null;
    gender: string | null;
    clanId: string | null;
}

/**
 * Deductive Reasoning Engine for Lineage.
 * Uses dynamic graph algorithms to discover complex relationships.
 * Each deduction includes a confidence score based on the strength of the links.
 */
export async function deduceComplexRelationships(subjectId: string) {
    // Optimization: Only fetch relatives in the same circle (if circleId existed)
    // For now, we fetch all to build the global graph, but filter by connection.
    const relatives = await prisma.relative.findMany({
        select: { id: true, firstName: true, lastName: true, fatherId: true, motherId: true, gender: true, clanId: true }
    });

    const nodes = new Map<string, RelativeNode>();
    relatives.forEach(r => nodes.set(r.id, r));

    const insights: Array<{ text: string, confidence: number }> = [];

    const subject = nodes.get(subjectId);
    if (!subject) return [];

    // Helper: Find grandparents
    const getGrandparents = (id: string) => {
        const node = nodes.get(id);
        if (!node) return [];
        const gps: string[] = [];
        if (node.fatherId) {
            const f = nodes.get(node.fatherId);
            if (f?.fatherId) gps.push(f.fatherId);
            if (f?.motherId) gps.push(f.motherId);
        }
        if (node.motherId) {
            const m = nodes.get(node.motherId);
            if (m?.fatherId) gps.push(m.fatherId);
            if (m?.motherId) gps.push(m.motherId);
        }
        return gps;
    };

    // 1. Identify Cousins (Sharing Grandparents but not Parents)
    const myParents = new Set([nodes.get(subjectId)?.fatherId, nodes.get(subjectId)?.motherId].filter(id => !!id));
    const myGrandparents = new Set(getGrandparents(subjectId));

    relatives.forEach(other => {
        if (other.id === subjectId) return;
        const otherParents = new Set([other.fatherId, other.motherId].filter(id => !!id));
        const otherGrandparents = getGrandparents(other.id);

        const shareGP = otherGrandparents.some(gp => myGrandparents.has(gp));
        const shareParents = Array.from(otherParents).some(p => myParents.has(p!));

        if (shareGP && !shareParents) {
            insights.push({
                text: `**${other.firstName} ${other.lastName}** is likely your **First Cousin** (sharing grandparents).`,
                confidence: 0.95
            });
        }
    });

    // 2. Identify Great-Uncles/Aunts (Siblings of Grandparents)
    myGrandparents.forEach(gpId => {
        const gp = nodes.get(gpId);
        if (gp && (gp.fatherId || gp.motherId)) {
            relatives.forEach(potentialSibling => {
                if (potentialSibling.id === gpId) return;
                const shareFather = potentialSibling.fatherId && potentialSibling.fatherId === gp.fatherId;
                const shareMother = potentialSibling.motherId && potentialSibling.motherId === gp.motherId;

                if (shareFather || shareMother) {
                    const title = potentialSibling.gender === 'FEMALE' ? 'Great-Aunt' : 'Great-Uncle';
                    const isHalf = !(shareFather && shareMother);
                    insights.push({
                        text: `**${potentialSibling.firstName} ${potentialSibling.lastName}** is your **${isHalf ? 'Half-' : ''}${title}** (sibling of your grandparent ${gp.firstName}).`,
                        confidence: isHalf ? 0.7 : 0.9
                    });
                }
            });
        }
    });

    // 3. Identify Nephews / Nieces (Children of Siblings)
    relatives.forEach(other => {
        if (other.id === subjectId) return;

        relatives.forEach(potentialSibling => {
            if (potentialSibling.id === subjectId) return;
            const sub = nodes.get(subjectId);
            if (!sub) return;

            const isSibling = (
                (potentialSibling.fatherId && potentialSibling.fatherId === sub.fatherId) ||
                (potentialSibling.motherId && potentialSibling.motherId === sub.motherId)
            );

            if (isSibling) {
                const isChildOfSibling = (other.fatherId === potentialSibling.id) || (other.motherId === potentialSibling.id);
                if (isChildOfSibling) {
                    const title = other.gender === 'FEMALE' ? 'Niece' : 'Nephew';
                    insights.push({
                        text: `**${other.firstName} ${other.lastName}** is your **${title}** (child of your sibling ${potentialSibling.firstName}).`,
                        confidence: 0.98
                    });
                }
            }
        });
    });

    // 4. Identify Clan Exogamy Violations (Same Clan Partnerships)
    // In many traditions (especially East African), marrying within the same clan is forbidden.
    const subjectClanId = subject.clanId;
    if (subjectClanId) {
        const partnerships = await prisma.partnership.findMany({
            where: {
                OR: [{ personAId: subjectId }, { personBId: subjectId }]
            },
            include: {
                personA: { select: { firstName: true, lastName: true, clanId: true } },
                personB: { select: { firstName: true, lastName: true, clanId: true } }
            }
        });

        partnerships.forEach(p => {
            const partner = p.personAId === subjectId ? p.personB : p.personA;
            if (partner.clanId && partner.clanId === subjectClanId) {
                insights.push({
                    text: `⚠️ **Traditional Rule Alert**: Your partnership with **${partner.firstName} ${partner.lastName}** involves the same clan. In many traditions, this is considered a violation of **exogamy** norms.`,
                    confidence: 1.0
                });
            }
        });
    }

    return insights;
}

export async function getDeepReasoningContext(userId: string, relativeId: string | null) {
    if (!relativeId) return "";

    const deductions = await deduceComplexRelationships(relativeId);
    if (deductions.length === 0) return "";

    let context = '\n=== DEDUCTIVE LINEAGE REASONING ===';
    context += '\nAlgorithms have identified the following extended connections across your family graph:';

    // Highly confident insights first
    deductions
        .sort((a, b) => b.confidence - a.confidence)
        .slice(0, 8)
        .forEach(d => {
            context += `\n• ${d.text} (Algorithmic Confidence: ${Math.round(d.confidence * 100)}%)`;
        });

    return context;
}
