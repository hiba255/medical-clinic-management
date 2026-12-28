import React, { useState, useEffect } from 'react';
import api from '../services/api.js';
import DoctorCard from '../components/DoctorCard.jsx';

export default function DoctorList() {
  const [doctors, setDoctors] = useState([]);
  const [specialities, setSpecialities] = useState([]);
  const [selected, setSelected] = useState(''); // '' = toutes les specialites
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Les specialites pour les boutons de filtre (une seule fois)
  useEffect(() => {
    async function fetchSpecialities() {
      try {
        const res = await api.get('/specialities');
        setSpecialities(res.data);
      } catch (err) {
        setError('Impossible de charger les spécialités');
      }
    }
    fetchSpecialities();
  }, []);

  // Les medecins : recharges a chaque changement de filtre (dependance [selected])
  useEffect(() => {
    async function fetchDoctors() {
      try {
        setLoading(true);
        const url = selected ? `/doctors?speciality=${selected}` : '/doctors';
        const res = await api.get(url);
        setDoctors(res.data);
      } catch (err) {
        setError('Impossible de charger les médecins');
      } finally {
        setLoading(false);
      }
    }
    fetchDoctors();
  }, [selected]);

  return (
    <>
      <div className="page-title">
        <p className="eyebrow">Équipe médicale</p>
        <h1 style={{ fontSize: 36 }}>Nos médecins</h1>
      </div>

      <div className="row" style={{ marginBottom: 32 }}>
        <button
          className={selected === '' ? 'btn btn-small btn-primary' : 'btn btn-small'}
          onClick={() => setSelected('')}
        >
          Toutes
        </button>
        {specialities.map((speciality) => (
          <button
            key={speciality._id}
            className={selected === speciality._id ? 'btn btn-small btn-primary' : 'btn btn-small'}
            onClick={() => setSelected(speciality._id)}
          >
            {speciality.name}
          </button>
        ))}
      </div>

      {loading && <p>Chargement...</p>}
      {error && <p className="error">Erreur : {error}</p>}
      {!loading && doctors.length === 0 && <p className="muted">Aucun médecin trouvé.</p>}

      <div className="card-grid">
        {doctors.map((doctor) => (
          <DoctorCard key={doctor._id} doctor={doctor} />
        ))}
      </div>
    </>
  );
}
