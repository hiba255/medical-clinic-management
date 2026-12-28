import React, { useState, useEffect } from 'react';
import api from '../../services/api.js';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAppointments() {
      try {
        setLoading(true);
        const res = await api.get('/appointments');
        setAppointments(res.data);
      } catch (err) {
        setError('Impossible de charger les rendez-vous');
      } finally {
        setLoading(false);
      }
    }
    fetchAppointments();
  }, []);

  // Changer le statut : confirme ou annule (PUT)
  const handleStatus = async (id, status) => {
    try {
      await api.put(`/appointments/${id}`, { status });
      setAppointments(appointments.map((a) => (a._id === id ? { ...a, status } : a)));
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la modification');
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      {error && <p className="error">Erreur : {error}</p>}
      {appointments.length === 0 && <p className="muted">Aucun rendez-vous.</p>}
      {appointments.map((a) => (
        <div key={a._id} className="list-item">
          <div style={{ width: 170 }}>
            <div style={{ color: 'var(--vert-clair)' }}>{new Date(a.date).toLocaleDateString('fr-FR')}</div>
            <div className="muted">
              {new Date(a.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
          <div className="grow">
            <div>{a.patient ? a.patient.name : 'Patient supprimé'} → {a.doctor ? a.doctor.name : 'Médecin supprimé'}</div>
            <div className="muted">{a.reason}</div>
          </div>
          <StatusBadge status={a.status} />
          {a.status === 'en attente' && (
            <button className="btn btn-small btn-primary" onClick={() => handleStatus(a._id, 'confirme')}>Confirmer</button>
          )}
          {a.status !== 'annule' && (
            <button className="btn btn-small btn-danger" onClick={() => handleStatus(a._id, 'annule')}>Annuler</button>
          )}
        </div>
      ))}
    </div>
  );
}
