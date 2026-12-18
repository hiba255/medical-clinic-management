import mongoose from 'mongoose';

// Modele 3 : la specialite medicale (ex : Cardiologie, Pediatrie)
// Relation 1:N -> une specialite a plusieurs medecins (la ref est dans doctorModel)
const specialitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Le nom de la specialite est obligatoire'],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [300, 'Maximum 300 caracteres'],
    },
  },
  { timestamps: true }
);

const Speciality = mongoose.model('Speciality', specialitySchema);
export default Speciality;
