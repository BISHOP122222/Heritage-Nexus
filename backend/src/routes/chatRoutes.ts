import { Router } from 'express';
import { chat } from '../controllers/chatController';
import { protect } from '../middleware/authMiddleware';

const router = Router();

// POST /api/chat
router.post('/', protect, chat);

export default router;
