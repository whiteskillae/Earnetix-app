# Bug Register

| ID | Severity | Area | Description & Root Cause | Status |
| :--- | :--- | :--- | :--- | :--- |
| **BUG-001** | High | Backend (`src/server.js`) | `seedAdmin()` was gated on `cluster.isMaster \|\| cluster.isPrimary` inside `startWorker()`, which only runs in worker processes, so initial admin seeding never executed. | **Fixed** (moved to master process) |
| **BUG-002** | High | Frontend (`src/App.jsx` vs `BottomNav.jsx`) | `/admin` redirected to `/dashboard` without preserving `?tab=...`, breaking mobile `BottomNav` admin tab navigation. | **Fixed** (`AdminRedirect` preserves `search`) |
| **BUG-003** | Medium | Frontend (`src/pages/CheckoutPage.jsx`) | `variantId` and `billing` (`yearly`/`monthly`) were ignored in the checkout URL and billing label. | **Fixed** |
| **BUG-004** | Medium | Frontend (`src/pages/AdminPage.jsx`) | `handleReject` and `handleBulkApproveSubmissions` returned early without resetting `actionLoading` to `false`. | **Fixed** |
| **BUG-005** | Medium | Backend (`src/routes/authRoutes.js`) | `POST /api/auth/resend-otp` lacked `validate(...)` middleware, risking a 500 error if `email` was missing. | **Fixed** (added `validate(forgotPasswordSchema)`) |
| **BUG-006** | Low | Frontend (`src/App.jsx`) | `<Suspense fallback={null}>` caused a blank screen flash while lazy-loaded pages fetched. | **Fixed** (replaced with `<Loader fullScreen />`) |
| **BUG-007** | Medium | Frontend (`WithdrawalPage.jsx` vs `pricing.js`) | `WithdrawalPage` uses `MIN_POINTS = 3000` ($30) while `WITHDRAWAL_RULES.minimumWithdrawal` is `$50`. | **Open** (requires product decision on $30 vs $50) |
| **BUG-008** | Low | Frontend (`src/pages/AdminPage.jsx`) | `onCreateTask` / `onEditTask` omit `taskType` and `attachments` when resetting `taskForm`. | **Open** |
