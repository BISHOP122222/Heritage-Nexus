import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const partnershipSchema = z.object({
    personAId: z.string().uuid(),
    personBId: z.string().uuid(),
    type: z.enum(['MARRIAGE', 'PARTNERSHIP', 'DIVORCED']).default('MARRIAGE'),
    startDate: z.string().optional().nullable(),
    endDate: z.string().optional().nullable()
});

export const createPartnership = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = partnershipSchema.parse(req.body);
        const partnership = await (prisma as any).partnership.create({
            data: {
                ...data,
                startDate: data.startDate ? new Date(data.startDate) : null,
                endDate: data.endDate ? new Date(data.endDate) : null,
            }
        });
        res.status(201).json(partnership);
    } catch (error) {
        next(error);
    }
};

export const getPartnerships = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const partnerships = await (prisma as any).partnership.findMany({
            include: {
                personA: { select: { firstName: true, lastName: true } },
                personB: { select: { firstName: true, lastName: true } }
            }
        });
        res.json(partnerships);
    } catch (error) {
        next(error);
    }
};

export const deletePartnership = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await (prisma as any).partnership.delete({ where: { id: req.params.id } });
        res.json({ message: 'Partnership removed' });
    } catch (error) {
        next(error);
    }
};
