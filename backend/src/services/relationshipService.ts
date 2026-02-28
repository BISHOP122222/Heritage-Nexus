import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

type RelationType = 'PARENT' | 'CHILD' | 'PARTNER' | 'SIBLING';

interface PathStep {
    id: string;
    type: RelationType;
    gender?: string;
}

/**
 * Finds the shortest path between two relatives and returns a human-readable title.
 */
export async function getRelationshipTitle(fromId: string, toId: string): Promise<string | null> {
    if (fromId === toId) return "Self";

    const path = await findShortestPath(fromId, toId);
    if (!path) return "No direct connection found in tree";

    return translatePathToTitle(path);
}

async function findShortestPath(startId: string, endId: string): Promise<PathStep[] | null> {
    const queue: { id: string; path: PathStep[] }[] = [{ id: startId, path: [] }];
    const visited = new Set<string>([startId]);

    while (queue.length > 0) {
        const { id, path } = queue.shift()!;

        if (id === endId) return path;

        // Limit depth to 6 to prevent long searches
        if (path.length >= 6) continue;

        const neighbors = await getNeighbors(id);

        for (const neighbor of neighbors) {
            if (!visited.has(neighbor.id)) {
                visited.add(neighbor.id);
                queue.push({
                    id: neighbor.id,
                    path: [...path, { id: neighbor.id, type: neighbor.type, gender: neighbor.gender }]
                });
            }
        }
    }

    return null;
}

async function getNeighbors(id: string): Promise<{ id: string; type: RelationType; gender?: string }[]> {
    const relative = await prisma.relative.findUnique({
        where: { id },
        include: {
            partnershipsAsPersonA: true,
            partnershipsAsPersonB: true,
            childrenAsFather: { select: { id: true, gender: true } },
            childrenAsMother: { select: { id: true, gender: true } }
        }
    });

    if (!relative) return [];

    const neighbors: { id: string; type: RelationType; gender?: string }[] = [];

    // 1. Parents
    if (relative.fatherId) {
        const father = await prisma.relative.findUnique({ where: { id: relative.fatherId }, select: { id: true, gender: true } });
        if (father) neighbors.push({ id: father.id, type: 'PARENT', gender: father.gender || 'M' });
    }
    if (relative.motherId) {
        const mother = await prisma.relative.findUnique({ where: { id: relative.motherId }, select: { id: true, gender: true } });
        if (mother) neighbors.push({ id: mother.id, type: 'PARENT', gender: mother.gender || 'F' });
    }

    // 2. Children
    relative.childrenAsFather.forEach(c => neighbors.push({ id: c.id, type: 'CHILD', gender: c.gender || undefined }));
    relative.childrenAsMother.forEach(c => neighbors.push({ id: c.id, type: 'CHILD', gender: c.gender || undefined }));

    // 3. Partners
    relative.partnershipsAsPersonA.forEach(p => neighbors.push({ id: p.personBId, type: 'PARTNER' }));
    relative.partnershipsAsPersonB.forEach(p => neighbors.push({ id: p.personAId, type: 'PARTNER' }));

    return neighbors;
}

function translatePathToTitle(path: PathStep[]): string {
    const types = path.map(p => p.type);
    const lastStep = path[path.length - 1];
    const gender = lastStep.gender;

    // Simple mappings
    if (path.length === 1) {
        if (types[0] === 'PARENT') return gender === 'F' ? "Mother" : "Father";
        if (types[0] === 'CHILD') return gender === 'F' ? "Daughter" : "Son";
        if (types[0] === 'PARTNER') return gender === 'F' ? "Wife" : (gender === 'M' ? "Husband" : "Partner");
    }

    if (path.length === 2) {
        // [PARENT, CHILD] -> Sibling
        if (types[0] === 'PARENT' && types[1] === 'CHILD') return gender === 'F' ? "Sister" : "Brother";
        // [PARENT, PARENT] -> Grandparent
        if (types[0] === 'PARENT' && types[1] === 'PARENT') return gender === 'F' ? "Grandmother" : "Grandfather";
        // [CHILD, CHILD] -> Grandchild
        if (types[0] === 'CHILD' && types[1] === 'CHILD') return gender === 'F' ? "Granddaughter" : "Grandson";
        // [PARTNER, PARENT] -> Parent-in-law
        if (types[0] === 'PARTNER' && types[1] === 'PARENT') return gender === 'F' ? "Mother-in-law" : "Father-in-law";
    }

    if (path.length === 3) {
        // [PARENT, CHILD, CHILD] -> Niece/Nephew
        if (types[0] === 'PARENT' && types[1] === 'CHILD' && types[2] === 'CHILD') return gender === 'F' ? "Niece" : "Nephew";
        // [PARENT, PARENT, CHILD] -> Aunt/Uncle
        if (types[0] === 'PARENT' && types[1] === 'PARENT' && types[2] === 'CHILD') return gender === 'F' ? "Aunt" : "Uncle";
    }

    if (path.length === 4) {
        // [PARENT, PARENT, CHILD, CHILD] -> First Cousin
        if (types[0] === 'PARENT' && types[1] === 'PARENT' && types[2] === 'CHILD' && types[3] === 'CHILD') return "First Cousin";
    }

    // Fallback for complex paths
    return `Family Connection (${path.length} degrees)`;
}
