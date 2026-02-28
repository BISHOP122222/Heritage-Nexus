import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const prisma = new PrismaClient();

// Configure multer for file upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, '../../uploads/photos');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'photo-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
        cb(null, true);
    } else {
        cb(new Error('Only image files are allowed'));
    }
};

export const upload = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
    fileFilter
});

// Upload photo
export const uploadPhoto = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.id;
        const file = req.file;

        if (!file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const { title, description, relativeIds } = req.body;

        const photo = await (prisma.photo as any).create({
            data: {
                title: title || file.originalname,
                description: description || null,
                imageUrl: `/uploads/photos/${file.filename}`,
                uploadedById: userId,
                relativeIds: relativeIds || null
            }
        });

        res.status(201).json(photo);
    } catch (error) {
        next(error);
    }
};

// Get all photos for current user
export const getUserPhotos = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.id;

        const photos = await (prisma.photo as any).findMany({
            where: { uploadedById: userId },
            orderBy: { createdAt: 'desc' },
            include: {
                uploadedBy: {
                    select: { name: true, email: true }
                }
            }
        });

        res.json(photos);
    } catch (error) {
        next(error);
    }
};

// Get photo by ID
export const getPhotoById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const photo = await (prisma.photo as any).findUnique({
            where: { id: req.params.id },
            include: {
                uploadedBy: {
                    select: { name: true, email: true }
                }
            }
        });

        if (!photo) {
            return res.status(404).json({ message: 'Photo not found' });
        }

        res.json(photo);
    } catch (error) {
        next(error);
    }
};

// Delete photo
export const deletePhoto = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.id;
        const photoId = req.params.id;

        const photo = await (prisma.photo as any).findUnique({
            where: { id: photoId }
        });

        if (!photo) {
            return res.status(404).json({ message: 'Photo not found' });
        }

        if (photo.uploadedById !== userId) {
            return res.status(403).json({ message: 'Unauthorized to delete this photo' });
        }

        // Delete file from filesystem
        const filePath = path.join(__dirname, '../../', photo.imageUrl);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        await (prisma.photo as any).delete({
            where: { id: photoId }
        });

        res.json({ message: 'Photo deleted successfully' });
    } catch (error) {
        next(error);
    }
};

// Update photo metadata
export const updatePhoto = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.id;
        const photoId = req.params.id;
        const { title, description, relativeIds } = req.body;

        const photo = await (prisma.photo as any).findUnique({
            where: { id: photoId }
        });

        if (!photo) {
            return res.status(404).json({ message: 'Photo not found' });
        }

        if (photo.uploadedById !== userId) {
            return res.status(403).json({ message: 'Unauthorized to update this photo' });
        }

        const updatedPhoto = await (prisma.photo as any).update({
            where: { id: photoId },
            data: {
                title: title !== undefined ? title : photo.title,
                description: description !== undefined ? description : photo.description,
                relativeIds: relativeIds !== undefined ? relativeIds : photo.relativeIds
            }
        });

        res.json(updatedPhoto);
    } catch (error) {
        next(error);
    }
};
