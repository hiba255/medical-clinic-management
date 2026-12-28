import axios from 'axios';
import { store } from '../redux/store.js';
import { logout } from '../redux/authSlice.js';

// Instance Axios avec l'adresse de l'API (variable Vercel en ligne, localhost en local)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Intercepteur de requete : ajoute le jeton JWT a chaque appel
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token || localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercepteur de reponse : si le serveur repond 401 (jeton expire), on deconnecte
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      store.dispatch(logout());
    }
    return Promise.reject(error);
  }
);

export default api;
