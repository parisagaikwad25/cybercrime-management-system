# CyberShield Incident Management

CyberShield is a React and Vite frontend demonstration for a cybercrime reporting and case-management system. It preserves the existing MySQL-derived sample records and their 11-table model while presenting separate client and staff portal experiences.

## Portals

- **Client portal:** Home, Report Cybercrime, Track Complaint, Cyber Safety, and Contact Us. New reports accept free-entry contact details and show a simulated complaint reference. A submitted report immediately adds linked client and incident rows to the shared in-memory demo data, then appears in the staff inbox.
- **Staff portal:** Staff access opens a demo role selector for Administrator and Security Analyst / Investigator workspaces. Both workspaces share the New Complaints inbox. Staff can assign an analyst, change status, start an investigation, and add response actions; these update the corresponding in-memory assignments, investigations, incidents, response actions, and audit log records. The client tracking view reflects staff status and progress updates. Role selection is for demonstration only and does not authenticate staff.

All linked table changes and complaint tracking are temporary browser-session demonstrations, not MySQL writes, secure complaint identity verification, or cross-device synchronization. Reloading the page clears them. Staff role selection is not authentication; connect a backend with server-side role checks before using protected staff data. Do not enter real sensitive personal, financial, or evidence data.

## Stack

- React 18 and Vite 6
- JavaScript, HTML, and CSS
- Recharts and Lucide React
- npm with `package-lock.json`

## Run locally

```bash
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Run `npm run build` for the production bundle and `npm run preview` to serve it locally.

## Seed data and backend

`VITE_ENABLE_SEED_DATA=true` (the default) loads the existing sample data. Demo staff changes are temporary React state. Set `VITE_ENABLE_SEED_DATA=false` and configure `VITE_API_BASE_URL` to use the centralized API service in `src/config/` and `src/services/`.

See [deployment.md](deployment.md) for the API contract, Vercel setup, and GitHub deployment workflow. Never place private credentials in `VITE_` environment variables.
