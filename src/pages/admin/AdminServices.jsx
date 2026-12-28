import React, { useState, useEffect } from 'react';
import api from '../../services/api.js';

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchServices() {
      try {
        const res = await api.get('/services');
        setServices(res.data);
      } catch (err) {
        setError('Impossible de charger les services');
      }
    }
    fetchServices();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || price === '') {
      setError('Le nom et le prix sont obligatoires');
      return;
    }
    try {
      const res = await api.post('/services', { name, price: Number(price) });
      setServices([...services, res.data]);
      setName('');
      setPrice('');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/services/${id}`);
      setServices(services.filter((s) => s._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la suppression');
    }
  };

  return (
    <div className="two-columns">
      <form className="card form" onSubmit={handleSubmit}>
        <h2 style={{ fontSize: 20 }}>Nouveau service</h2>
        <label>
          Nom
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Prix (DT)
          <input type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn btn-primary">Ajouter</button>
      </form>

      <div>
        {services.map((s) => (
          <div key={s._id} className="list-item">
            <div className="grow">{s.name}</div>
            <span className="muted">{s.price} DT</span>
            <button className="btn btn-small btn-danger" onClick={() => handleDelete(s._id)}>Supprimer</button>
          </div>
        ))}
      </div>
    </div>
  );
}
