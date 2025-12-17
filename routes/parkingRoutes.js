import express from 'express';
import { recordEntry, recordExit } from '../controllers/parkingController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { permit } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/entry', authenticate, permit('parkingmanager'), recordEntry);
router.post('/exit', authenticate, permit('parkingmanager'), recordExit);

export default router;
