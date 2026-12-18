import mongoose from 'mongoose';

// Modele 1 : l'utilisateur (patient ou administrateur)
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Le nom est obligatoire'],
      trim: true,
      minlength: [2, 'Le nom doit contenir au moins 2 caracteres'],
    },
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Email invalide'],
    },
    password: {
      type: String,
      required: [true, 'Le mot de passe est obligatoire'],
      minlength: [6, 'Le mot de passe doit contenir au moins 6 caracteres'],
    },
    role: {
      type: String,
      enum: { values: ['patient', 'admin'], message: "{VALUE} n'est pas un role valide" },
      default: 'patient',
    },
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);
export default User;
