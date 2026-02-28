import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const memorySchema = z.object({
    title: z.string().min(2),
    description: z.string().optional(),
    imageUrl: z.string().optional(),
    videoUrl: z.string().optional(),
    date: z.string().optional(),
    location: z.string().optional(),
    relativeId: z.string().uuid(),
    category: z.string().optional().default('PHOTO'),
});

export const getMemories = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { relativeId } = req.query;
        const where = relativeId ? { relativeId: String(relativeId) } : {};
        const memories = await prisma.memory.findMany({
            where,
            include: { relative: { select: { firstName: true, lastName: true } } },
            orderBy: { createdAt: 'desc' }
        });
        res.json(memories);
    } catch (error) {
        next(error);
    }
};

export const createMemory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = memorySchema.parse(req.body);
        const memory = await prisma.memory.create({
            data: {
                ...data,
                date: data.date ? new Date(data.date) : null
            }
        });
        res.status(201).json(memory);
    } catch (error) {
        next(error);
    }
};

export const updateMemory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = memorySchema.partial().parse(req.body);
        const { id } = req.params;

        // Handle date conversion if present
        const updateData: any = { ...data };
        if (data.date) {
            updateData.date = new Date(data.date);
        }

        const memory = await prisma.memory.update({
            where: { id },
            data: updateData
        });
        res.json(memory);
    } catch (error) {
        next(error);
    }
};

export const deleteMemory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await prisma.memory.delete({ where: { id: req.params.id } });
        res.json({ message: 'Memory deleted' });
    } catch (error) {
        next(error);
    }
};
