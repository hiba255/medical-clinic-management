import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api.js';

export default function BookAppointment() {
  const { doctorId } = useParams(); // present seulement si on vient de la fiche d'un medecin
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  // Formulaire controle : chaque champ est lie a un state
  const [doctor, setDoctor] = useState(doctorId || '');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);

  // Assistant IA : symptomes -> specialite conseillee
  const [symptomes, setSymptomes] = useState('');
  const [suggestion, setSuggestion] = useState(null); // { specialite, conseil }
  const [loadingAI, setLoadingAI] = useState(false);
  const [errorAI, setErrorAI] = useState(null);

  // Liste des medecins pour le <select>
  useEffect(() => {
    async function fetchDoctors() {
      try {
        const res = await api.get('/doctors');
        setDoctors(res.data);
      } catch (err) {
        setError('Impossible de charger les médecins');
      }
    }
    fetchDoctors();
  }, []);

  const handleSuggererIA = async () => {
    setErrorAI(null);
    if (symptomes.trim().length < 5) {
      setErrorAI('Décrivez vos symptômes en quelques mots');
      return;
    }
    try {
      setLoadingAI(true);
      const res = await api.post('/ai/suggest', { symptomes });
      setSuggestion(res.data);
      setDoctor(''); // on vide le choix pour afficher les medecins conseilles
    } catch (err) {
      setErrorAI(err.response?.data?.message || "Erreur de l'assistant IA");
    } finally {
      setLoadingAI(false);
    }
  };

  // Si l'IA a conseille une specialite, on n'affiche que les medecins de cette specialite
  const doctorsToShow = suggestion
    ? doctors.filter((d) => d.speciality && d.speciality.name === suggestion.specialite)
    : doctors;

  const handleSubmit = async (e) => {
    e.preventDefault(); // empeche le rechargement de la page
    setError(null);

    if (!doctor || !date || !time || !reason.trim()) {
      setError('Tous les champs sont obligatoires');
      return;
    }

    try {
      setSending(true);
      // On assemble la date et l'heure en un seul objet Date
      await api.post('/appointments', {
        doctor,
        date: new Date(`${date}T${time}`),
        reason,
      });
      navigate('/rendez-vous');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la réservation');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 560, margin: '0 auto' }}>
      <div className="page-title">
        <p className="eyebrow">Réservation</p>
        <h1 style={{ fontSize: 28 }}>Prendre rendez-vous</h1>
      </div>

      {/* Assistant IA (facultatif) */}
      <div className="form" style={{ marginBottom: 28, paddingBottom: 28, borderBottom: '1px solid var(--ligne)' }}>
        <label>
          Vous ne savez pas quel médecin choisir ? Décrivez vos symptômes
          <textarea rows="2" value={symptomes} onChange={(e) => setSymptomes(e.target.value)} />
        </label>
        <button type="button" className="btn" onClick={handleSuggererIA} disabled={loadingAI}>
          {loadingAI ? 'Analyse en cours...' : 'Demander à l’assistant IA'}
        </button>
        {errorAI && <p className="error">{errorAI}</p>}
        {suggestion && (
          <div className="card" style={{ padding: 18 }}>
            <p style={{ margin: 0 }}>
              Spécialité conseillée : <strong style={{ color: 'var(--vert-clair)' }}>{suggestion.specialite}</strong>
            </p>
            <p className="muted" style={{ margin: '6px 0' }}>{suggestion.conseil}</p>
            <p className="muted" style={{ margin: 0, fontSize: 12 }}>
              Ceci n'est pas un diagnostic médical.{' '}
              <button type="button" className="btn btn-small" onClick={() => setSuggestion(null)}>
                Voir tous les médecins
              </button>
            </p>
          </div>
        )}
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Médecin
          <select value={doctor} onChange={(e) => setDoctor(e.target.value)}>
            <option value="">-- Choisir un médecin --</option>
            {doctorsToShow.map((d) => (
              <option key={d._id} value={d._id}>
                {d.name} — {d.speciality ? d.speciality.name : ''}
              </option>
            ))}
          </select>
        </label>
        <div className="row">
          <label style={{ flex: 1 }}>
            Date
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label style={{ flex: 1 }}>
            Heure
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </label>
        </div>
        <label>
          Motif
          <textarea rows="3" value={reason} onChange={(e) => setReason(e.target.value)} />
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn btn-primary" disabled={sending}>
          {sending ? 'Envoi...' : 'Confirmer la demande'}
        </button>
      </form>
    </div>
  );
}
