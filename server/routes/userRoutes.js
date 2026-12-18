import express from 'express';
import { registerUser, loginUser, getUserProfile, getAllUsers } from '../controllers/userController.js';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getUserProfile);
router.get('/', protect, adminOnly, getAllUsers);

export default router;
