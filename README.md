# Workforce AI

This repository contains a full-stack job platform built with:

- Backend: FastAPI, MongoDB, Motor, Uvicorn
- Frontend: React, Vite, Tailwind CSS
- AI support via Google Gemini API

## Project Structure

- `backend/` - FastAPI server and API routes
- `frontend/` - React application powered by Vite
- `.venv/` - Python virtual environment (ignored by Git)

## Setup

### Backend

1. Activate the Python virtual environment:
   ```powershell
   .\.venv\Scripts\Activate.ps1
   ```
2. Install dependencies:
   ```powershell
   pip install -r backend/requirements.txt
   ```
3. Start the backend server:
   ```powershell
   cd backend
   python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

### Frontend

1. Install dependencies:
   ```powershell
   cd frontend
   npm install
   ```
2. Start the frontend dev server:
   ```powershell
   npm run dev -- --host 0.0.0.0
   ```

## Notes

- Backend default API endpoint: `http://localhost:8000`
- Frontend default URL: `http://localhost:5173`
- The backend reads `MONGODB_URL` and `DATABASE_NAME` from environment variables, falling back to `mongodb://localhost:27017` and `workforce_db`.
- For AI features, set `GEMINI_API_KEY` in your environment.

## Recommended Git Ignore

The repository ignores:

- Python caches and virtual environments
- Node modules and build artifacts
- environment files and secrets
- editor metadata
