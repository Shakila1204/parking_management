import express from 'express';
import { addVehicle } from '../controllers/vehicleController.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authenticate, addVehicle);

export default router;
