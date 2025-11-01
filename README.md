# Expense Tracker (MERN) - MVP Scaffold

This repository contains a minimal MERN scaffold for an Expense Tracker MVP. It includes a simple Express backend and a Vite React frontend.

## Quick start

Requirements: Node.js (16+), npm, MongoDB (local or Atlas)

1. Backend

```powershell
cd backend
npm install
cp .env.example .env
# edit .env and set MONGO_URI and JWT_SECRET
npm run dev
```

2. Frontend

```powershell
cd frontend
npm install
npm run dev
```

The frontend expects the backend API at http://localhost:5000/api by default. You can set VITE_API_URL in the frontend environment.

This scaffold includes basic auth (JWT), expense CRUD, and a stats endpoint. It's intentionally minimal — extend it per the project prompt (validation, tests, styling, charts, deployment).
