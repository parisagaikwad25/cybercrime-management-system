# CyberShield Incident Management

CyberShield is a React and Vite case management frontend for a college DBMS project. By default, it uses sample records derived from the supplied SQL script. The UI can also load records from a future backend API.

## Stack

- React 18, Vite 6, JavaScript, and CSS
- Recharts and Lucide React
- npm (`package-lock.json`)

## Run locally

```bash
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Use `npm run build` to create the production bundle and `npm run preview` to serve it locally.

## Seed data and backend

`VITE_ENABLE_SEED_DATA=true` (the default) loads local sample data. Demo changes are held in React state and reset on reload. When reporting an incident, choose **Add a new client…** to enter a customer name and contact details in the same form.

Set `VITE_ENABLE_SEED_DATA=false` and configure `VITE_API_BASE_URL` to load from a backend. API endpoint paths and the shared HTTP client are centralized in `src/config/api.js` and `src/services/`. See [deployment.md](deployment.md) for the expected API response shape, Vercel setup, and GitHub workflow.

This repository does not contain a backend, database, or login system. Do not place private credentials in `VITE_` environment variables.
