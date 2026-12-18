import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

// Middleware "sentinelle" : verifie le jeton JWT avant d'acceder a une route privee
export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Le jeton doit arriver sous la forme : "Bearer <token>"
  if (!authHeader || !authHeader.startsWith('Bearer')) {
    return res.status(401).json({ message: 'Non autorise, aucun jeton fourni' });
  }

  try {
    const token = authHeader.split(' ')[1]; // on garde seulement la partie <token>
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // { id, role, iat, exp }

    // On recupere l'utilisateur sans son mot de passe et on l'attache a la requete
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ message: 'Utilisateur introuvable' });
    }
    next(); // on passe au controleur
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Votre session a expire, reconnectez-vous' });
    }
    return res.status(401).json({ message: 'Non autorise, jeton invalide' });
  }
};

// Middleware de role : a placer APRES protect
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: 'Acces reserve aux administrateurs' });
};
