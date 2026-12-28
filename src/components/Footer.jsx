import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} Clinique Médicale · Projet MERN
    </footer>
  );
}
