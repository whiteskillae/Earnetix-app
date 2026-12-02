# Test Report

All tests and builds were executed after the final code edits on **2026-12-02**.

## 1. Backend Tests (`backend/`)
- **Command**: `npm test` (`cross-env NODE_ENV=test jest --detectOpenHandles --forceExit`) with required environment variables set.
- **Result**: **PASS**
  - `src/controllers/__tests__/announcementController.test.js`: 1/1 passed
  - `src/controllers/__tests__/adminController.test.js`: 1/1 passed
  - **Total**: 2/2 test suites passed, 2/2 tests passed.

## 2. Frontend Tests (`frontend/`)
- **Command**: `npm test` (`vitest run`)
- **Result**: **PASS**
  - `src/components/admin/__tests__/AnalyticsDashboard.test.jsx`: 1/1 passed
  - **Total**: 1/1 test file passed, 1/1 test passed.

## 3. Production Build (`frontend/`)
- **Command**: `npm run build` (`vite build`)
- **Result**: **PASS** (Vite production bundle built to `frontend/dist/`).

## 4. Environment Limitations
- Live MongoDB Atlas, Cloudinary, Brevo/SMTP, and Lemon Squeezy webhook end-to-end integration tests were not executed because production credentials (`.env`) are not present in this local workspace.
