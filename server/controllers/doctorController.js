import Doctor from '../models/doctorModel.js';
import Speciality from '../models/specialityModel.js';

// GET /api/doctors : tous les medecins avec leur specialite et leurs services
// Filtre optionnel : /api/doctors?speciality=<id>
export const getAllDoctors = async (req, res) => {
  try {
    const filter = {};
    if (req.query.speciality) {
      filter.speciality = req.query.speciality;
    }
    // populate remplace les ObjectId par les vrais documents (on garde seulement certains champs)
    const doctors = await Doctor.find(filter)
      .populate('speciality', 'name')
      .populate('services', 'name price')
      .sort({ name: 1 });
    return res.status(200).json(doctors);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    return res.status(500).json({ message: err.message });
  }
};

// GET /api/doctors/:id : un medecin
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id)
      .populate('speciality', 'name description')
      .populate('services', 'name price description');
    if (!doctor) {
      return res.status(404).json({ message: 'Medecin introuvable' });
    }
    return res.status(200).json(doctor);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    return res.status(500).json({ message: err.message });
  }
};

// POST /api/doctors (admin)
// body : { name, speciality: "<id>", services: ["<id>", "<id>"], phone }
export const createDoctor = async (req, res) => {
  try {
    const { name, speciality, services, phone } = req.body;
    if (!name || !name.trim() || !speciality) {
      return res.status(400).json({ message: 'Le nom et la specialite sont obligatoires' });
    }

    // La specialite doit exister
    const specialityExists = await Speciality.findById(speciality);
    if (!specialityExists) {
      return res.status(404).json({ message: 'Specialite introuvable' });
    }

    const doctor = await Doctor.create({ name, speciality, services, phone });
    return res.status(201).json(doctor);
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

// PUT /api/doctors/:id (admin)
export const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doctor) {
      return res.status(404).json({ message: 'Medecin introuvable' });
    }
    return res.status(200).json(doctor);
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

// DELETE /api/doctors/:id (admin)
export const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: 'Medecin introuvable' });
    }
    return res.status(200).json({ message: 'Medecin supprime' });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    return res.status(500).json({ message: err.message });
  }
};
