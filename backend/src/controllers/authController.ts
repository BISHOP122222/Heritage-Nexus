import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import crypto from 'crypto';
import { sendWelcomeEmail, sendResetEmail } from '../utils/mailer';

const prisma = new PrismaClient();

// Schemas
const registerSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(['ADMIN', 'USER']).default('USER'),
    relativeId: z.string().uuid().optional().nullable()
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string()
});

export const register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, email, password, role, relativeId } = registerSchema.parse(req.body);

        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: role || 'USER',
                relativeId
            }
        });

        if (relativeId) {
            await (prisma.relative as any).update({
                where: { id: relativeId },
                data: { userId: user.id }
            });
        }

        // Send Welcome Email
        await sendWelcomeEmail(user.email, user.name);

        // Generate Token
        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET!,
            { expiresIn: '1d' }
        );

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                avatarUrl: user.avatarUrl,
                hasCompletedOnboarding: user.hasCompletedOnboarding,
                onboardingStep: user.onboardingStep,
                relative: null // New user won't have cultural data yet unless linked immediately, but standard register flow helps to keep structure consistent
            }
        });
    } catch (error) {
        next(error);
    }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log('[DEBUG] --- START LOGIN PROCESS ---');
        const { email, password } = loginSchema.parse(req.body);
        console.log(`[DEBUG] Attempting login for: "${email}" (Length: ${email.length})`);

        const user = await prisma.user.findUnique({
            where: { email },
            include: {
                relative: {
                    select: {
                        tribe: { select: { id: true, name: true } },
                        clan: { select: { id: true, name: true, description: true, totem: true } },
                        totem: true
                    }
                }
            }
        });

        if (!user) {
            console.log(`[DEBUG] User NOT FOUND in database for email: "${email}"`);
            // Check if any user exists at all
            const count = await prisma.user.count();
            console.log(`[DEBUG] Total users in DB: ${count}`);
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        console.log(`[DEBUG] User found: ${user.email} (ID: ${user.id})`);
        console.log(`[DEBUG] Comparing password...`);
        const isMatch = await bcrypt.compare(password, user.password);
        console.log(`[DEBUG] Password match result: ${isMatch}`);

        if (!isMatch) {
            console.log(`[DEBUG] Password MISMATCH for user: ${email}`);
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        if (!user.isActive) {
            console.log(`[DEBUG] User is INACTIVE: ${email}`);
            return res.status(403).json({ message: 'Account is disabled' });
        }

        console.log(`[DEBUG] Generating JWT...`);
        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET!,
            { expiresIn: '1d' }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                avatarUrl: user.avatarUrl,
                hasCompletedOnboarding: user.hasCompletedOnboarding,
                onboardingStep: user.onboardingStep,
                relative: user.relative
            }
        });
    } catch (error) {
        console.error('[DEBUG] Login error:', error);
        next(error);
    }
};

export const getMe = async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as { id: string; role: string } | undefined;
    const userId = user?.id;
    try {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                avatarUrl: true,
                isActive: true,
                hasCompletedOnboarding: true,
                onboardingStep: true,
                createdAt: true,
                relative: {
                    select: {
                        tribe: { select: { id: true, name: true } },
                        clan: { select: { id: true, name: true, description: true, totem: true } },
                        totem: true
                    }
                }
            }
        });
        res.json(user);
    } catch (error) {
        next(error);
    }
}

// Forgot Password
export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email } = z.object({ email: z.string().email() }).parse(req.body);

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Generate Reset Token
        const resetToken = crypto.randomBytes(32).toString('hex');
        const hashedToken = crypto
            .createHash('sha256')
            .update(resetToken)
            .digest('hex');
        const expires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

        await (prisma.user as any).update({
            where: { id: user.id },
            data: {
                resetPasswordToken: hashedToken,
                resetPasswordExpires: expires
            }
        });

        // Send Reset Email
        const resetURL = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
        await sendResetEmail(user.email, resetURL);

        res.json({ message: 'Password reset link sent to your email' });
    } catch (error) {
        next(error);
    }
};

// Verify OTP
export const verifyOTP = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { token } = z.object({ token: z.string() }).parse(req.body);

        const hashedToken = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');

        const user = await (prisma.user as any).findFirst({
            where: {
                resetPasswordToken: hashedToken,
                resetPasswordExpires: { gte: new Date() }
            }
        });

        if (!user) {
            return res.status(400).json({ message: 'Invalid or expired token' });
        }

        res.json({ message: 'Token verified successfully' });
    } catch (error) {
        next(error);
    }
};

// Reset Password
export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { token, password } = z.object({
            token: z.string(),
            password: z.string().min(6)
        }).parse(req.body);

        const hashedToken = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');

        const user = await (prisma.user as any).findFirst({
            where: {
                resetPasswordToken: hashedToken,
                resetPasswordExpires: { gte: new Date() }
            }
        });

        if (!user) {
            return res.status(400).json({ message: 'Invalid or expired token' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await (prisma.user as any).update({
            where: { id: user.id },
            data: {
                password: hashedPassword,
                resetPasswordToken: null,
                resetPasswordExpires: null
            }
        });

        res.json({ message: 'Password reset successfully' });
    } catch (error) {
        next(error);
    }
};
