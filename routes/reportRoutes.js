import express from 'express';
import { dailyReport, monthlyReport } from '../controllers/reportController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { permit } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/daily', authenticate, permit('parkingmanager'), dailyReport);
router.get('/monthly', authenticate, permit('parkingmanager'), monthlyReport);

export default router;
