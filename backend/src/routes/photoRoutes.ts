import { Router } from 'express';
import { protect } from '../middleware/authMiddleware';
import {
    uploadPhoto,
    getUserPhotos,
    getPhotoById,
    deletePhoto,
    updatePhoto,
    upload
} from '../controllers/photoController';

const router = Router();

// All routes require authentication
router.use(protect);

router.post('/upload', upload.single('photo'), uploadPhoto);
router.get('/', getUserPhotos);
router.get('/:id', getPhotoById);
router.put('/:id', updatePhoto);
router.delete('/:id', deletePhoto);

export default router;
