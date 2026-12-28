import React from 'react';

// Texte affiche pour chaque statut enregistre en base
const labels = {
  'en attente': 'En attente',
  confirme: 'Confirmé',
  annule: 'Annulé',
};

// Badge colore selon le statut du rendez-vous
export default function StatusBadge({ status }) {
  let className = 'badge';
  if (status === 'confirme') className = 'badge badge-confirme';
  if (status === 'annule') className = 'badge badge-annule';

  return <span className={className}>{labels[status]}</span>;
}
