import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const safeDate = (dateStr: string | undefined | null) => {
    if (!dateStr) return null;
    const trimmed = dateStr.trim();
    if (!trimmed) return null;

    // If it's just a year (4 digits)
    if (/^\d{4}$/.test(trimmed)) {
        const date = new Date(`${trimmed}-01-01`);
        return isNaN(date.getTime()) ? null : date;
    }

    // Try parsing as is
    const date = new Date(trimmed);
    return isNaN(date.getTime()) ? null : date;
};

const completeOnboardingSchema = z.object({
    userData: z.object({
        firstName: z.string().min(1, 'First name is required'),
        lastName: z.string().min(1, 'Last name is required'),
        yearOfBirth: z.string().optional(),
        gender: z.string(),
        tribeId: z.string().optional(),
        tribeName: z.string().optional(), // For new or existing tribes by name
        clanId: z.string().optional(),
        clanName: z.string().optional(),
        totem: z.string().optional(),
        address: z.string().optional()
    }),
    motherData: z.object({
        firstName: z.string(),
        maidenName: z.string().optional(),
        yearOfBirth: z.string().optional(),
        isAlive: z.boolean().optional()
    }),
    fatherData: z.object({
        firstName: z.string(),
        lastName: z.string(),
        yearOfBirth: z.string().optional(),
        isAlive: z.boolean().optional()
    }),
    grandparentsData: z.object({
        maternalGrandma: z.object({ firstName: z.string(), maidenName: z.string().optional() }),
        maternalGrandpa: z.object({ firstName: z.string(), lastName: z.string().optional() }),
        paternalGrandma: z.object({ firstName: z.string(), maidenName: z.string().optional() }),
        paternalGrandpa: z.object({ firstName: z.string(), lastName: z.string().optional() })
    })
});

// Get current onboarding status
export const getOnboardingStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.id;
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                hasCompletedOnboarding: true,
                onboardingStep: true
            }
        });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        next(error);
    }
};

// Update onboarding step
export const updateOnboardingStep = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.id;
        const { step } = req.body;

        if (typeof step !== 'number' || step < 0 || step > 4) {
            return res.status(400).json({ message: 'Invalid step number' });
        }

        const user = await prisma.user.update({
            where: { id: userId },
            data: { onboardingStep: step },
            select: {
                hasCompletedOnboarding: true,
                onboardingStep: true
            }
        });

        res.json(user);
    } catch (error) {
        next(error);
    }
};

// Complete onboarding and create parent relatives
export const completeOnboarding = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.id;
        const data = completeOnboardingSchema.parse(req.body);

        // Get current user and their relative profile
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: { relative: true }
        });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // 1. Resolve Tribe and Clan (Create if necessary)
        let tribeId = data.userData.tribeId;
        if (!tribeId && data.userData.tribeName) {
            let tribe = await prisma.tribe.findUnique({ where: { name: data.userData.tribeName } });
            if (!tribe) {
                tribe = await prisma.tribe.create({
                    data: { name: data.userData.tribeName, description: 'User created tribe' }
                });
            }
            tribeId = tribe.id;
        }

        if (!tribeId) {
            return res.status(400).json({ message: 'Tribe selection is required.' });
        }

        let clanId = data.userData.clanId;
        if (!clanId && data.userData.clanName) {
            // Try to find clan in this tribe
            let clan = await prisma.clan.findUnique({
                where: {
                    name_tribeId: {
                        name: data.userData.clanName,
                        tribeId: tribeId
                    }
                }
            });
            if (!clan) {
                clan = await prisma.clan.create({
                    data: {
                        name: data.userData.clanName,
                        tribeId: tribeId
                    }
                });
            }
            clanId = clan.id;
        }

        // 2. Create Grandparents
        const mGrandma = await (prisma.relative as any).create({
            data: { firstName: data.grandparentsData.maternalGrandma.firstName, lastName: data.grandparentsData.maternalGrandma.maidenName || '', gender: 'FEMALE', isAlive: true }
        });
        const mGrandpa = await (prisma.relative as any).create({
            data: { firstName: data.grandparentsData.maternalGrandpa.firstName, lastName: data.grandparentsData.maternalGrandpa.lastName || '', gender: 'MALE', isAlive: true }
        });
        const pGrandma = await (prisma.relative as any).create({
            data: { firstName: data.grandparentsData.paternalGrandma.firstName, lastName: data.grandparentsData.paternalGrandma.maidenName || '', gender: 'FEMALE', isAlive: true }
        });
        const pGrandpa = await (prisma.relative as any).create({
            data: { firstName: data.grandparentsData.paternalGrandpa.firstName, lastName: data.grandparentsData.paternalGrandpa.lastName || '', gender: 'MALE', isAlive: true }
        });

        // 2. Create Parents linked to Grandparents
        const mother = await (prisma.relative as any).create({
            data: {
                firstName: data.motherData.firstName,
                lastName: data.motherData.maidenName || 'Unknown',
                gender: 'FEMALE',
                dateOfBirth: safeDate(data.motherData.yearOfBirth),
                isAlive: data.motherData.isAlive ?? true,
                motherId: mGrandma.id,
                fatherId: mGrandpa.id
            }
        });
        const father = await (prisma.relative as any).create({
            data: {
                firstName: data.fatherData.firstName,
                lastName: data.fatherData.lastName,
                gender: 'MALE',
                dateOfBirth: safeDate(data.fatherData.yearOfBirth),
                isAlive: data.fatherData.isAlive ?? true,
                motherId: pGrandma.id,
                fatherId: pGrandpa.id
            }
        });

        // 2a. Create Partnerships (Marriages)
        // Ensure the couples are linked so they show up as spouses in the tree
        await (prisma.partnership as any).create({
            data: { personAId: mGrandpa.id, personBId: mGrandma.id, type: 'MARRIAGE' }
        });
        await (prisma.partnership as any).create({
            data: { personAId: pGrandpa.id, personBId: pGrandma.id, type: 'MARRIAGE' }
        });
        await (prisma.partnership as any).create({
            data: { personAId: father.id, personBId: mother.id, type: 'MARRIAGE' }
        });

        // 3. Update or Create User's Relative Node
        let userRelative;
        if (user.relativeId) {
            userRelative = await (prisma.relative as any).update({
                where: { id: user.relativeId },
                data: {
                    firstName: data.userData.firstName,
                    lastName: data.userData.lastName,
                    gender: data.userData.gender,
                    dateOfBirth: safeDate(data.userData.yearOfBirth),
                    tribeId: tribeId,
                    clanId: clanId || null,
                    totem: data.userData.totem || null,
                    address: data.userData.address || null,
                    motherId: mother.id,
                    fatherId: father.id
                }
            });
        } else {
            userRelative = await (prisma.relative as any).create({
                data: {
                    firstName: data.userData.firstName,
                    lastName: data.userData.lastName,
                    gender: data.userData.gender,
                    dateOfBirth: safeDate(data.userData.yearOfBirth),
                    userId: user.id,
                    tribeId: tribeId,
                    clanId: clanId || null,
                    totem: data.userData.totem || null,
                    address: data.userData.address || null,
                    motherId: mother.id,
                    fatherId: father.id
                }
            });
        }

        // Mark onboarding as complete and link the relativeId explicitly
        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                hasCompletedOnboarding: true,
                onboardingStep: 4,
                relativeId: userRelative.id // Explicitly link for redundant field compatibility
            },
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                relativeId: true,
                hasCompletedOnboarding: true,
                onboardingStep: true
            }
        });

        res.json({
            message: 'Onboarding completed successfully',
            user: updatedUser,
            parentsCreated: {
                mother: true,
                father: true
            }
        });
    } catch (error) {
        next(error);
    }
};

// Skip onboarding
export const skipOnboarding = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.id;

        const user = await prisma.user.update({
            where: { id: userId },
            data: {
                hasCompletedOnboarding: true,
                onboardingStep: 4
            },
            select: {
                id: true,
                email: true,
                name: true,
                hasCompletedOnboarding: true,
                onboardingStep: true
            }
        });

        res.json({ message: 'Onboarding skipped', user });
    } catch (error) {
        next(error);
    }
};
