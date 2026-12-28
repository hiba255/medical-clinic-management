import React, { useState, useEffect } from 'react';
import api from '../../services/api.js';

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [specialities, setSpecialities] = useState([]);
  const [services, setServices] = useState([]);

  // Champs du formulaire
  const [name, setName] = useState('');
  const [speciality, setSpeciality] = useState('');
  const [selectedServices, setSelectedServices] = useState([]); // tableau d'id (relation N:N)
  const [phone, setPhone] = useState('');
  const [error, setError] = useState(null);

  // Une fonction pour (re)charger les medecins, utilisee au debut et apres un ajout
  async function fetchDoctors() {
    try {
      const res = await api.get('/doctors');
      setDoctors(res.data);
    } catch (err) {
      setError('Impossible de charger les médecins');
    }
  }

  useEffect(() => {
    async function fetchLists() {
      try {
        const resSpecialities = await api.get('/specialities');
        const resServices = await api.get('/services');
        setSpecialities(resSpecialities.data);
        setServices(resServices.data);
      } catch (err) {
        setError('Impossible de charger les listes');
      }
    }
    fetchLists();
    fetchDoctors();
  }, []);

  // Coche / decoche un service
  const handleToggleService = (id) => {
    if (selectedServices.includes(id)) {
      setSelectedServices(selectedServices.filter((s) => s !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !speciality) {
      setError('Le nom et la spécialité sont obligatoires');
      return;
    }
    try {
      await api.post('/doctors', {
        name,
        speciality,
        services: selectedServices,
        phone: phone || undefined,
      });
      // On recharge la liste pour avoir les donnees "populate" (noms de specialite et services)
      fetchDoctors();
      setName('');
      setSpeciality('');
      setSelectedServices([]);
      setPhone('');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/doctors/${id}`);
      setDoctors(doctors.filter((d) => d._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la suppression');
    }
  };

  return (
    <div className="two-columns">
      <form className="card form" onSubmit={handleSubmit}>
        <h2 style={{ fontSize: 20 }}>Nouveau médecin</h2>
        <label>
          Nom
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Spécialité
          <select value={speciality} onChange={(e) => setSpeciality(e.target.value)}>
            <option value="">-- Choisir --</option>
            {specialities.map((s) => (
              <option key={s._id} value={s._id}>{s.name}</option>
            ))}
          </select>
        </label>
        <div>
          <p className="muted" style={{ margin: '0 0 8px', fontSize: 13 }}>Services</p>
          {services.map((s) => (
            <label key={s._id} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <input
                type="checkbox"
                style={{ minHeight: 'auto' }}
                checked={selectedServices.includes(s._id)}
                onChange={() => handleToggleService(s._id)}
              />
              {s.name}
            </label>
          ))}
        </div>
        <label>
          Téléphone (8 chiffres)
          <input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn btn-primary">Ajouter</button>
      </form>

      <div>
        {doctors.map((d) => (
          <div key={d._id} className="list-item">
            <div className="grow">
              <div>{d.name}</div>
              <div className="muted">
                {d.speciality ? d.speciality.name : ''} · {d.services.map((s) => s.name).join(', ')}
              </div>
            </div>
            <button className="btn btn-small btn-danger" onClick={() => handleDelete(d._id)}>Supprimer</button>
          </div>
        ))}
      </div>
    </div>
  );
}
