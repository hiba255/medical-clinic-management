import Appointment from '../models/appointmentModel.js';
import Doctor from '../models/doctorModel.js';

// GET /api/appointments : tous les rendez-vous (admin)
export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('patient', 'name email')
      .populate('doctor', 'name')
      .sort({ date: 1 });
    return res.status(200).json(appointments);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// GET /api/appointments/my-appointments : les rendez-vous du patient connecte (1:N)
export const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.user._id })
      .populate('doctor', 'name')
      .sort({ date: 1 });
    return res.status(200).json(appointments);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// GET /api/appointments/:id : un rendez-vous (son proprietaire ou l'admin)
export const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('patient', 'name email')
      .populate('doctor', 'name');
    if (!appointment) {
      return res.status(404).json({ message: 'Rendez-vous introuvable' });
    }
    // patient est "populate" : son id est donc appointment.patient._id
    if (appointment.patient._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Acces refuse' });
    }
    return res.status(200).json(appointment);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    return res.status(500).json({ message: err.message });
  }
};

// POST /api/appointments : prendre un rendez-vous
export const createAppointment = async (req, res) => {
  try {
    const { doctor, date, reason } = req.body;
    if (!doctor || !date || !reason || !reason.trim()) {
      return res.status(400).json({ message: 'Medecin, date et motif sont obligatoires' });
    }
    if (new Date(date) < new Date()) {
      return res.status(400).json({ message: 'La date doit etre dans le futur' });
    }

    const doctorExists = await Doctor.findById(doctor);
    if (!doctorExists) {
      return res.status(404).json({ message: 'Medecin introuvable' });
    }

    // Le medecin a-t-il deja un rendez-vous a cette date ? -> 409
    const taken = await Appointment.findOne({ doctor, date, status: { $ne: 'annule' } });
    if (taken && taken.status !== 'annule') {
      return res.status(409).json({ message: 'Ce creneau est deja pris' });
    }

    // Le patient est toujours l'utilisateur connecte (req.user), jamais le body
    const appointment = await Appointment.create({ patient: req.user._id, doctor, date, reason });
    return res.status(201).json(appointment);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    return res.status(500).json({ message: err.message });
  }
};

// PUT /api/appointments/:id : modifier (le patient : date/motif, l'admin : aussi le statut)
export const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Rendez-vous introuvable' });
    }
    if (appointment.patient.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Acces refuse' });
    }

    const { date, reason, status } = req.body;
    if (date) appointment.date = date;
    if (reason) appointment.reason = reason;
    // Le patient peut seulement annuler ; l'admin peut mettre n'importe quel statut
    if (status) {
      if (req.user.role !== 'admin' && status !== 'annule') {
        return res.status(403).json({ message: 'Seul un administrateur peut confirmer un rendez-vous' });
      }
      appointment.status = status;
    }

    const updated = await appointment.save(); // save() relance les validateurs du schema
    return res.status(200).json(updated);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    return res.status(500).json({ message: err.message });
  }
};

// DELETE /api/appointments/:id : supprimer (son proprietaire ou l'admin)
export const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Rendez-vous introuvable' });
    }
    if (appointment.patient.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Acces refuse' });
    }
    await Appointment.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: 'Rendez-vous supprime' });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    return res.status(500).json({ message: err.message });
  }
};
