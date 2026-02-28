import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * GET /api/notifications
 */
export const getNotifications = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req.user as any).id;

        // 1. Sync upcoming events into notifications for this user
        // In a real production app, this might be a background job.
        // For the Heritage platform, we'll do it on-the-fly for the logged-in user's relevant events.
        await syncEventNotifications(userId);

        const notifications = await prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: 20
        });

        res.json(notifications);
    } catch (error) {
        next(error);
    }
};

/**
 * POST /api/notifications/:id/read
 */
export const markAsRead = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const userId = (req.user as any).id;

        await prisma.notification.updateMany({
            where: { id, userId },
            data: { isRead: true }
        });

        res.json({ success: true });
    } catch (error) {
        next(error);
    }
};

/**
 * Helper to sync events/reunions to notifications
 */
async function syncEventNotifications(userId: string) {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        include: { relative: true }
    });

    if (!user?.relativeId) return;

    // Fetch upcoming events (next 30 days)
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);

    const upcomingEvents = await prisma.event.findMany({
        where: {
            date: {
                gte: new Date(),
                lte: thirtyDaysFromNow
            },
            OR: [
                { isPublic: true },
                { attendees: { some: { relativeId: user.relativeId } } }
            ]
        }
    });

    for (const event of upcomingEvents) {
        const notifId = `event-${event.id}-${userId}`;

        // Only create if it doesn't exist for this user
        const exists = await prisma.notification.findFirst({
            where: {
                userId,
                title: event.title,
                createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } // Check unique per 24h
            }
        });

        if (!exists) {
            const daysLeft = Math.ceil((event.date.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
            let message = '';
            if (daysLeft === 0) message = "Happening today! Don't miss out.";
            else if (daysLeft === 1) message = "Happening tomorrow! Prepare for the gathering.";
            else message = `Coming up in ${daysLeft} days. Get ready!`;

            await prisma.notification.create({
                data: {
                    userId,
                    title: event.title,
                    message: message,
                    type: event.type === 'REUNION' ? 'REUNION' : 'EVENT',
                    link: '/events',
                }
            });
        }
    }
}
