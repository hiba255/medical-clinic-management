import React, { useState, useEffect } from 'react';
import api from '../../services/api.js';

export default function AdminSpecialities() {
  const [specialities, setSpecialities] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState(null);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!name.trim()) {
      setError('Le nom est obligatoire');
      return;
    }
    try {
      const res = await api.post('/specialities', { name, description });
      setSpecialities([...specialities, res.data]); // ajout sans modifier l'ancien tableau
      setName('');
      setDescription('');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/specialities/${id}`);
      setSpecialities(specialities.filter((s) => s._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la suppression');
    }
  };

  return (
    <div className="two-columns">
      <form className="card form" onSubmit={handleSubmit}>
        <h2 style={{ fontSize: 20 }}>Nouvelle spécialité</h2>
        <label>
          Nom
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Description
          <textarea rows="2" value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn btn-primary">Ajouter</button>
      </form>

      <div>
        {specialities.map((s) => (
          <div key={s._id} className="list-item">
            <div className="grow">
              <div>{s.name}</div>
              <div className="muted">{s.description}</div>
            </div>
            <button className="btn btn-small btn-danger" onClick={() => handleDelete(s._id)}>Supprimer</button>
          </div>
        ))}
      </div>
    </div>
  );
}
