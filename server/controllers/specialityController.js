import Speciality from '../models/specialityModel.js';
import Doctor from '../models/doctorModel.js';

// GET /api/specialities : toutes les specialites
export const getAllSpecialities = async (req, res) => {
  try {
    const specialities = await Speciality.find().sort({ name: 1 });
    return res.status(200).json(specialities);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// GET /api/specialities/:id : une specialite + ses medecins (relation 1:N)
export const getSpecialityById = async (req, res) => {
  try {
    const speciality = await Speciality.findById(req.params.id);
    if (!speciality) {
      return res.status(404).json({ message: 'Specialite introuvable' });
    }
    // On cherche tous les medecins qui ont cette specialite
    const doctors = await Doctor.find({ speciality: speciality._id }).select('name phone');
    return res.status(200).json({ speciality, doctors });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    return res.status(500).json({ message: err.message });
  }
};

// POST /api/specialities (admin)
export const createSpeciality = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Le nom de la specialite est obligatoire' });
    }

    const exists = await Speciality.findOne({ name: name.trim() });
    if (exists) {
      return res.status(409).json({ message: 'Cette specialite existe deja' });
    }

    const speciality = await Speciality.create({ name, description });
    return res.status(201).json(speciality);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: err.message });
  }
};

// PUT /api/specialities/:id (admin)
export const updateSpeciality = async (req, res) => {
  try {
    const speciality = await Speciality.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // renvoie le document modifie
      runValidators: true, // applique les regles du schema
    });
    if (!speciality) {
      return res.status(404).json({ message: 'Specialite introuvable' });
    }
    return res.status(200).json(speciality);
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

// DELETE /api/specialities/:id (admin)
export const deleteSpeciality = async (req, res) => {
  try {
    // On refuse si des medecins utilisent encore cette specialite
    const nbDoctors = await Doctor.countDocuments({ speciality: req.params.id });
    if (nbDoctors > 0) {
      return res.status(409).json({ message: 'Impossible : des medecins ont cette specialite' });
    }

    const speciality = await Speciality.findByIdAndDelete(req.params.id);
    if (!speciality) {
      return res.status(404).json({ message: 'Specialite introuvable' });
    }
    return res.status(200).json({ message: 'Specialite supprimee' });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    return res.status(500).json({ message: err.message });
  }
};
