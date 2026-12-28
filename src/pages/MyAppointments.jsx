import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';
import StatusBadge from '../components/StatusBadge.jsx';

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAppointments() {
      try {
        setLoading(true);
        const res = await api.get('/appointments/my-appointments');
        setAppointments(res.data);
      } catch (err) {
        setError('Impossible de charger vos rendez-vous');
      } finally {
        setLoading(false);
      }
    }
    fetchAppointments();
  }, []);

  // Annuler = modifier le statut (PUT)
  const handleCancel = async (id) => {
    try {
      const res = await api.put(`/appointments/${id}`, { status: 'annule' });
      // On remplace l'ancien rendez-vous par le nouveau (sans modifier le tableau directement)
      setAppointments(appointments.map((a) => (a._id === id ? { ...a, status: res.data.status } : a)));
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'annulation");
    }
  };

  // Supprimer (DELETE)
  const handleDelete = async (id) => {
    try {
      await api.delete(`/appointments/${id}`);
      setAppointments(appointments.filter((a) => a._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la suppression');
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <>
      <div className="page-title">
        <p className="eyebrow">Espace patient</p>
        <h1 style={{ fontSize: 34 }}>Mes rendez-vous</h1>
      </div>

      {error && <p className="error">Erreur : {error}</p>}

      <Link to="/rendez-vous/nouveau" className="btn btn-primary" style={{ marginBottom: 24 }}>
        Nouveau rendez-vous
      </Link>

      {appointments.length === 0 ? (
        <p className="muted">Vous n'avez aucun rendez-vous.</p>
      ) : (
        appointments.map((a) => (
          <div key={a._id} className="list-item">
            <div style={{ width: 150 }}>
              <div style={{ color: 'var(--vert-clair)' }}>{new Date(a.date).toLocaleDateString('fr-FR')}</div>
              <div className="muted">
                {new Date(a.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
            <div className="grow">
              <div>{a.doctor ? a.doctor.name : 'Médecin supprimé'}</div>
              <div className="muted">{a.reason}</div>
            </div>
            <StatusBadge status={a.status} />
            {a.status !== 'annule' && (
              <button className="btn btn-small" onClick={() => handleCancel(a._id)}>Annuler</button>
            )}
            <button className="btn btn-small btn-danger" onClick={() => handleDelete(a._id)}>Supprimer</button>
          </div>
        ))
      )}
    </>
  );
}
