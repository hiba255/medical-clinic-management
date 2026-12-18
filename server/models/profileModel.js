import mongoose from 'mongoose';

// Modele 2 : le profil medical du patient
// Relation 1:1 -> un utilisateur a un seul profil (unique: true sur user)
const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, "L'utilisateur est obligatoire"],
      unique: true,
    },
    phone: {
      type: String,
      trim: true,
      match: [/^[0-9]{8}$/, 'Le telephone doit contenir 8 chiffres'],
    },
    birthDate: {
      type: Date,
    },
    bloodGroup: {
      type: String,
      enum: {
        values: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        message: "{VALUE} n'est pas un groupe sanguin valide",
      },
    },
    allergies: {
      type: String,
      trim: true,
      maxlength: [300, 'Maximum 300 caracteres'],
    },
  },
  { timestamps: true }
);

const Profile = mongoose.model('Profile', profileSchema);
export default Profile;
