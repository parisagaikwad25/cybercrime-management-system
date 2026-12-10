# CyberShield deployment guide

## 1. Project overview

CyberShield is a React single-page application built with Vite. The public client portal offers reporting, session-only complaint lookup, safety guidance, and contact information. A submitted report creates linked client and incident rows in shared in-memory demo data; staff inbox actions add assignment, investigation, response-action, and audit records, and status changes are reflected in the client tracking view. Staff routes now require a backend-validated sign-in response to render. No demo password is embedded in the frontend. Sample records and supported demo changes are held in browser memory; reports and staff records are not persisted to a database or synchronized between devices.

Do not use the demo form for real personal, financial, or evidence data. File selection is a visual interface only. Complaint tracking searches only the reports held in the current page session and does not provide secure identity verification. Replace the placeholder contact information and connect a secured backend before using the site for real reporting. The frontend route guard is only a user-interface layer; the authentication server must enforce roles on every protected API endpoint.

## 2. Technology stack and versions

- React and React DOM 18.3.1
- Vite 6.4.6 (resolved from the lockfile; `package.json` allows compatible Vite 6 updates)
- `@vitejs/plugin-react` 4.7.0
- Recharts 2.15.4 and Lucide React 0.468.0
- JavaScript modules, HTML, and CSS
- npm with `package-lock.json` (lockfile version 3)

The project was built with Node.js 26.14.0 and npm 11.21.3. Vite 6 supports modern Node.js releases; use a currently supported Node.js LTS version for local work and deployments.

## 3. System requirements

- A supported Node.js LTS release and its bundled npm
- Git
- A GitHub account and a Vercel account for hosted deployment
- A backend API only when seed mode is disabled

## 4. Project folder structure

```text
src/
  components/       Client portal, staff sidebar, error boundary, and data table
  config/           Frontend API and seed settings
  data/             SQL-derived sample records
  services/         Shared HTTP client and record service
  App.jsx           Dashboard, navigation, forms, and case details
  main.jsx          React entry point
  styles.css        Responsive visual theme
index.html          Vite HTML entry point
vite.config.js      React plugin and build chunk configuration
vercel.json         SPA route fallback for Vercel
.env.example        Safe environment variable template
```

## 5. Installation

Open a terminal in the project directory and install the exact locked dependency versions:

```bash
npm ci
```

If `npm ci` reports a lockfile mismatch after changing dependencies, run `npm install` and commit the updated `package-lock.json`.

## 6. Local development

Copy `.env.example` to `.env.local`, then start Vite:

```bash
Copy-Item .env.example .env.local
npm run dev
```

Open the local URL printed by Vite. To stop the server, press `Ctrl+C` in that terminal.

## 7. Environment variables

| Variable | Purpose | Example |
|---|---|---|
| `VITE_ENABLE_SEED_DATA` | Uses bundled records when `true`; requests records from the API when `false` | `true` |
| `VITE_API_BASE_URL` | Backend API base URL, including any API prefix | `http://localhost:8000/api` |
| `VITE_API_LOGIN_PATH` | Staff login endpoint path | `/auth/login` |
| `VITE_API_LOGOUT_PATH` | Staff logout endpoint path | `/auth/logout` |

Vite exposes `VITE_` variables in browser code. Put only public configuration here. Never add passwords, private API keys, database credentials, or signing secrets.

Staff sign-in sends the entered email and password to the configured login endpoint over the API connection. The backend should validate the credentials, set an `HttpOnly; Secure; SameSite` session cookie, and return `{ "data": { "user": { "id": "...", "name": "...", "role": "administrator" } } }` (use `analyst` for investigator accounts). Logout is sent to the configured logout path. The API must enable credentialed CORS for the exact frontend origin and independently authorize every protected data request. Do not implement staff authorization only in browser code.

## 8. Enable or disable seed data

Set `VITE_ENABLE_SEED_DATA=true` in `.env.local` for the bundled sample records. This is the default when the variable is absent. Supported create and update interactions are local demo changes and reset when the page reloads.

Set `VITE_ENABLE_SEED_DATA=false` to use backend responses. No sample records are loaded in that mode. Set `VITE_API_BASE_URL` to a reachable backend first. Restart Vite after editing environment files because Vite reads them when it starts.

## 9. Configure a future backend

The shared request code is in `src/services/apiClient.js`; endpoint paths are in `src/config/api.js`; generic record operations are in `src/services/recordService.js`. The backend must allow the Vercel site origin through CORS and implement the configured JSON endpoints:

```text
/incidents             /clients
/analysts              /departments
/devices               /incident-types
/severity-levels       /assignments
/investigations        /response-actions
/audit-logs
```

List endpoints should return either a JSON array or `{ "data": [] }`. Create/update requests should return the saved record (or `{ "data": record }`). The frontend sends bearer tokens from session storage if the application sets an `access_token`; do not store long-lived secrets in frontend code. Use a backend-managed secure session for production authentication.

Before switching seed mode off, agree with the backend developer on field names and verify every endpoint, CORS origin, authentication flow, and error response. This frontend does not provide a backend, database, user login, or server-side authorization.

## 10. Production build

Create the production bundle and optionally serve it locally:

```bash
npm run build
npm run preview
```

Vite writes the static site to `dist/`. The build currently completes; Vite may emit a chunk-size warning for the chart dependency. `npm run preview` is a local smoke check and does not replace testing the deployed site.

## 11. Create a Vercel account

Go to [vercel.com](https://vercel.com), create an account, and sign in. You can use your GitHub account to simplify repository access.

## 12. Create a GitHub repository

On GitHub, choose **New repository**, enter a repository name such as `cybershield-frontend`, and create it. If this local project already has commits, create the GitHub repository without initializing it with a README or license.

## 13. Initialize Git and check ignored files

This workspace already has a Git repository. Check its current branch and ignored files before committing:

```bash
git status
git branch --show-current
git check-ignore .env.local
```

`.gitignore` excludes `.env`, `.env.local`, `node_modules`, build output, and log files. Do not force-add environment files.

## 14. Create an initial commit

Review the changed files, then stage and commit them:

```bash
git add .
git status
git commit -m "Prepare CyberShield frontend for deployment"
```

If Git reports there is nothing to commit, the current branch already has no uncommitted changes.

## 15. Add GitHub as a remote and push

Use the repository URL shown by GitHub:

```bash
git remote add origin https://github.com/YOUR-USERNAME/cybershield-frontend.git
git push -u origin main
```

If `origin` already exists, inspect it with `git remote -v` and update it with `git remote set-url origin YOUR-REPOSITORY-URL` only if it points to the wrong repository. If your branch is not named `main`, push the branch name shown by `git branch --show-current`.

## 16. Connect GitHub to Vercel

In Vercel, choose **Add New → Project**, authorize GitHub access, select the repository, and import it. Grant access only to the repository you intend to deploy when possible.

## 17. Vercel project settings

Vercel should detect Vite. Confirm these settings during import:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install` (Vercel may use its detected npm install command)
- Root directory: the repository root containing `package.json`

`vercel.json` provides the SPA rewrite so browser routes resolve to `index.html` on direct visits and refreshes.

## 18. Production environment variables

In the Vercel project, open **Settings → Environment Variables**. Add `VITE_ENABLE_SEED_DATA` and set it to `true` to deploy the demo with sample content. If using a backend, set it to `false` and add `VITE_API_BASE_URL` with the public HTTPS API URL. Apply values to the intended Production, Preview, and Development environments. Redeploy after changing environment variables.

Do not add secrets to `VITE_` variables. Any value with that prefix is included in the client bundle.

## 19. Deploy and verify

Choose **Deploy** in Vercel. After the build completes, open the deployment URL and check the dashboard, incidents, clients, search/filter controls, forms, and a nested route after refresh. In seed mode, confirm sample records appear. In backend mode, confirm the API returns real records and that unavailable endpoints show an error rather than sample data.

## 20. Custom domain

In the Vercel project, open **Settings → Domains**, enter the domain you own, then follow Vercel's displayed DNS instructions at your registrar. Wait for DNS and TLS configuration to complete and verify both the root domain and any `www` domain you configure.

## 21. Troubleshooting

- **Build fails:** Check the Vercel build log, confirm `npm ci` and `npm run build` work locally, and commit `package-lock.json` with dependency changes.
- **Vercel shows 404 on a nested page:** Confirm the project root contains `vercel.json` and the SPA rewrite is present.
- **Blank page:** Inspect browser developer tools for a runtime error and confirm Vercel serves the `dist` output.
- **Backend unavailable:** Check the public API URL, HTTPS certificate, CORS allowlist, API routes, and Vercel environment scope.
- **Environment change has no effect:** Restart local Vite or create a new Vercel deployment after changing variables.
- **Sample data appears unexpectedly:** Set `VITE_ENABLE_SEED_DATA=false` in the correct environment and redeploy.

## 22. Update and redeploy

Make changes locally, run the production build, then commit and push:

```bash
npm run build
git add .
git commit -m "Update frontend functionality"
git push origin main
```

Vercel automatically builds and deploys commits pushed to the configured production branch. Pushes to other branches create preview deployments when Git integration is enabled.

## 23. Preview deployments

Create a development branch, push it to GitHub, and open the preview URL reported by Vercel. Test changes there before merging to the production branch. Configure Preview environment variables separately if previews use a staging backend.

## 24. Roll back a deployment

In Vercel, open **Deployments**, select the last known-good production deployment, and choose **Promote to Production** or the rollback action shown for that deployment. Also revert or fix the source commit in GitHub so the repository matches the restored version.

## 25. Production maintenance checklist

- Keep Node.js and npm on supported releases and review dependency updates.
- Run `npm ci` and `npm run build` before merging changes.
- Keep `.env` files and credentials out of Git history.
- Check Vercel build logs and preview deployments.
- Monitor backend availability, CORS configuration, and authentication behavior.
- Test direct route visits, refresh, mobile layout, and forms after significant changes.
- Keep a known-good deployment available for rollback.

## Current verification notes

The production Vite build completed successfully during the project audit. The app uses browser history paths with a Vercel SPA rewrite and a client-side 404 screen. No automated test or lint scripts are currently configured, and a live backend, browser automation, and Vercel account were not available for end-to-end verification.
