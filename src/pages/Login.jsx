import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api.js';
import { loginSuccess } from '../redux/authSlice.js';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError('Email et mot de passe obligatoires');
      return;
    }

    try {
      const res = await api.post('/users/login', { email, password });
      // L'API renvoie { _id, name, email, role, token } : on separe le user et le token
      const { token, ...user } = res.data;
      dispatch(loginSuccess({ token, user }));
      navigate(user.role === 'admin' ? '/admin' : '/rendez-vous');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur de connexion');
    }
  };

  return (
    <div className="card" style={{ maxWidth: 420, margin: '0 auto', padding: 44 }}>
      <div className="page-title" style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: 28 }}>Connexion</h1>
        <p className="muted" style={{ margin: 0 }}>Accédez à votre espace patient</p>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Mot de passe
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn btn-primary">Se connecter</button>
        <p className="muted" style={{ textAlign: 'center', margin: 0 }}>
          Pas encore de compte ? <Link to="/register">Créer un compte</Link>
        </p>
      </form>
    </div>
  );
}
