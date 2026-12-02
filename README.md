# Earnetix (Anytex)

Task-based earning and micro-work platform built with **React + Vite** (frontend) and **Node.js + Express + MongoDB** (backend).

## Documentation
- **[Project Documentation](docs/PROJECT_DOCUMENTATION.md)** — Complete system overview & guide
- **[Architecture](docs/ARCHITECTURE.md)** — System & request lifecycle diagrams
- **[API Reference](docs/API_REFERENCE.md)** — All REST endpoints
- **[Database Schema](docs/DATABASE_SCHEMA.md)** — 13 Mongoose models & indexes
- **[Authentication & OTP](docs/AUTHENTICATION_AND_OTP.md)** — Auth, JWT, Google OAuth & OTP
- **[Component Guide](docs/COMPONENT_GUIDE.md)** — Frontend pages, components & hooks
- **[Maintenance Guide](docs/MAINTENANCE_GUIDE.md)** — Setup, troubleshooting & checklists
- **[Bug Register](docs/BUG_REGISTER.md)** | **[Security Audit](docs/SECURITY_AUDIT.md)** | **[Test Report](docs/TEST_REPORT.md)** | **[Final Engineering Report](docs/FINAL_ENGINEERING_REPORT.md)**

## Quick Start

### 1. Backend
```powershell
cd backend
npm install
cp .env.example .env   # Fill in MONGO_URI, JWT secrets, Cloudinary, and SMTP_USER
npm run dev            # Runs on http://localhost:5000
```

### 2. Frontend
```powershell
cd frontend
npm install
npm run dev            # Runs on http://localhost:5173 (proxies /api to :5000)
```

### 3. Tests & Production Build
```powershell
cd backend; npm test
cd ..\frontend; npm test; npm run build
```
