import express from 'express';
import {
  getAllAppointments,
  getMyAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} from '../controllers/appointmentController.js';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';

const router = express.Router();

// La route statique /my-appointments doit etre AVANT /:id
router.get('/my-appointments', protect, getMyAppointments);
router.get('/', protect, adminOnly, getAllAppointments);
router.get('/:id', protect, getAppointmentById);
router.post('/', protect, createAppointment);
router.put('/:id', protect, updateAppointment);
router.delete('/:id', protect, deleteAppointment);

export default router;
