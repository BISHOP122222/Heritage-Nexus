import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get system settings
export const getSystemSettings = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let settings = await prisma.systemSettings.findFirst();

        // If no settings exist, create default ones
        if (!settings) {
            settings = await prisma.systemSettings.create({
                data: {
                    appName: "Heritage System",
                    primaryColor: "#5D4037",
                    secondaryColor: "#8D6E63"
                }
            });
        }

        res.json(settings);
    } catch (error) {
        next(error);
    }
};

// Update system settings
export const updateSystemSettings = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {
            appName,
            organizationName,
            contactEmail,
            logoUrl,
            primaryColor,
            secondaryColor,
            discoveryGoal,
            preservationRate
        } = req.body;

        const existingSettings = await prisma.systemSettings.findFirst();

        let settings;
        if (existingSettings) {
            settings = await prisma.systemSettings.update({
                where: { id: existingSettings.id },
                data: {
                    appName,
                    organizationName,
                    contactEmail,
                    logoUrl,
                    primaryColor,
                    secondaryColor,
                    discoveryGoal: discoveryGoal ? parseInt(discoveryGoal) : undefined,
                    preservationRate: preservationRate ? parseInt(preservationRate) : undefined
                }
            });
        } else {
            settings = await prisma.systemSettings.create({
                data: {
                    appName,
                    organizationName,
                    contactEmail,
                    logoUrl,
                    primaryColor,
                    secondaryColor,
                    discoveryGoal: discoveryGoal ? parseInt(discoveryGoal) : undefined,
                    preservationRate: preservationRate ? parseInt(preservationRate) : undefined
                }
            });
        }

        res.json(settings);
    } catch (error) {
        next(error);
    }
};
