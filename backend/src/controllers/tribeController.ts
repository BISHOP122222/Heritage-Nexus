import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

const prisma = new PrismaClient();

const tribeSchema = z.object({
    name: z.string().min(2),
    description: z.string().optional(),
    history: z.string().optional(),
    totem: z.string().optional(),
    password: z.string().min(4).optional(),
});

export const getTribes = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const tribes = await prisma.tribe.findMany({
            include: { _count: { select: { clans: true, relatives: true } } },
            orderBy: { name: 'asc' }
        });
        res.json(tribes);
    } catch (error) {
        next(error);
    }
};

export const getTribeById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const tribe = await prisma.tribe.findUnique({
            where: { id: req.params.id },
            include: { clans: true, relatives: { take: 10 } }
        });
        if (!tribe) return res.status(404).json({ message: 'Tribe not found' });
        res.json(tribe);
    } catch (error) {
        next(error);
    }
};

export const createTribe = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = tribeSchema.parse(req.body);
        if (data.password) {
            data.password = await bcrypt.hash(data.password, 10);
        }
        const tribe = await (prisma.tribe as any).create({ data });
        res.status(201).json(tribe);
    } catch (error) {
        next(error);
    }
};

export const updateTribe = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = tribeSchema.partial().parse(req.body);
        if (data.password) {
            data.password = await bcrypt.hash(data.password, 10);
        }
        const tribe = await (prisma.tribe as any).update({
            where: { id: req.params.id },
            data
        });
        res.json(tribe);
    } catch (error) {
        next(error);
    }
};

export const deleteTribe = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await prisma.tribe.delete({ where: { id: req.params.id } });
        res.json({ message: 'Tribe deleted' });
    } catch (error) {
        next(error);
    }
};
