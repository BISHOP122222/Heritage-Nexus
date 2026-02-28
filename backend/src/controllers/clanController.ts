import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const clanSchema = z.object({
    name: z.string().min(2),
    description: z.string().optional(),
    tribeId: z.string().uuid(),
});

export const getClans = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { tribeId } = req.query;
        const where = tribeId ? { tribeId: String(tribeId) } : {};
        const clans = await prisma.clan.findMany({
            where,
            include: { tribe: { select: { name: true } }, _count: { select: { relatives: true } } },
            orderBy: { name: 'asc' }
        });
        res.json(clans);
    } catch (error) {
        next(error);
    }
};

export const getClanById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const clan = await prisma.clan.findUnique({
            where: { id: req.params.id },
            include: { tribe: true, relatives: { take: 10 } }
        });
        if (!clan) return res.status(404).json({ message: 'Clan not found' });
        res.json(clan);
    } catch (error) {
        next(error);
    }
};

export const createClan = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = clanSchema.parse(req.body);
        const clan = await prisma.clan.create({ data });
        res.status(201).json(clan);
    } catch (error) {
        next(error);
    }
};

export const updateClan = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = clanSchema.partial().parse(req.body);
        const clan = await prisma.clan.update({
            where: { id: req.params.id },
            data
        });
        res.json(clan);
    } catch (error) {
        next(error);
    }
};

export const deleteClan = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await prisma.clan.delete({ where: { id: req.params.id } });
        res.json({ message: 'Clan deleted' });
    } catch (error) {
        next(error);
    }
};
