import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice.js';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Classe "active" sur le lien de la page courante
  const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo">
          <span className="logo-mark">
            {/* Petite croix medicale dessinee en SVG */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 4v16M4 12h16" />
            </svg>
          </span>
          Clinique Médicale
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end className={linkClass}>Accueil</NavLink>
          <NavLink to="/medecins" className={linkClass}>Médecins</NavLink>

          {/* Affichage conditionnel : liens differents si connecte ou non */}
          {user ? (
            <>
              <NavLink to="/rendez-vous" className={linkClass}>Mes rendez-vous</NavLink>
              <NavLink to="/profil" className={linkClass}>Mon profil</NavLink>
              {user.role === 'admin' && (
                <NavLink to="/admin" className={linkClass}>Administration</NavLink>
              )}
              <span className="muted">{user.name}</span>
              <button className="btn btn-small" onClick={handleLogout}>Déconnexion</button>
            </>
          ) : (
            <>
              <NavLink to="/register" className={linkClass}>Inscription</NavLink>
              <Link to="/login" className="btn btn-small">Connexion</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
