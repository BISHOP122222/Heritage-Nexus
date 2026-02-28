import { Router } from 'express';
import { protect, authorize } from '../middleware/authMiddleware';
import * as userController from '../controllers/userController';

const router = Router();

// All routes require authentication
router.use(protect);

// Profile update (any authenticated user)
router.put('/profile', userController.updateProfile);

// Get members (for dropdowns / relative linking)
router.get('/members', authorize('ADMIN'), userController.getMembers);

// Admin only routes
router.get('/', authorize('ADMIN'), userController.getUsers);
router.get('/:id', authorize('ADMIN'), userController.getUserById);
router.post('/', authorize('ADMIN'), userController.createUser);
router.put('/:id', authorize('ADMIN'), userController.updateUser);
router.delete('/:id', authorize('ADMIN'), userController.deleteUser);

export default router;
