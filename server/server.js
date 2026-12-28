import 'dotenv/config'; // charge les variables du fichier .env dans process.env
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import specialityRoutes from './routes/specialityRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import doctorRoutes from './routes/doctorRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import aiRoutes from './routes/aiRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// CORS : on autorise seulement les origines de la liste (ex : Vite en local, Vercel en ligne)
const whitelist = (process.env.CORS_ORIGINS || 'http://localhost:5173').split(',');
app.use(cors({ origin: whitelist }));

// Middleware pour lire le JSON envoye dans le corps des requetes (req.body)
app.use(express.json());

// Montage des routes
app.use('/api/users', userRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/specialities', specialityRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/ai', aiRoutes);

// Route de sante : pour verifier que l'API et la base fonctionnent
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    database: mongoose.connection.readyState === 1 ? 'connectee' : 'deconnectee',
    uptimeSeconds: Math.round(process.uptime()),
  });
});

// Demarrage : on se connecte d'abord a MongoDB, puis on lance le serveur
(async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT, () => console.log(`Serveur demarre sur le port ${PORT}`));
  } catch (err) {
    console.error('Erreur au demarrage :', err.message);
    process.exit(1);
  }
})();
