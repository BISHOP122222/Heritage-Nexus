import { Router } from 'express';
import { protect } from '../middleware/authMiddleware';
import {
    getOnboardingStatus,
    updateOnboardingStep,
    completeOnboarding,
    skipOnboarding
} from '../controllers/onboardingController';

const router = Router();

// All routes require authentication
router.use(protect);

router.get('/status', getOnboardingStatus);
router.put('/step', updateOnboardingStep);
router.post('/complete', completeOnboarding);
router.post('/skip', skipOnboarding);

export default router;
