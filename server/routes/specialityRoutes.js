import express from 'express';
import {
  getAllSpecialities,
  getSpecialityById,
  createSpeciality,
  updateSpeciality,
  deleteSpeciality,
} from '../controllers/specialityController.js';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Lecture publique, ecriture reservee a l'admin
router.get('/', getAllSpecialities);
router.get('/:id', getSpecialityById);
router.post('/', protect, adminOnly, createSpeciality);
router.put('/:id', protect, adminOnly, updateSpeciality);
router.delete('/:id', protect, adminOnly, deleteSpeciality);

export default router;
