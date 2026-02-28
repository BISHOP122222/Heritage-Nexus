/**
 * Adapter to transform HeritageContext Relative data to FamilyTree.js format
 */

import { Relative } from '@/contexts/HeritageContext';

import { getImageUrl } from '@/config';

export interface FamilyTreeNode {
    id: string;
    pids?: string[];  // Partner IDs
    mid?: string;     // Mother ID
    fid?: string;     // Father ID
    name: string;
    gender: 'male' | 'female';
    img?: string;
    birthYear?: string;
    deathYear?: string;
    isDeceased?: boolean;
}

/**
 * Converts our Relative tree structure to flat FamilyTree.js nodes array
 * Note: This works with the actual backend data structure which uses
 * fatherId/motherId and partnerships instead of spouses/children arrays
 */
export function transformToFamilyTreeNodes(relatives: Relative[]): FamilyTreeNode[] {
    const nodes: FamilyTreeNode[] = [];
    const processedIds = new Set<string>();

    // Sort relatives by birth year (oldest first) to aid in layout rendering
    const sortedRelatives = [...relatives].sort((a, b) => {
        const yearA = a.dateOfBirth ? new Date(a.dateOfBirth).getFullYear() : 9999;
        const yearB = b.dateOfBirth ? new Date(b.dateOfBirth).getFullYear() : 9999;
        return yearA - yearB;
    });

    sortedRelatives.forEach(relative => {
        if (processedIds.has(relative.id)) return;
        processedIds.add(relative.id);

        // Extract birth/death years from dates
        const birthYear = relative.dateOfBirth ? new Date(relative.dateOfBirth).getFullYear().toString() : undefined;
        const deathYear = relative.dateOfDeath ? new Date(relative.dateOfDeath).getFullYear().toString() : undefined;

        // Get partner IDs from partnerships
        const partnerIds: string[] = [];
        if (relative.partnershipsAsPersonA) {
            partnerIds.push(...relative.partnershipsAsPersonA.map(p => p.personBId));
        }
        if (relative.partnershipsAsPersonB) {
            partnerIds.push(...relative.partnershipsAsPersonB.map(p => p.personAId));
        }

        const rawGender = (relative.gender || 'MALE').toUpperCase();
        const gender = (rawGender === 'OTHER' ? 'other' : rawGender.toLowerCase()) as 'male' | 'female' | 'other';

        const node: FamilyTreeNode = {
            id: relative.id,
            name: `${relative.firstName}${relative.lastName ? ' ' + relative.lastName : ''}`.trim(),
            gender: gender as any,
            img: getImageUrl(relative.imageUrl),
            birthYear,
            deathYear,
            isDeceased: !relative.isAlive,
            fid: relative.fatherId,
            mid: relative.motherId
        };

        if (partnerIds.length > 0) {
            node.pids = partnerIds;
        }

        nodes.push(node);
    });

    // ─── Bidirectional pids reconciliation ──────────────────────────────────
    // BalkansGraph requires BOTH partners to reference each other in pids.
    // Without this, the spouse may float above instead of beside their partner.
    const nodeMap = new Map<string, FamilyTreeNode>(nodes.map(n => [n.id, n]));
    nodes.forEach(node => {
        if (node.pids && node.pids.length > 0) {
            node.pids.forEach(partnerId => {
                const partnerNode = nodeMap.get(partnerId);
                if (partnerNode) {
                    if (!partnerNode.pids) {
                        partnerNode.pids = [];
                    }
                    if (!partnerNode.pids.includes(node.id)) {
                        partnerNode.pids.push(node.id);
                    }
                }
            });
        }
    });
    // ────────────────────────────────────────────────────────────────────────

    console.log('[DEBUG] Transformed Tree Nodes:', nodes);
    return nodes;
}

/**
 * Converts FamilyTree.js node back to our format for updates
 */
export function transformFromFamilyTreeNode(
    ftNode: FamilyTreeNode
): Partial<Relative> {
    const [firstName, ...lastNameParts] = ftNode.name.split(' ');

    return {
        id: ftNode.id,
        firstName,
        lastName: lastNameParts.join(' ') || '',
        gender: ftNode.gender.toUpperCase() as 'MALE' | 'FEMALE',
        dateOfBirth: ftNode.birthYear,
        isAlive: !ftNode.isDeceased,
        imageUrl: ftNode.img
    };
}
