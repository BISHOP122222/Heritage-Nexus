import prisma from '../utils/prisma';

export async function recordAiInsight(type: 'DEDUCTION' | 'CORRECTION' | 'PATTERN', content: string, confidence: number, relativeId?: string, metadata?: any) {
    try {
        await (prisma as any).aiInsight.create({
            data: {
                type,
                content,
                confidence,
                relativeId,
                metadata: metadata ? JSON.stringify(metadata) : null
            }
        });
    } catch (err) {
        console.error('[LearningService] Failed to record insight:', err);
    }
}

export async function getLearnedContext(userId: string) {
    try {
        const insights = await (prisma as any).aiInsight.findMany({
            orderBy: { createdAt: 'desc' },
            take: 10
        });

        if (insights.length === 0) return "";

        let context = '\n=== LEARNED AI INSIGHTS & CORRECTIONS ===';
        context += '\nThe following has been learned and verified in previous interactions:';
        insights.forEach((i: any) => {
            context += `\n• [${i.type}] ${i.content} (Confidence: ${Math.round(i.confidence * 100)}%)`;
        });

        return context;
    } catch (err) {
        console.error('[LearningService] Error fetching learned context:', err);
        return "";
    }
}

/**
 * Supervised Learning: Adjust accuracy of a KnowledgeBase entry based on user feedback.
 */
export async function applyUserCorrection(kbId: string, isCorrect: boolean) {
    const kb = await prisma.knowledgeBase.findUnique({ where: { id: kbId } });
    if (!kb) return;

    let newAccuracy = isCorrect ? Math.min(1, kb.accuracy + 0.05) : Math.max(0, kb.accuracy - 0.2);

    await prisma.knowledgeBase.update({
        where: { id: kbId },
        data: {
            accuracy: newAccuracy,
            lastVerified: new Date()
        } as any
    });

    await recordAiInsight(
        'CORRECTION',
        `User ${isCorrect ? 'confirmed' : 'corrected'} knowledge: "${kb.question}"`,
        isCorrect ? 1.0 : 0.8
    );
}
