import { Router } from 'express';
import authRoutes from './authRoutes';
import userRoutes from './userRoutes';
import dashboardRoutes from './dashboardRoutes';
import systemSettingsRoutes from './systemSettingsRoutes';
import uploadRoutes from './uploadRoutes';
import onboardingRoutes from './onboardingRoutes';
import photoRoutes from './photoRoutes';
import chatRoutes from './chatRoutes';
import notificationRoutes from './notificationRoutes';

// Heritage Platform Routes
import heritageRoutes from './heritageRoutes';
import tribePortalRoutes from './tribePortalRoutes';

const router = Router();

// Authentication
router.use('/auth', authRoutes);

// Tribe Portal (Search & Identify)
router.use('/tribe-portal', tribePortalRoutes);

// User management
router.use('/users', userRoutes);

// Dashboard (role-based)
router.use('/dashboard', dashboardRoutes);

// Heritage Platform Modules
router.use('/heritage', heritageRoutes);

// System & Utility
router.use('/settings', systemSettingsRoutes);
router.use('/upload', uploadRoutes);
router.use('/onboarding', onboardingRoutes);
router.use('/photos', photoRoutes);
router.use('/notifications', notificationRoutes);

// AI Chat Assistant
router.use('/chat', chatRoutes);

export default router;

