import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const eventSchema = z.object({
    title: z.string().min(2),
    type: z.string(),
    date: z.string(),
    location: z.string().optional(),
    description: z.string().optional(),
    isPublic: z.boolean().default(true),
});

export const getEvents = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const events = await prisma.event.findMany({
            include: { _count: { select: { attendees: true } } },
            orderBy: { date: 'asc' }
        });
        res.json(events);
    } catch (error) {
        next(error);
    }
};

export const getEventById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const event = await prisma.event.findUnique({
            where: { id: req.params.id },
            include: { attendees: { include: { relative: true } } }
        });
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.json(event);
    } catch (error) {
        next(error);
    }
};

export const createEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = eventSchema.parse(req.body);
        const event = await prisma.event.create({
            data: {
                ...data,
                date: new Date(data.date)
            }
        });
        res.status(201).json(event);
    } catch (error) {
        next(error);
    }
};

export const updateEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = eventSchema.partial().parse(req.body);
        const event = await prisma.event.update({
            where: { id: req.params.id },
            data: {
                ...data,
                date: data.date ? new Date(data.date) : undefined
            }
        });
        res.json(event);
    } catch (error) {
        next(error);
    }
};

export const deleteEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await prisma.event.delete({ where: { id: req.params.id } });
        res.json({ message: 'Event deleted' });
    } catch (error) {
        next(error);
    }
};

export const rsvpToEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id: eventId } = req.params;
        const { status } = req.body;
        const userId = (req as any).user.id;

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { relativeId: true }
        });

        if (!user?.relativeId) {
            return res.status(400).json({ message: "Only users linked to a relative node can RSVP." });
        }

        const rsvp = await prisma.eventRelative.upsert({
            where: {
                eventId_relativeId: {
                    eventId,
                    relativeId: user.relativeId
                }
            },
            update: { status },
            create: {
                eventId,
                relativeId: user.relativeId,
                status: status || 'GOING'
            }
        });

        res.json(rsvp);
    } catch (error) {
        next(error);
    }
};
