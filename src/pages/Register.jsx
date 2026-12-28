import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api.js';
import { loginSuccess } from '../redux/authSlice.js';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !password) {
      setError('Tous les champs sont obligatoires');
      return;
    }
    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    try {
      const res = await api.post('/users/register', { name, email, password });
      // Apres l'inscription, l'utilisateur est directement connecte
      const { token, ...user } = res.data;
      dispatch(loginSuccess({ token, user }));
      navigate('/profil');
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'inscription");
    }
  };

  return (
    <div className="card" style={{ maxWidth: 420, margin: '0 auto', padding: 44 }}>
      <div className="page-title" style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: 28 }}>Inscription</h1>
        <p className="muted" style={{ margin: 0 }}>Créez votre espace patient</p>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Nom complet
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Mot de passe
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn btn-primary">Créer mon compte</button>
        <p className="muted" style={{ textAlign: 'center', margin: 0 }}>
          Déjà inscrit ? <Link to="/login">Se connecter</Link>
        </p>
      </form>
    </div>
  );
}
