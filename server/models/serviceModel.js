import mongoose from 'mongoose';

// Modele 4 : un service medical propose par la clinique (ex : Consultation, Echographie)
const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Le nom du service est obligatoire'],
      unique: true,
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Le prix est obligatoire'],
      min: [0, 'Le prix ne peut pas etre negatif'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [300, 'Maximum 300 caracteres'],
    },
  },
  { timestamps: true }
);

const Service = mongoose.model('Service', serviceSchema);
export default Service;
