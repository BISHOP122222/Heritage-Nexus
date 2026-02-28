import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function diagnose() {
    console.log('--- STARTING DEEP SCAN OF FAMILY TREE ---');
    try {
        const relatives = await prisma.relative.findMany({
            include: {
                partnershipsAsPersonA: true,
                partnershipsAsPersonB: true,
                father: true,
                mother: true,
                childrenAsFather: true,
                childrenAsMother: true,
            }
        });

        const partnerships = await prisma.partnership.findMany();

        console.log(`\nTotal Relatives: ${relatives.length}`);
        console.log(`Total Partnerships: ${partnerships.length}`);

        const issues: string[] = [];

        // 1. Check for children with parents who aren't partnered
        relatives.forEach(rel => {
            if (rel.fatherId && rel.motherId) {
                // Check if a partnership exists between father and mother
                const hasPartnership = partnerships.some(p =>
                    (p.personAId === rel.fatherId && p.personBId === rel.motherId) ||
                    (p.personAId === rel.motherId && p.personBId === rel.fatherId)
                );

                if (!hasPartnership) {
                    issues.push(`ISSUE: Child "${rel.firstName} ${rel.lastName}" (${rel.id}) has parents who are NOT partnered in the database.`);
                    issues.push(`      Father: ${rel.father?.firstName} ${rel.father?.lastName} (${rel.fatherId})`);
                    issues.push(`      Mother: ${rel.mother?.firstName} ${rel.mother?.lastName} (${rel.motherId})`);
                }
            }
        });

        // 2. Check for broken links (referenced ID doesn't exist)
        const relIds = new Set(relatives.map(r => r.id));
        relatives.forEach(rel => {
            if (rel.fatherId && !relIds.has(rel.fatherId)) {
                issues.push(`ISSUE: "${rel.firstName} ${rel.lastName}" has non-existent fatherId: ${rel.fatherId}`);
            }
            if (rel.motherId && !relIds.has(rel.motherId)) {
                issues.push(`ISSUE: "${rel.firstName} ${rel.lastName}" has non-existent motherId: ${rel.motherId}`);
            }
        });

        partnerships.forEach(p => {
            if (!relIds.has(p.personAId)) {
                issues.push(`ISSUE: Partnership ${p.id} references non-existent personA: ${p.personAId}`);
            }
            if (!relIds.has(p.personBId)) {
                issues.push(`ISSUE: Partnership ${p.id} references non-existent personB: ${p.personBId}`);
            }
        });

        // 3. Check for "Floating" nodes that might be what the user described
        // (A husband added to a lady but "out of the family tree")
        // This might mean he has no parents and no partners?
        relatives.forEach(rel => {
            const hasParents = rel.fatherId || rel.motherId;
            const hasPartners = rel.partnershipsAsPersonA.length > 0 || rel.partnershipsAsPersonB.length > 0;
            const hasChildren = rel.childrenAsFather.length > 0 || rel.childrenAsMother.length > 0;

            if (!hasParents && !hasPartners && !hasChildren) {
                issues.push(`WARNING: "${rel.firstName} ${rel.lastName}" (${rel.id}) is ISOLATED. No parents, no partners, no children.`);
            } else if (!hasParents && !hasPartners && hasChildren) {
                // This is fine, but maybe they should be partnered with the other parent of those children?
                issues.push(`CHECK: "${rel.firstName} ${rel.lastName}" (${rel.id}) has children but no parents or partners. Is their spouse missing?`);
            }
        });

        console.log('\n--- SCAN RESULTS ---');
        if (issues.length === 0) {
            console.log('✅ No obvious inconsistencies found.');
        } else {
            issues.forEach(issue => console.log(issue));
        }

    } catch (err) {
        console.error('Diagnosis failed:', err);
    } finally {
        await prisma.$disconnect();
    }
}

diagnose();
