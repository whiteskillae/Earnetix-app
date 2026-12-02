# Maintenance & Troubleshooting Guide

## 1. Local Setup From Scratch
1. **Clone & Install**:
   ```powershell
   cd d:\company\Earnetix-app
   cd backend; npm install
   cd ..\frontend; npm install
   ```
2. **Configure Environment**:
   - Copy `backend/.env.example` to `backend/.env` and fill in `MONGO_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `CLOUDINARY_*`, and `SMTP_USER`.
3. **Run Development Servers**:
   - Backend: `cd backend; npm run dev` (starts on port `5000`)
   - Frontend: `cd frontend; npm run dev` (starts on port `5173`, proxies `/api` to `:5000`)
4. **Run Tests & Production Build**:
   - Backend tests: `cd backend; npm test`
   - Frontend tests: `cd frontend; npm test`
   - Frontend build: `cd frontend; npm run build`

## 2. How to Add Features Safely
- **New API Endpoint**: Add Zod schema in `backend/src/validators/`, handler in `backend/src/controllers/`, route in `backend/src/routes/`, and mount in `backend/src/app.js`.
- **New Frontend Page**: Create component in `frontend/src/pages/`, lazy-import in `frontend/src/App.jsx`, and wrap in `ProtectedRoute` or `GuestRoute`.
- **Database Model Changes**: Add new fields with defaults or `required: false` to avoid breaking existing documents; never drop collections in production.

## 3. Troubleshooting
- **Backend exits immediately with `Environment validation failed`**: Check `backend/.env` against `backend/src/config/env.js`.
- **401 Loops on Frontend**: Verify `CLIENT_URL` and CORS origins match, and `refreshToken` cookie is being sent (`withCredentials: true`).
- **OTP Emails Not Arriving**: Check `EmailJob` collection in MongoDB (`status: 'failed'`, `lastError`) and verify Brevo/SMTP credentials.

## 4. Maintenance Checklist
- **Daily**: Monitor `AdminLog`, failed `EmailJob` records, and server error logs.
- **Weekly**: Review pending KYC/withdrawal queues and `Report` submissions.
- **Monthly**: Run `npm audit`, rotate secrets if needed, and verify MongoDB Atlas backups.
