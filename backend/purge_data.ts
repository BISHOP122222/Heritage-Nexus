import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function purge() {
    console.log('--- PURGING LEGACY LINEAGE DATA ---');

    // Order matters for foreign keys (if not using cascade)
    // But using deleteMany on all relevant tables

    const v = await prisma.verificationRequest.deleteMany({});
    console.log('Deleted Verification Requests:', v.count);

    const c = await prisma.comment.deleteMany({});
    console.log('Deleted Comments:', c.count);

    const m = await prisma.memory.deleteMany({});
    console.log('Deleted Memories:', m.count);

    const er = await prisma.eventRelative.deleteMany({});
    console.log('Deleted Event Relations:', er.count);

    const e = await prisma.event.deleteMany({});
    console.log('Deleted Events:', e.count);

    const p = await prisma.partnership.deleteMany({});
    console.log('Deleted Partnerships:', p.count);

    const ph = await prisma.photo.deleteMany({});
    console.log('Deleted Photos:', ph.count);

    const r = await prisma.relative.deleteMany({});
    console.log('Deleted Relatives:', r.count);

    // Also reset hasCompletedOnboarding for current users if they were stuck
    await prisma.user.updateMany({
        data: {
            hasCompletedOnboarding: false,
            onboardingStep: 0,
            relativeId: null
        }
    });
    console.log('Reset onboarding status for all users.');
}

purge().finally(() => prisma.$disconnect());
