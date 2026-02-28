import { Router } from 'express';
import { protect, authorize } from '../middleware/authMiddleware';
import * as dashboardController from '../controllers/dashboardController';

const router = Router();

// Public dashboard stats (Disabled)
// router.get('/public-stats', publicDashboardController.getPublicStats);

// Restricted routes require authentication
router.use(protect);

// Heritage Platform Statistics
router.get('/stats', dashboardController.getDashboardStats);
router.get('/map-data', dashboardController.getMapData);

export default router;
