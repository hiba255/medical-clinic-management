import mongoose from 'mongoose';

// Fonction de connexion a MongoDB (appelee au demarrage du serveur)
async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGO_URI est manquant dans le fichier .env');
  }
  await mongoose.connect(uri, { autoIndex: true });
  console.log('MongoDB connecte');
}

export default connectDB;
