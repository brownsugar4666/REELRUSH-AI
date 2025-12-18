# 🚀 REELRUSH AI - Deployment Guide & Production Checklist

## 📦 Deployment Architecture
The system is containerized and ready for any cloud provider supporting Docker (AWS ECS, Google Cloud Run, Railway, Render).

### Services
1.  **frontend**: Next.js (Node 20 Alpine) - Standalone build.
2.  **backend**: FastAPI (Python 3.11 Slim) - Async workers, `ffmpeg` installed.
3.  **db**: PostgreSQL 15 - Primary data store.

### Key Commands

**1. Build & Run (Production Simulation)**
```bash
docker-compose up --build
```
*Access Frontend at `http://localhost:3000`*

**2. Setup Environment**
```bash
cp .env.example .env
# Edit .env with your real secrets
```

---

## ☁️ Cloud Deployment Instructions

### Option A: Railway / Render / Fly.io (Simplest)
1.  Connect your GitHub repository.
2.  These platforms will auto-detect `Dockerfile` in `backend/` and `frontend/`.
3.  **Backend Config**:
    - Set Root Directory: `backend`
    - Add Env Var: `DATABASE_URL` (Provision a Postgres DB).
    - Add Env Var: `OPENAI_API_KEY`.
4.  **Frontend Config**:
    - Set Root Directory: `frontend`
    - Add Env Var: `NEXT_PUBLIC_API_URL` -> Point to your deployed Backend URL.

### Option B: AWS / GCP (Enterprise)
1.  Push images to ECR / GCR.
2.  Deploy `backend` to ECS Fargate / Cloud Run.
3.  Deploy `frontend` to Vercel or Cloud Run.
4.  Use RDS / Cloud SQL for the database.

---

## ✅ Production Checklist
**Launch Readiness**

- [ ] **Security**: `SECRET_KEY` in `.env` is a long random string.
- [ ] **Security**: `BACKEND_CORS_ORIGINS` includes your production domain.
- [ ] **Database**: Migrations run on startup (Auto-handled by `main.py` for MVP, recommend `alembic upgrade head` for scale).
- [ ] **AI Agents**: `OPENAI_API_KEY` is valid.
- [ ] **Performance**: Backend running with `--workers 4` (default in Dockerfile is 1, update CMD in Dockerfile for high load).
- [ ] **HTTPS**: Valid SSL certificate (handled by Cloud Provider/Load Balancer).

## 🧪 Demo Mode
To ensure a **failsafe demo**:
1.  Set `DEMO_MODE=True` in `.env`.
2.  The system will use optimized paths and reduced latencies.
3.  Errors will gracefully fallback to pre-generated templates.
