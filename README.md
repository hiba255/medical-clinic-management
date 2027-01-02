# Clinique Médicale — Projet MERN

Application de gestion d'une clinique médicale : les patients consultent les médecins et prennent rendez-vous, l'administrateur gère les spécialités, les services, les médecins et confirme les rendez-vous.

## Liens en ligne
- Front-end (Vercel) : https://medical-clinic-management-two.vercel.app
- API (Render) : https://medical-clinic-management-98hk.onrender.com/api/health

## Technologies
- **Back-end** : Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs
- **Front-end** : React (Vite), React Router, Redux Toolkit, Axios

## Les 6 modèles
| Modèle | Relation |
|---|---|
| User (patient / admin) | |
| Profile | 1:1 avec User |
| Speciality | 1:N avec Doctor |
| Doctor | N:N avec Service (tableau d'ObjectId + populate) |
| Service | N:N avec Doctor |
| Appointment | 1:N : un patient a plusieurs rendez-vous |

## Lancer le projet en local
```
npm install
cp .env.example .env      # puis remplir MONGO_URI et JWT_SECRET
npm run server            # API sur http://localhost:5000
npm run dev               # React sur http://localhost:5173
```

Pour créer un administrateur : s'inscrire normalement, puis changer `role` en `admin` dans MongoDB Atlas.

## Routes de l'API
| Méthode | URL | Accès |
|---|---|---|
| POST | /api/users/register, /api/users/login | public |
| GET | /api/users/me | connecté |
| GET | /api/specialities, /api/services, /api/doctors (+ /:id) | public |
| POST, PUT, DELETE | /api/specialities, /api/services, /api/doctors | admin |
| GET, POST, PUT, DELETE | /api/profiles/me | connecté |
| GET | /api/appointments/my-appointments | connecté |
| POST | /api/appointments | connecté |
| GET, PUT, DELETE | /api/appointments/:id | propriétaire ou admin |
| GET | /api/appointments, /api/profiles, /api/users | admin |