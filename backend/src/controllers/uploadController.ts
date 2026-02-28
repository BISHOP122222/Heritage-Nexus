import { Request, Response, NextFunction } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Configure storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.resolve(process.cwd(), 'uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'profile-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only images are allowed'));
        }
    }
});

// Single file upload middleware
export const uploadMiddleware = upload.single('photo');

/**
 * Handles profile photo upload.
 * Can target a User, Relative, or Memory.
 */
export const handleUpload = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log('[UPLOAD] Request received. File:', req.file ? 'exists' : 'missing');
        console.log('[UPLOAD] Body:', req.body);

        if (!req.file) {
            console.error('[UPLOAD] No file uploaded in request');
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const fileUrl = `/uploads/${req.file.filename}`;
        const { targetType, targetId } = req.body;
        const currentUserId = (req.user as any)?.id;

        console.log(`[UPLOAD] Processing targetType: ${targetType}, targetId: ${targetId}`);

        // Handle database updates based on target
        if (targetType === 'USER' && currentUserId) {
            await prisma.user.update({
                where: { id: currentUserId },
                data: { avatarUrl: fileUrl }
            });
            console.log('[UPLOAD] Updated User avatarUrl');
        } else if (targetType === 'RELATIVE' && targetId) {
            await prisma.relative.update({
                where: { id: targetId },
                data: { imageUrl: fileUrl }
            });
            console.log(`[UPLOAD] Updated Relative ${targetId} imageUrl`);
        } else if (targetType === 'MEMORY' && targetId) {
            await prisma.memory.update({
                where: { id: targetId },
                data: { imageUrl: fileUrl }
            });
            console.log(`[UPLOAD] Updated Memory ${targetId} imageUrl`);
        } else {
            console.log('[UPLOAD] No auto-save performed (standalone upload or missing target data)');
        }

        res.json({
            url: fileUrl,
            filename: req.file.filename,
            mimetype: req.file.mimetype,
            size: req.file.size
        });
    } catch (error) {
        console.error('[UPLOAD] Error in handleUpload:', error);
        next(error);
    }
};
