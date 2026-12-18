import express from 'express';
import {
  getMyProfile,
  createMyProfile,
  updateMyProfile,
  deleteMyProfile,
  getAllProfiles,
} from '../controllers/profileController.js';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Toutes ces routes sont privees : protect est obligatoire
router.get('/me', protect, getMyProfile);
router.post('/me', protect, createMyProfile);
router.put('/me', protect, updateMyProfile);
router.delete('/me', protect, deleteMyProfile);
router.get('/', protect, adminOnly, getAllProfiles);

export default router;
