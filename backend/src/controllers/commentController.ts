import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const commentSchema = z.object({
    content: z.string().min(1).max(1000),
    memoryId: z.string().uuid().optional(),
    relativeId: z.string().uuid().optional()
});

export const createComment = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = commentSchema.parse(req.body);
        const authorId = (req as any).user.id;

        if (!data.memoryId && !data.relativeId) {
            return res.status(400).json({ message: 'Comment must be attached to either a memory or relative' });
        }

        const comment = await (prisma as any).comment.create({
            data: {
                ...data,
                authorId
            },
            include: {
                author: { select: { id: true, name: true, avatarUrl: true } }
            }
        });

        res.status(201).json(comment);
    } catch (error) {
        next(error);
    }
};

export const getComments = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { memoryId, relativeId } = req.query;

        const comments = await (prisma as any).comment.findMany({
            where: {
                ...(memoryId && { memoryId: memoryId as string }),
                ...(relativeId && { relativeId: relativeId as string })
            },
            include: {
                author: { select: { id: true, name: true, avatarUrl: true } }
            },
            orderBy: { createdAt: 'desc' }
        });

        res.json(comments);
    } catch (error) {
        next(error);
    }
};

export const deleteComment = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const comment = await (prisma as any).comment.findUnique({
            where: { id: req.params.id }
        });

        if (!comment) {
            return res.status(404).json({ message: 'Comment not found' });
        }

        const userId = (req as any).user.id;
        const userRole = (req as any).user.role;

        if (comment.authorId !== userId && userRole !== 'ADMIN') {
            return res.status(403).json({ message: 'Not authorized to delete this comment' });
        }

        await (prisma as any).comment.delete({ where: { id: req.params.id } });
        res.json({ message: 'Comment deleted' });
    } catch (error) {
        next(error);
    }
};
