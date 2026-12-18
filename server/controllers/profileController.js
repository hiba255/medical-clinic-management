import Profile from '../models/profileModel.js';

// GET /api/profiles/me : le profil du patient connecte
export const getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id }).populate('user', 'name email');
    if (!profile) {
      return res.status(404).json({ message: 'Profil pas encore cree' });
    }
    return res.status(200).json(profile);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// POST /api/profiles/me : creer son profil (un seul par utilisateur -> 1:1)
export const createMyProfile = async (req, res) => {
  try {
    const exists = await Profile.findOne({ user: req.user._id });
    if (exists) {
      return res.status(409).json({ message: 'Vous avez deja un profil' });
    }

    const { phone, birthDate, bloodGroup, allergies } = req.body;
    // L'utilisateur vient toujours du jeton (req.user), jamais du body
    const profile = await Profile.create({ user: req.user._id, phone, birthDate, bloodGroup, allergies });
    return res.status(201).json(profile);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: err.message });
  }
};

// PUT /api/profiles/me : modifier son profil
export const updateMyProfile = async (req, res) => {
  try {
    const { phone, birthDate, bloodGroup, allergies } = req.body;
    const profile = await Profile.findOneAndUpdate(
      { user: req.user._id },
      { phone, birthDate, bloodGroup, allergies },
      { new: true, runValidators: true }
    );
    if (!profile) {
      return res.status(404).json({ message: 'Profil pas encore cree' });
    }
    return res.status(200).json(profile);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: err.message });
  }
};

// DELETE /api/profiles/me : supprimer son profil
export const deleteMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOneAndDelete({ user: req.user._id });
    if (!profile) {
      return res.status(404).json({ message: 'Profil introuvable' });
    }
    return res.status(200).json({ message: 'Profil supprime' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// GET /api/profiles : tous les profils (admin)
export const getAllProfiles = async (req, res) => {
  try {
    const profiles = await Profile.find().populate('user', 'name email');
    return res.status(200).json(profiles);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
