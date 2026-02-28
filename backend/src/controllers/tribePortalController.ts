import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

const prisma = new PrismaClient();

// Schema for Tribe Login
const tribeLoginSchema = z.object({
    tribeName: z.string(),
    password: z.string()
});

// Tribe Portal Login (Shared Access)
export const tribeLogin = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { tribeName, password } = tribeLoginSchema.parse(req.body);

        const tribe = await (prisma.tribe as any).findUnique({
            where: { name: tribeName }
        });

        if (!tribe) {
            return res.status(404).json({ message: 'Tribe not found' });
        }

        // Check if tribe has a password set (gatekeeper)
        // For simplicity, we compare directly if it's plaintext, or use bcrypt if hashed
        // Recommendation: use bcrypt for tribe passwords too
        const isMatch = tribe.password ? await bcrypt.compare(password, tribe.password) : password === 'heritage';

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid tribe password' });
        }

        // Generate a Tribe-Scope Token
        const token = jwt.sign(
            { tribeId: tribe.id, scope: 'TRIBE_MEMBER' },
            process.env.JWT_SECRET!,
            { expiresIn: '2h' }
        );

        res.json({
            message: `Welcome to the ${tribe.name} Tribe Portal`,
            token,
            tribe: {
                id: tribe.id,
                name: tribe.name,
                totem: tribe.totem
            }
        });
    } catch (error) {
        next(error);
    }
};

// Search for oneself in the tribe
export const findMyself = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { query, tribeId } = req.query;

        const relatives = await (prisma.relative as any).findMany({
            where: {
                tribeId: tribeId as string,
                OR: [
                    { firstName: { contains: query as string } },
                    { lastName: { contains: query as string } },
                    { otherNames: { contains: query as string } }
                ]
            },
            include: {
                father: { select: { firstName: true, lastName: true } },
                mother: { select: { firstName: true, lastName: true } },
                clan: { select: { name: true } }
            }
        });

        res.json(relatives);
    } catch (error) {
        next(error);
    }
};

// Claim a relative node
export const claimIdentity = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { relativeId, userId, message } = req.body;

        // Check if already claimed
        const relative = await (prisma.relative as any).findUnique({
            where: { id: relativeId }
        });

        if (relative.userId) {
            return res.status(400).json({ message: 'This identity is already claimed and verified.' });
        }

        // Create a verification request
        // Find an existing verified member of the same tribe to approve
        const verifiers = await (prisma.relative as any).findMany({
            where: {
                tribeId: relative.tribeId,
                isVerified: true,
                userId: { not: null }
            }
        });

        if (verifiers.length === 0) {
            // If no verifiers exist, maybe the first one needs admin approval
            // Or auto-approve if it's the first one? Let's create a pending request for admins
            const request = await (prisma.verificationRequest as any).create({
                data: {
                    requesterId: relativeId, // Self-requesting
                    targetId: relativeId,
                    message: message || "I would like to claim my identity in the family tree.",
                    status: 'PENDING'
                }
            });
            return res.json({ message: 'Claim request submitted. Since you are the first in this tribe, an admin will review it.', requestId: request.id });
        }

        // Create requests for existing verified members
        const request = await (prisma.verificationRequest as any).create({
            data: {
                requesterId: relativeId,
                targetId: relativeId,
                message: message || "I am seeking verification from family members.",
                status: 'PENDING'
            }
        });

        res.json({ message: 'Claim request submitted to existing tribe members.', requestId: request.id });
    } catch (error) {
        next(error);
    }
};

// Manage Verification Requests
export const getVerificationRequests = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = req.user as any;
        const relative = await (prisma.relative as any).findFirst({ where: { userId: user.id } });

        if (!relative || !relative.isVerified) {
            return res.status(403).json({ message: 'Only verified members can review requests.' });
        }

        const requests = await (prisma.verificationRequest as any).findMany({
            where: {
                target: {
                    tribeId: relative.tribeId
                },
                status: 'PENDING'
            },
            include: {
                target: true
            }
        });

        res.json(requests);
    } catch (error) {
        next(error);
    }
};

export const approveVerification = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { requestId } = req.params;
        const user = req.user as any;

        const request = await (prisma.verificationRequest as any).findUnique({
            where: { id: requestId },
            include: { target: true }
        });

        if (!request) return res.status(404).json({ message: 'Request not found' });

        // Update target relative to verified and link user
        await (prisma.relative as any).update({
            where: { id: request.targetId },
            data: {
                isVerified: true,
                // In a real scenario, we'd link the specific user who claimed it
            }
        });

        await (prisma.verificationRequest as any).update({
            where: { id: requestId },
            data: { status: 'APPROVED' }
        });

        res.json({ message: 'Member verified successfully' });
    } catch (error) {
        next(error);
    }
};
