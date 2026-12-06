# CyberShield — Cyber Security Incident Management

A frontend-only case management interface for a college DBMS project. The app uses static records transcribed from the supplied MySQL script. It does not connect to a database or use a backend or API. Form changes are held in React state for the current browser session.

## Technologies

- React 18 and Vite
- JavaScript, HTML5 and CSS3
- Lucide React icons
- Recharts visualizations

## Features

- Dashboard totals and charts calculated from the sample records
- 11 navigable database modules with search, sortable columns and filters
- Incident case files showing the related client, device, assigned analyst, findings, response actions and audit history
- Local incident status updates and add forms for incidents and clients
- Responsive investigation themed layout

## Project structure

```text
public/                 (available for static assets)
src/
  components/           Shared sidebar and data table
  data/mockData.js      SQL-derived static sample records
  App.jsx               Navigation, dashboard, modules and dialogs
  main.jsx              React entry point
  styles.css            Responsive application styles
index.html
package.json
README.md
```

## Run locally

Install a current Node.js LTS release, then from the project directory run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production bundle, run `npm run build`; `npm run preview` serves that bundle locally.

## Data notes

The supplied script contains 11 tables and the sample records are kept in `src/data/mockData.js`. The audit log inserts omit timestamp values and rely on the SQL `CURRENT_TIMESTAMP` default, so the mock data labels those values as database defaults instead of inventing times. Newly added records and status changes are temporary React state and reset on reload. This project does not implement MySQL connectivity, authentication, APIs, or server-side behavior.
