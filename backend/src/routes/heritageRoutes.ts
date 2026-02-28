import { Router } from 'express';
import { protect } from '../middleware/authMiddleware';
import * as tribeController from '../controllers/tribeController';
import * as clanController from '../controllers/clanController';
import * as relativeController from '../controllers/relativeController';
import * as eventController from '../controllers/eventController';
import * as memoryController from '../controllers/memoryController';
import * as partnershipController from '../controllers/partnershipController';
import * as commentController from '../controllers/commentController';
import { cacheMiddleware } from '../utils/cache';

const router = Router();
console.log('--- LOADING HERITAGE ROUTES V2 (NO CACHE) ---');

// Protect all routes
router.use(protect);

// Tribes
router.get('/tribes', tribeController.getTribes);
router.get('/tribes/:id', tribeController.getTribeById);
router.post('/tribes', tribeController.createTribe);
router.put('/tribes/:id', tribeController.updateTribe);
router.delete('/tribes/:id', tribeController.deleteTribe);

// Clans
router.get('/clans', clanController.getClans);
router.get('/clans/:id', cacheMiddleware(3600), clanController.getClanById);
router.post('/clans', clanController.createClan);
router.put('/clans/:id', clanController.updateClan);
router.delete('/clans/:id', clanController.deleteClan);

// Relatives
router.get('/relatives', relativeController.getRelatives);
router.get('/relatives/tree', cacheMiddleware(300), relativeController.getTreeData);
router.get('/relatives/:id', relativeController.getRelativeById);
router.get('/relatives/:id/bio', relativeController.generateBio);
router.post('/relatives', relativeController.createRelative);
router.put('/relatives/:id', relativeController.updateRelative);
router.delete('/relatives/:id', relativeController.deleteRelative);

// Partnerships
router.get('/partnerships', partnershipController.getPartnerships);
router.post('/partnerships', partnershipController.createPartnership);
router.delete('/partnerships/:id', partnershipController.deletePartnership);

// Events
router.get('/events', eventController.getEvents);
router.get('/events/:id', eventController.getEventById);
router.post('/events', eventController.createEvent);
router.put('/events/:id', eventController.updateEvent);
router.delete('/events/:id', eventController.deleteEvent);
router.post('/events/:id/rsvp', eventController.rsvpToEvent);

// Memories
router.get('/memories', memoryController.getMemories);
router.post('/memories', memoryController.createMemory);
router.put('/memories/:id', memoryController.updateMemory);
router.delete('/memories/:id', memoryController.deleteMemory);

// Comments
router.get('/comments', commentController.getComments);
router.post('/comments', commentController.createComment);
router.delete('/comments/:id', commentController.deleteComment);

export default router;
