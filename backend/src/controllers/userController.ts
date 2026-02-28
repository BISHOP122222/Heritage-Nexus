import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

const prisma = new PrismaClient();

// Schemas
const createUserSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(['ADMIN', 'USER']).default('USER'),
    phone: z.string().optional(),
    address: z.string().optional()
});

const updateUserSchema = z.object({
    name: z.string().min(2).optional(),
    email: z.string().email().optional(),
    role: z.enum(['ADMIN', 'USER']).optional(),
    isActive: z.boolean().optional(),
    phone: z.string().nullable().optional(),
    address: z.string().nullable().optional(),
    password: z.string().min(6).optional()
});

// @desc    Get all users (optionally filter by role)
// @route   GET /api/users
// @access  Private/Admin
export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { role, isActive } = req.query;
        const where: any = {};

        if (role) where.role = role.toString();
        if (isActive !== undefined) where.isActive = isActive === 'true';

        const users = await prisma.user.findMany({
            where,
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                isActive: true,
                phone: true,
                address: true,
                avatarUrl: true,
                createdAt: true
            },
            orderBy: { name: 'asc' }
        });
        res.json(users);
    } catch (error) {
        next(error);
    }
};

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Private/Admin
export const getUserById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.params.id },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                isActive: true,
                phone: true,
                address: true,
                avatarUrl: true,
                createdAt: true
            }
        });
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (error) {
        next(error);
    }
};

// @desc    Create user
// @route   POST /api/users
// @access  Private/Admin
export const createUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = createUserSchema.parse(req.body);

        const existingUser = await prisma.user.findUnique({ where: { email: data.email } });
        if (existingUser) return res.status(400).json({ message: 'User with this email already exists' });

        const hashedPassword = await bcrypt.hash(data.password, 10);
        const user = await prisma.user.create({
            data: {
                ...data,
                password: hashedPassword
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                phone: true,
                address: true
            }
        });

        res.status(201).json(user);
    } catch (error) {
        next(error);
    }
};

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Private/Admin
export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = updateUserSchema.parse(req.body);
        const updateData: any = { ...data };

        if (data.password) {
            updateData.password = await bcrypt.hash(data.password, 10);
        }

        const user = await prisma.user.update({
            where: { id: req.params.id },
            data: updateData,
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                isActive: true,
                phone: true,
                address: true
            }
        });

        res.json(user);
    } catch (error) {
        if ((error as any).code === 'P2025') return res.status(404).json({ message: 'User not found' });
        next(error);
    }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await prisma.user.findUnique({ where: { id: req.params.id } });
        if (!user) return res.status(404).json({ message: 'User not found' });

        await prisma.user.delete({ where: { id: req.params.id } });

        res.json({ message: 'User removed' });
    } catch (error) {
        next(error);
    }
};

// @desc    Update current user profile
// @route   PUT /api/users/profile
// @access  Private
export const updateProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = req.user?.id;
        if (!id) return res.status(401).json({ message: 'Not authorized' });

        const {
            name, email, phone, address, avatarUrl,
            currentPassword, newPassword,
            hasCompletedOnboarding, onboardingStep,
            tribeId, clanId, totem
        } = req.body;

        if (name !== undefined && name.trim().length < 2) {
            return res.status(400).json({ message: 'Name must be at least 2 characters' });
        }

        if (email !== undefined && !/^\S+@\S+\.\S+$/.test(email)) {
            return res.status(400).json({ message: 'Invalid email format' });
        }

        const user = await prisma.user.findUnique({ where: { id } });
        if (!user) return res.status(404).json({ message: 'User not found' });

        const rawDataToUpdate: any = { name, email, phone, address, avatarUrl, hasCompletedOnboarding, onboardingStep };
        // Strip undefined values so we only update fields explicitly provided in the request
        const dataToUpdate: any = Object.fromEntries(
            Object.entries(rawDataToUpdate).filter(([_, v]) => v !== undefined)
        );

        if (newPassword) {
            if (!currentPassword) return res.status(400).json({ message: 'Current password is required to set a new one' });
            const isMatch = await bcrypt.compare(currentPassword, user.password);
            if (!isMatch) return res.status(400).json({ message: 'Invalid current password' });
            dataToUpdate.password = await bcrypt.hash(newPassword, 10);
        }

        const updatedUser = await prisma.user.update({
            where: { id },
            data: dataToUpdate,
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                phone: true,
                address: true,
                avatarUrl: true,
                hasCompletedOnboarding: true,
                onboardingStep: true,
                relativeId: true
            }
        });

        // Update linked relative if cultural data is provided
        if (updatedUser.relativeId && (tribeId !== undefined || clanId !== undefined || totem !== undefined)) {
            const relativeUpdate: any = {};
            if (tribeId !== undefined) relativeUpdate.tribeId = tribeId || null;
            if (clanId !== undefined) relativeUpdate.clanId = clanId || null;
            if (totem !== undefined) relativeUpdate.totem = totem || null;

            if (Object.keys(relativeUpdate).length > 0) {
                await (prisma.relative as any).update({
                    where: { id: updatedUser.relativeId },
                    data: relativeUpdate
                });
            }
        }

        // Fetch fresh relative data to return with user
        let relativeData = null;
        if (updatedUser.relativeId) {
            relativeData = await prisma.relative.findUnique({
                where: { id: updatedUser.relativeId },
                select: {
                    tribe: { select: { id: true, name: true } },
                    clan: { select: { id: true, name: true, description: true, totem: true } },
                    totem: true
                }
            });
        }

        res.json({ ...updatedUser, relative: relativeData });
    } catch (error) {
        next(error);
    }
};

// @desc    Get members (simplified)
// @route   GET /api/users/members
// @access  Private
export const getMembers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const members = await prisma.user.findMany({
            where: { isActive: true },
            select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                role: true
            },
            orderBy: { name: 'asc' }
        });

        res.json(members);
    } catch (error) {
        next(error);
    }
};
