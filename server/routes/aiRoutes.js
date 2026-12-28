import express from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import Speciality from '../models/specialityModel.js';
import { suggererSpecialite } from '../services/geminiService.js';

const router = express.Router();

// POST /api/ai/suggest : le patient decrit ses symptomes, l'IA conseille une specialite
router.post('/suggest', protect, async (req, res) => {
  const { symptomes } = req.body;

  if (!symptomes || symptomes.trim().length < 5) {
    return res.status(400).json({ message: 'Decrivez vos symptomes (5 caracteres minimum)' });
  }
  if (symptomes.length > 500) {
    return res.status(400).json({ message: 'Maximum 500 caracteres' });
  }

  try {
    // On donne a l'IA uniquement les specialites qui existent dans notre base
    const specialities = await Speciality.find().select('name');
    const noms = specialities.map((s) => s.name);

    const suggestion = await suggererSpecialite(symptomes.trim(), noms);
    return res.status(200).json(suggestion);
  } catch (err) {
    // 502 : l'erreur vient du service externe (Gemini), pas de notre serveur
    return res.status(502).json({ message: "L'assistant IA est indisponible, reessayez plus tard" });
  }
});

export default router;
