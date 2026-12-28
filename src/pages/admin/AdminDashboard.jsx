import React, { useState } from 'react';
import AdminSpecialities from './AdminSpecialities.jsx';
import AdminServices from './AdminServices.jsx';
import AdminDoctors from './AdminDoctors.jsx';
import AdminAppointments from './AdminAppointments.jsx';

export default function AdminDashboard() {
  // Onglet affiche (un simple state, pas besoin d'une nouvelle route)
  const [tab, setTab] = useState('appointments');

  const tabs = [
    { key: 'appointments', label: 'Rendez-vous' },
    { key: 'doctors', label: 'Médecins' },
    { key: 'specialities', label: 'Spécialités' },
    { key: 'services', label: 'Services' },
  ];

  return (
    <>
      <div className="page-title">
        <p className="eyebrow">Administration</p>
        <h1 style={{ fontSize: 34 }}>Tableau de bord</h1>
      </div>

      <div className="row" style={{ marginBottom: 32 }}>
        {tabs.map((t) => (
          <button
            key={t.key}
            className={tab === t.key ? 'btn btn-small btn-primary' : 'btn btn-small'}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Affichage conditionnel de l'onglet choisi */}
      {tab === 'appointments' && <AdminAppointments />}
      {tab === 'doctors' && <AdminDoctors />}
      {tab === 'specialities' && <AdminSpecialities />}
      {tab === 'services' && <AdminServices />}
    </>
  );
}
