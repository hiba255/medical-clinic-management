import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center' }}>
      <h1 style={{ fontSize: 40 }}>404</h1>
      <p className="muted">Cette page n'existe pas.</p>
      <Link to="/" className="btn">Retour à l'accueil</Link>
    </div>
  );
}
