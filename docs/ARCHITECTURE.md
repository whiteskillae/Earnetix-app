# Application Architecture

## 1. High-Level System Architecture

```mermaid
flowchart LR
    User["User Browser (React + Vite)"] -->|"HTTPS /api/*"| Express["Express API (Clustered Node.js)"]
    Express -->|"Mongoose ODM"| MongoDB[("MongoDB Atlas")]
    Express -->|"In-Memory"| Cache["NodeCache (5m TTL)"]
    Express -->|"Media Uploads"| Cloudinary["Cloudinary Storage"]
    Express -->|"EmailQueue (Brevo / SMTP)"| Email["Email Delivery"]
    LemonSqueezy["Lemon Squeezy"] -->|"HMAC-SHA256 Webhook"| Express
```

## 2. Client-Side Architecture (`frontend/src/`)
1. **Entry (`main.jsx` -> `App.jsx`)**: Wraps the app in `ErrorBoundary`, `AuthProvider`, `BrowserRouter`, and `Toaster`.
2. **Routing (`App.jsx`)**:
   - All 20 pages are code-split via `React.lazy()`.
   - `GuestRoute` redirects authenticated non-blocked users to `/dashboard`.
   - `ProtectedRoute` enforces authentication, block status, active membership (`/pricing`), and onboarding/KYC completion (`/onboarding`).
3. **API Layer (`services/api.js` & `hooks/useApi.js`)**:
   - `api.js` attaches `Authorization: Bearer <accessToken>`, strips leading slashes on relative URLs, debounces 429/5xx error toasts, and queues concurrent 401 requests while refreshing tokens via `POST auth/refresh`.
   - `useApi.js` wraps `api` calls with `loading` state and normalized error toast handling.

## 3. Server-Side Architecture (`backend/src/`)
1. **Clustered Startup (`server.js`)**:
   - Master process runs `cleanupService` intervals (orphaned temp files every 30m, expired temp blocks every 15m) and forks worker processes (`WEB_CONCURRENCY || 1`).
   - Each worker connects to MongoDB (`db.js`), initializes `emailQueue` (5s polling loop), and starts Express (`app.js`).
2. **Middleware Pipeline (`app.js`)**:
   - `trust proxy` & HTTPS redirect (production)
   - `helmet` security headers
   - `cors` (whitelist + credentials)
   - `express-mongo-sanitize`, `xss-clean`, `hpp`
   - `express.json({ limit: '10mb', verify })` (preserves `req.rawBody` for Lemon Squeezy webhook signature verification)
   - `cookieParser()`
   - `/api/health` and `/api/webhooks` (mounted before rate limiter)
   - `apiLimiter` (100 req/min) & `analyticsTracker`
   - Route handlers -> `404` handler -> `errorHandler`

## 4. Request Lifecycle
1. User triggers an action in a React page (e.g., submitting a task proof).
2. `useApi().request()` calls `api.post('submissions', formData)`.
3. `api.js` attaches the JWT `accessToken` from `localStorage`.
4. Express `app.js` runs security middleware, `apiLimiter`, and `analyticsTracker`, then routes to `submissionRoutes.js`.
5. `auth` middleware verifies the JWT and checks `User.isBlocked` / `blockedUntil` in MongoDB.
6. `uploadLimiter` and `submissionUpload` (Multer) validate file size, MIME type, and magic bytes.
7. `submissionController.submitProof` checks daily limits (`taskService`), hashes the file for duplicates, uploads to Cloudinary (`uploadService`), and creates the `Submission` document.
8. Response returns JSON to `useApi`, which updates React state or displays a toast on error.
