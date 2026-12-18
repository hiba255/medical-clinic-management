import mongoose from 'mongoose';

// Modele 5 : le medecin
const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Le nom du medecin est obligatoire'],
      trim: true,
    },
    // Relation 1:N : chaque medecin a UNE specialite, une specialite a PLUSIEURS medecins
    speciality: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Speciality',
      required: [true, 'La specialite est obligatoire'],
    },
    // Relation N:N : un medecin propose plusieurs services,
    // et un service peut etre propose par plusieurs medecins (tableau d'ObjectId)
    services: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
      },
    ],
    phone: {
      type: String,
      trim: true,
      match: [/^[0-9]{8}$/, 'Le telephone doit contenir 8 chiffres'],
    },
  },
  { timestamps: true }
);

const Doctor = mongoose.model('Doctor', doctorSchema);
export default Doctor;
