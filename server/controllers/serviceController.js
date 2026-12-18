import Service from '../models/serviceModel.js';
import Doctor from '../models/doctorModel.js';

// GET /api/services : tous les services
export const getAllServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ name: 1 });
    return res.status(200).json(services);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// GET /api/services/:id : un service + les medecins qui le proposent (cote inverse du N:N)
export const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service introuvable' });
    }
    // Mongoose cherche les medecins dont le tableau "services" contient cet id
    const doctors = await Doctor.find({ services: service._id })
      .select('name speciality')
      .populate('speciality', 'name');
    return res.status(200).json({ service, doctors });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    return res.status(500).json({ message: err.message });
  }
};

// POST /api/services (admin)
export const createService = async (req, res) => {
  try {
    const { name, price, description } = req.body;
    if (!name || !name.trim() || price === undefined) {
      return res.status(400).json({ message: 'Le nom et le prix sont obligatoires' });
    }

    const exists = await Service.findOne({ name: name.trim() });
    if (exists) {
      return res.status(409).json({ message: 'Ce service existe deja' });
    }

    const service = await Service.create({ name, price, description });
    return res.status(201).json(service);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: err.message });
  }
};

// PUT /api/services/:id (admin)
export const updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!service) {
      return res.status(404).json({ message: 'Service introuvable' });
    }
    return res.status(200).json(service);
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

// DELETE /api/services/:id (admin)
export const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service introuvable' });
    }
    return res.status(200).json({ message: 'Service supprime' });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    return res.status(500).json({ message: err.message });
  }
};
