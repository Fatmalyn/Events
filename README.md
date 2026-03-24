# Event Manager — Monorepo Fullstack

Application complète de gestion d'événements avec API REST, interface web et application mobile.

## Structure du projet

```
/backend  — API REST (Express + Prisma + PostgreSQL)
/web      — Interface Web (Next.js + Tailwind CSS)
/mobile   — Application Mobile (React Native / Expo)
```

## Prérequis

- Node.js >= 18
- npm ou yarn
- Un compte Neon (PostgreSQL gratuit) : https://neon.tech
- Expo CLI (pour le mobile) : `npm install -g expo-cli`

## Installation et lancement

### Backend

```bash
cd backend
npm install
cp .env.example .env  # Remplir DATABASE_URL et JWT_SECRET
npx prisma migrate dev
npm run dev
# Tourne sur http://localhost:3001
```

### Web

```bash
cd web
npm install
npm run dev
# Tourne sur http://localhost:3000
```

### Mobile

```bash
cd mobile
npm install
npx expo start
# Scanner le QR code avec Expo Go
```

## API Endpoints

### Authentification
- `POST /api/auth/signup` — Inscription (name, email, password)
- `POST /api/auth/signin` — Connexion (email, password)

### Événements
- `GET /api/events` — Liste des événements
- `POST /api/events` — Créer un événement
- `DELETE /api/events/:id` — Supprimer un événement

### Inscriptions
- `POST /api/events/:id/register` — S'inscrire à un événement (JWT requis)
- `GET /api/events/:id/registrations` — Voir les inscrits d'un événement

## Fonctionnalités

- CRUD complet des événements
- Authentification JWT (signup/signin)
- Inscription aux événements
- Interface web responsive avec design moderne
- Application mobile native avec navigation

## Technologies

| Couche  | Technologies                                  |
|---------|-----------------------------------------------|
| Backend | Express, Prisma, PostgreSQL (Neon), JWT, bcrypt |
| Web     | Next.js 15, Tailwind CSS, TypeScript          |
| Mobile  | React Native, Expo, React Navigation, AsyncStorage |
