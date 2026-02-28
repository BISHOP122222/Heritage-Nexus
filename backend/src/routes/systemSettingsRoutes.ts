import { Router } from 'express';
import { protect, authorize } from '../middleware/authMiddleware';
import * as systemSettingsController from '../controllers/systemSettingsController';

const router = Router();

// Restricted routes require authentication and Admin role
router.use(protect);
router.use(authorize('ADMIN'));

router.get('/', systemSettingsController.getSystemSettings);
router.put('/', systemSettingsController.updateSystemSettings);

export default router;
