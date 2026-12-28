import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api.js';

export default function DoctorDetail() {
  const { id } = useParams(); // l'id vient de l'URL /medecins/:id
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDoctor() {
      try {
        setLoading(true);
        const res = await api.get(`/doctors/${id}`);
        setDoctor(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Médecin introuvable');
      } finally {
        setLoading(false);
      }
    }
    fetchDoctor();
  }, [id]);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p className="error">Erreur : {error}</p>;

  return (
    <div className="card" style={{ maxWidth: 700 }}>
      <p className="eyebrow">{doctor.speciality ? doctor.speciality.name : ''}</p>
      <h1 style={{ fontSize: 34, margin: '10px 0 8px' }}>{doctor.name}</h1>
      {doctor.phone && <p className="muted">Téléphone : {doctor.phone}</p>}

      <h2 style={{ fontSize: 20, margin: '28px 0 14px' }}>Services proposés</h2>
      {doctor.services.length === 0 && <p className="muted">Aucun service.</p>}
      {doctor.services.map((service) => (
        <div key={service._id} className="list-item">
          <div className="grow">
            <div>{service.name}</div>
            <div className="muted">{service.description}</div>
          </div>
          <span>{service.price} DT</span>
        </div>
      ))}

      <div className="row" style={{ marginTop: 28 }}>
        <Link to={`/rendez-vous/nouveau/${doctor._id}`} className="btn btn-primary">
          Prendre rendez-vous
        </Link>
        <button className="btn" onClick={() => navigate(-1)}>Retour</button>
      </div>
    </div>
  );
}
