import React from 'react';
import { Link } from 'react-router-dom';

// Carte reutilisable pour afficher un medecin
export default function DoctorCard({ doctor }) {
  return (
    <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h3 style={{ fontSize: 19 }}>{doctor.name}</h3>
      {/* speciality est "populate" par l'API : c'est un objet { _id, name } */}
      <span style={{ color: 'var(--vert-clair)', fontSize: 14 }}>
        {doctor.speciality ? doctor.speciality.name : 'Sans spécialité'}
      </span>
      <div className="row">
        {doctor.services.map((service) => (
          <span key={service._id} className="badge">{service.name}</span>
        ))}
      </div>
      <Link to={`/medecins/${doctor._id}`} className="btn btn-small" style={{ alignSelf: 'flex-start' }}>
        Voir le profil
      </Link>
    </article>
  );
}
