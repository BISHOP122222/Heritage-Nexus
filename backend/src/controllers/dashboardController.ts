import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get main dashboard statistics (Heritage Admin/User)
export const getDashboardStats = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const [
            totalTribes,
            totalClans,
            totalRelatives,
            totalEvents,
            totalMemories
        ] = await Promise.all([
            prisma.tribe.count(),
            prisma.clan.count(),
            prisma.relative.count(),
            prisma.event.count(),
            prisma.memory.count()
        ]);

        const upcomingEvents = await prisma.event.findMany({
            where: { date: { gte: new Date() } },
            orderBy: { date: 'asc' },
            take: 5
        });

        // Get system settings
        let settings = await prisma.systemSettings.findFirst();
        if (!settings) {
            settings = await prisma.systemSettings.create({
                data: {
                    appName: "Heritage System",
                    primaryColor: "#5D4037",
                    secondaryColor: "#8D6E63"
                }
            });
        }

        const [relatives, memories, events] = await Promise.all([
            prisma.relative.findMany({ take: 5, orderBy: { createdAt: 'desc' }, select: { id: true, firstName: true, lastName: true, createdAt: true } }).catch(() => []),
            prisma.memory.findMany({ take: 5, orderBy: { createdAt: 'desc' }, select: { id: true, title: true, createdAt: true, relative: { select: { firstName: true } } } }).catch(() => []),
            prisma.event.findMany({ take: 5, orderBy: { createdAt: 'desc' }, select: { id: true, title: true, createdAt: true } }).catch(() => [])
        ]);

        const recentActivity = [
            ...relatives.map(r => ({ id: r.id, type: 'RELATIVE', title: 'New Ancestor Added', desc: `${r.firstName} ${r.lastName} was added to the lineage.`, time: r.createdAt })),
            ...memories.map(m => ({ id: m.id, type: 'MEMORY', title: 'Memory Archived', desc: `"${m.title}" was saved for ${m.relative?.firstName || 'a relative'}.`, time: m.createdAt })),
            ...events.map(e => ({ id: e.id, type: 'EVENT', title: 'Event Created', desc: `${e.title} was scheduled for the family.`, time: e.createdAt }))
        ].sort((a, b) => (b.time?.getTime() || 0) - (a.time?.getTime() || 0)).slice(0, 10);

        res.json({
            overview: {
                totalTribes: totalTribes || 0,
                totalClans: totalClans || 0,
                totalRelatives: totalRelatives || 0,
                totalEvents: totalEvents || 0,
                totalMemories: totalMemories || 0,
                appName: settings.appName
            },
            upcomingEvents: upcomingEvents || [],
            recentActivity
        });
    } catch (error) {
        console.error('Dashboard Stats Error:', error);
        res.status(500).json({ message: 'Internal server error while fetching dashboard statistics' });
    }
};

// Heritage Platform Statistics
export const getMapData = async (req: Request, res: Response, next: NextFunction) => {
    // Return empty heritage data for now
    res.json({ points: [], events: [], meta: { totalTribes: 0, totalLocations: 0 } });
};

