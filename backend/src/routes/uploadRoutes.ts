import { Router } from 'express';
import { handleUpload, uploadMiddleware } from '../controllers/uploadController';
import { protect } from '../middleware/authMiddleware';

const router = Router();

router.post('/', protect, uploadMiddleware, handleUpload);

export default router;
