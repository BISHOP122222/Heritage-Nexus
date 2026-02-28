import { Request, Response, NextFunction } from 'express';
import prisma from '../utils/prisma';
import cache from '../utils/cache';
import { z } from 'zod';
import { deduceComplexRelationships } from '../services/reasoningEngine';

const safeDate = (dateStr: string | undefined | null) => {
    if (!dateStr) return null;
    const trimmed = dateStr.trim();
    if (!trimmed) return null;
    const date = new Date(trimmed);
    return isNaN(date.getTime()) ? null : date;
};

const relativeSchema = z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    otherNames: z.string().optional().nullable(),
    gender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional().nullable(),
    dateOfBirth: z.string().optional().nullable(),
    dateOfDeath: z.string().optional().nullable(),
    isAlive: z.boolean().default(true),
    tribeId: z.string().optional().nullable(),
    clanId: z.string().optional().nullable(),
    fatherId: z.string().optional().nullable(),
    motherId: z.string().optional().nullable(),
    phone: z.string().optional().nullable(),
    email: z.string().email().or(z.literal('')).optional().nullable(),
    address: z.string().optional().nullable(),
    occupation: z.string().optional().nullable(),
    bio: z.string().optional().nullable(),
    imageUrl: z.string().optional().nullable(),
    secondaryImageUrl: z.string().optional().nullable(),
    audioUrl: z.string().optional().nullable(),
    videoUrl: z.string().optional().nullable(),
    totem: z.string().optional().nullable(),
    isVerified: z.boolean().optional(),
    // Relationship override fields
    type: z.enum(['FATHER', 'MOTHER', 'SPOUSE', 'CHILD', 'SIBLING']).optional(),
    childId: z.string().optional(),
    spouseOfId: z.string().optional(),
    createSpouse: z.boolean().optional(),
    newSpouseFirstName: z.string().optional(),
    newSpouseLastName: z.string().optional(),
    newSpouseDateOfBirth: z.string().optional(),
    newSpouseGender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional(),
});

export const getRelatives = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const relatives = await (prisma.relative as any).findMany({
            include: {
                tribe: { select: { name: true } },
                clan: { select: { name: true, description: true, totem: true } },
                partnershipsAsPersonA: true,
                partnershipsAsPersonB: true
            },
            orderBy: { firstName: 'asc' }
        });
        res.json(relatives);
    } catch (error) {
        next(error);
    }
};

export const getRelativeById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const relative = await (prisma.relative as any).findUnique({
            where: { id: req.params.id },
            include: {
                tribe: true,
                clan: true,
                father: { select: { id: true, firstName: true, lastName: true } },
                mother: { select: { id: true, firstName: true, lastName: true } },
                childrenAsFather: { select: { id: true, firstName: true, lastName: true } },
                childrenAsMother: { select: { id: true, firstName: true, lastName: true } },
                memories: { take: 5, orderBy: { createdAt: 'desc' } }
            }
        });
        if (!relative) return res.status(404).json({ message: 'Relative not found' });

        // Fetch cultural insights
        const culturalInsights = await deduceComplexRelationships(relative.id);

        res.json({ ...relative, culturalInsights });
    } catch (error) {
        next(error);
    }
};

export const createRelative = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log('[RelativeController] Creating relative with body:', req.body);
        const input = relativeSchema.parse(req.body);

        // Sanitize IDs
        const sanitizeId = (id: string | null | undefined) => {
            if (!id || id.trim() === '' || id === 'NEW' || id === 'NONE') return null;
            return id;
        };

        const result = await prisma.$transaction(async (tx) => {
            // 1. If we need to create a new spouse inline (e.g. adding a child and creating their other parent)
            let createdSpouseId = null;
            if (input.createSpouse && input.newSpouseFirstName) {
                const spouse = await tx.relative.create({
                    data: {
                        firstName: input.newSpouseFirstName.trim(),
                        lastName: (input.newSpouseLastName || input.lastName).trim(),
                        gender: input.newSpouseGender || (input.gender === 'MALE' ? 'FEMALE' : 'MALE'),
                        dateOfBirth: safeDate(input.newSpouseDateOfBirth),
                        isAlive: true,
                        tribeId: sanitizeId(input.tribeId),
                        clanId: sanitizeId(input.clanId),
                    }
                });
                createdSpouseId = spouse.id;
            }

            const ensurePartnership = async (tx: any, personAId: string | null, personBId: string | null) => {
                if (!personAId || !personBId || personAId === personBId) return;
                const existing = await (tx.partnership as any).findFirst({
                    where: {
                        OR: [
                            { personAId, personBId },
                            { personAId: personBId, personBId: personAId }
                        ]
                    }
                });
                if (!existing) {
                    await (tx.partnership as any).create({
                        data: { personAId, personBId, type: 'MARRIAGE' }
                    });
                }
            };

            // 2. Prepare data for the main relative
            const finalData: any = {
                firstName: input.firstName.trim(),
                lastName: input.lastName.trim(),
                otherNames: input.otherNames?.trim(),
                gender: input.gender,
                dateOfBirth: safeDate(input.dateOfBirth),
                dateOfDeath: safeDate(input.dateOfDeath),
                isAlive: input.isAlive,
                tribeId: sanitizeId(input.tribeId),
                clanId: sanitizeId(input.clanId),
                fatherId: sanitizeId(input.fatherId),
                motherId: sanitizeId(input.motherId),
                email: input.email || null,
                phone: input.phone,
                address: input.address,
                occupation: input.occupation,
                bio: input.bio,
                imageUrl: input.imageUrl,
                secondaryImageUrl: input.secondaryImageUrl,
                audioUrl: input.audioUrl,
                videoUrl: input.videoUrl,
                totem: input.totem,
            };

            // 3. Handle specific relationship types if provided
            if (input.type === 'FATHER' && input.childId) {
                finalData.gender = 'MALE';
            } else if (input.type === 'MOTHER' && input.childId) {
                finalData.gender = 'FEMALE';
            }

            // If we created a new spouse, and this is a CHILD type, 
            // ensure the new relative is linked to this new spouse.
            if (input.type === 'CHILD' && createdSpouseId) {
                if (!finalData.fatherId && input.newSpouseGender === 'MALE') finalData.fatherId = createdSpouseId;
                if (!finalData.motherId && input.newSpouseGender === 'FEMALE') finalData.motherId = createdSpouseId;
            }

            // 4. Create the main relative
            const relative = await tx.relative.create({
                data: finalData,
                include: { tribe: true, clan: true }
            });

            // 5. Create Partnership if spouseOfId is provided
            if (input.spouseOfId) {
                await (tx as any).partnership.create({
                    data: {
                        personAId: input.spouseOfId,
                        personBId: relative.id,
                        type: 'MARRIAGE'
                    }
                });
            }

            // If we created a new spouse inline, link them to the target parent
            if (input.createSpouse && createdSpouseId) {
                const targetParentId = input.fatherId || input.motherId;
                if (targetParentId) {
                    await (tx as any).partnership.create({
                        data: {
                            personAId: targetParentId,
                            personBId: createdSpouseId,
                            type: 'MARRIAGE'
                        }
                    });
                }
            }

            // 6. Handle FATHER/MOTHER reverse linking for existing children
            if (input.type === 'FATHER' && input.childId) {
                await tx.relative.update({
                    where: { id: input.childId },
                    data: { fatherId: relative.id }
                });
            } else if (input.type === 'MOTHER' && input.childId) {
                await tx.relative.update({
                    where: { id: input.childId },
                    data: { motherId: relative.id }
                });
            }

            // 7. AUTO-HEAL: Ensure parents are partnered
            if (relative.fatherId && relative.motherId) {
                await ensurePartnership(tx, relative.fatherId, relative.motherId);
            }

            // If we just added a parent to a child, check if the child now has both parents
            if (input.childId && (input.type === 'FATHER' || input.type === 'MOTHER')) {
                const child = await tx.relative.findUnique({
                    where: { id: input.childId },
                    select: { fatherId: true, motherId: true }
                });
                if (child && child.fatherId && child.motherId) {
                    await ensurePartnership(tx, child.fatherId, child.motherId);
                }
            }

            return relative;
        });

        res.status(201).json(result);
    } catch (error) {
        console.error('[RelativeController] Create Error:', error);
        next(error);
    }
};

export const updateRelative = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log(`[RelativeController] Updating relative ${req.params.id} with body:`, req.body);
        const data = relativeSchema.partial().parse(req.body);

        const sanitizeId = (id: string | null | undefined) => {
            if (id === undefined) return undefined;
            if (id === null || id.trim() === '' || id === 'NEW' || id === 'NONE') return null;
            return id;
        };

        const relative = await (prisma.relative as any).update({
            where: { id: req.params.id },
            data: {
                ...data,
                firstName: data.firstName?.trim(),
                lastName: data.lastName?.trim(),
                otherNames: data.otherNames?.trim(),
                dateOfBirth: data.dateOfBirth !== undefined ? safeDate(data.dateOfBirth) : undefined,
                dateOfDeath: data.dateOfDeath !== undefined ? safeDate(data.dateOfDeath) : undefined,
                tribeId: sanitizeId(data.tribeId),
                clanId: sanitizeId(data.clanId),
                fatherId: sanitizeId(data.fatherId),
                motherId: sanitizeId(data.motherId),
                email: data.email === '' ? null : data.email,
            },
            include: {
                tribe: true,
                clan: true
            }
        });

        // AUTO-HEAL: If parents were updated, ensure they are partnered
        if (relative.fatherId && relative.motherId) {
            const existing = await (prisma.partnership as any).findFirst({
                where: {
                    OR: [
                        { personAId: relative.fatherId, personBId: relative.motherId },
                        { personAId: relative.motherId, personBId: relative.fatherId }
                    ]
                }
            });
            if (!existing) {
                await (prisma.partnership as any).create({
                    data: { personAId: relative.fatherId, personBId: relative.motherId, type: 'MARRIAGE' }
                });
            }
        }

        res.json(relative);
    } catch (error) {
        console.error('[RelativeController] Update Error:', error);
        next(error);
    }
};

export const deleteRelative = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await prisma.relative.delete({ where: { id: req.params.id } });
        res.json({ message: 'Relative deleted' });
    } catch (error) {
        next(error);
    }
};

// Tree data helper (Lightweight for poor networks)
export const getTreeData = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const relatives = await (prisma.relative as any).findMany({
            select: {
                id: true,
                firstName: true,
                lastName: true,
                gender: true,
                fatherId: true,
                motherId: true,
                imageUrl: true,
                isAlive: true,
                dateOfBirth: true,
                dateOfDeath: true,
                isVerified: true,
                partnershipsAsPersonA: {
                    select: { personBId: true, type: true }
                },
                partnershipsAsPersonB: {
                    select: { personAId: true, type: true }
                }
            }
        });
        res.json(relatives);
    } catch (error) {
        next(error);
    }
};

export const generateBio = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const relative = await (prisma.relative as any).findUnique({
            where: { id: req.params.id },
            include: { tribe: true, clan: true, father: true, mother: true }
        });

        if (!relative) return res.status(404).json({ message: 'Relative not found' });

        const { firstName, lastName, gender, dateOfBirth, tribe, clan, father, mother } = relative;
        const birthYear = dateOfBirth ? new Date(dateOfBirth).getFullYear() : 'an unknown year';
        const genderTerm = gender === 'MALE' ? 'man' : 'woman';
        const sonDaughter = gender === 'MALE' ? 'son' : 'daughter';

        let story = `${firstName} ${lastName} is a ${genderTerm} of the ${tribe?.name || 'various'} lineage. `;
        story += `Born in ${birthYear}, ${firstName} was raised within the ${clan?.name || 'ancestral'} clan. `;

        if (father || mother) {
            story += `As the ${sonDaughter} of ${father ? father.firstName : 'the ancestors'} ${mother ? 'and ' + mother.firstName : ''}, `;
            story += `${firstName} carries forward a rich heritage of ${tribe?.name || 'tradition'}. `;
        }

        story += `This biography was automatically generated based on the family archives to preserve the legacy for future generations.`;

        res.json({ story });
    } catch (error) {
        next(error);
    }
};
