import { Router } from 'express';
import * as tribePortalController from '../controllers/tribePortalController';
import { protect } from '../middleware/authMiddleware';

const router = Router();

// Tribe-wide Access (Public/Gatekeeper)
router.post('/login', tribePortalController.tribeLogin);

// Search for identity (Requires Tribe Token ideally, but public for now in this scope)
router.get('/find-myself', tribePortalController.findMyself);

// Claim Identity (Requires User account to link, or just submits request)
router.post('/claim', tribePortalController.claimIdentity);

// Verification Management (Requires Verified User account)
router.get('/verifications', protect, tribePortalController.getVerificationRequests);
router.post('/verifications/:requestId/approve', protect, tribePortalController.approveVerification);

export default router;
