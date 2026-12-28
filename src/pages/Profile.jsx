import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import api from '../services/api.js';

export default function Profile() {
  const user = useSelector((state) => state.auth.user);

  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [allergies, setAllergies] = useState('');
  const [exists, setExists] = useState(false); // le profil existe deja en base ?
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  // Charge le profil ; une erreur 404 veut dire "pas encore cree"
  useEffect(() => {
    async function fetchProfile() {
      try {
        setLoading(true);
        const res = await api.get('/profiles/me');
        setPhone(res.data.phone || '');
        setBirthDate(res.data.birthDate ? res.data.birthDate.slice(0, 10) : '');
        setBloodGroup(res.data.bloodGroup || '');
        setAllergies(res.data.allergies || '');
        setExists(true);
      } catch (err) {
        if (err.response?.status !== 404) {
          setError('Impossible de charger le profil');
        }
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    // undefined = champ non envoye (evite d'envoyer "" a l'enum bloodGroup)
    const data = {
      phone: phone || undefined,
      birthDate: birthDate || undefined,
      bloodGroup: bloodGroup || undefined,
      allergies,
    };

    try {
      if (exists) {
        await api.put('/profiles/me', data); // modification
      } else {
        await api.post('/profiles/me', data); // creation
        setExists(true);
      }
      setMessage('Profil enregistré');
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'enregistrement");
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div className="card" style={{ maxWidth: 560, margin: '0 auto' }}>
      <div className="page-title">
        <p className="eyebrow">Mon profil</p>
        <h1 style={{ fontSize: 28 }}>{user.name}</h1>
        <p className="muted" style={{ margin: 0 }}>{user.email}</p>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Téléphone (8 chiffres)
          <input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
        <label>
          Date de naissance
          <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
        </label>
        <label>
          Groupe sanguin
          <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)}>
            <option value="">-- Choisir --</option>
            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </label>
        <label>
          Allergies
          <textarea rows="3" value={allergies} onChange={(e) => setAllergies(e.target.value)} />
        </label>

        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn btn-primary">
          {exists ? 'Mettre à jour' : 'Créer mon profil'}
        </button>
      </form>
    </div>
  );
}
