import mongoose from 'mongoose';

// Modele 6 : le rendez-vous (interaction entre un patient et un medecin)
// Relation 1:N : un patient (User) a plusieurs rendez-vous
const appointmentSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Le patient est obligatoire'],
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: [true, 'Le medecin est obligatoire'],
    },
    date: {
      type: Date,
      required: [true, 'La date est obligatoire'],
    },
    reason: {
      type: String,
      required: [true, 'Le motif est obligatoire'],
      trim: true,
      maxlength: [300, 'Maximum 300 caracteres'],
    },
    status: {
      type: String,
      enum: {
        values: ['en attente', 'confirme', 'annule'],
        message: "{VALUE} n'est pas un statut valide",
      },
      default: 'en attente',
    },
  },
  { timestamps: true }
);

const Appointment = mongoose.model('Appointment', appointmentSchema);
export default Appointment;
