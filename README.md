# Job Tracker Pro

Full-stack job-application tracker with JWT auth and role-based access control (RBAC).

**Stack:** Node.js · Express REST API · JWT (HS256) · scrypt password hashing · HTML/CSS/JS frontend · Docker · Kubernetes · GitHub Actions CI/CD

## Features
- Login with roles: `ADMIN` (full + delete), `USER` (create/update own jobs), `VIEWER` (read-only)
- CRUD job applications: SAVED → APPLIED → INTERVIEW → OFFER / REJECTED, with stats endpoint
- Protected routes return 401 without token, 403 for insufficient role
- Integration tests (health, auth, RBAC, CRUD) with Node's built-in test runner

Demo accounts (password `password123`): `admin@demo.ie`, `user@demo.ie`, `viewer@demo.ie`

## API
| Method | Route | Role |
|---|---|---|
| GET | /api/health | public |
| POST | /api/auth/login | public |
| GET | /api/jobs, /api/jobs/stats | any logged-in |
| POST/PATCH | /api/jobs, /api/jobs/:id | ADMIN, USER |
| DELETE | /api/jobs/:id | ADMIN |

## Run locally
```bash
npm install && npm test && npm start   # http://localhost:4000
```

## Docker / Kubernetes / CI-CD
```bash
docker compose up --build
kubectl apply -f k8s/   # edit secret.example.yaml first
```
GitHub Actions runs tests on every push/PR and pushes a Docker image to GHCR from `main`.

Built by Ganesh Babu Devalla — https://devallaganeshbabu.github.io/
