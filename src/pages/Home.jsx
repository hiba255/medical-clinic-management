import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';

export default function Home() {
  const [specialities, setSpecialities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Charge les specialites une seule fois, a l'affichage de la page
  useEffect(() => {
    async function fetchSpecialities() {
      try {
        setLoading(true);
        const res = await api.get('/specialities');
        setSpecialities(res.data);
      } catch (err) {
        setError('Impossible de charger les spécialités');
      } finally {
        setLoading(false);
      }
    }
    fetchSpecialities();
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">Clinique médicale</p>
          <h1>
            Prendre soin de vous,
            <br />
            en toute sérénité.
          </h1>
          <p className="muted" style={{ fontSize: 16, maxWidth: 460 }}>
            Choisissez votre médecin, réservez un créneau en quelques clics et retrouvez tous vos
            rendez-vous au même endroit.
          </p>
          <div className="row">
            <Link to="/rendez-vous/nouveau" className="btn btn-primary">Prendre rendez-vous</Link>
            <Link to="/medecins" className="btn">Voir nos médecins</Link>
          </div>
        </div>
        <div className="hero-deco">
          {/* Decoration : une croix medicale dans un cercle */}
          <svg width="180" height="180" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="50" cy="50" r="44" />
            <path d="M50 28v44M28 50h44" />
          </svg>
        </div>
      </section>

      <section>
        <h2 className="section-title">Nos spécialités</h2>
        {loading && <p>Chargement...</p>}
        {error && <p className="error">Erreur : {error}</p>}
        {!loading && !error && specialities.length === 0 && (
          <p className="muted">Aucune spécialité pour le moment.</p>
        )}
        <div className="card-grid">
          {specialities.map((speciality) => (
            <div key={speciality._id} className="card">
              <h3 style={{ fontSize: 19, marginBottom: 8 }}>{speciality.name}</h3>
              <p className="muted" style={{ margin: 0 }}>{speciality.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
