# Changelog

## [1.0.0-maintenance] - 2026-12-02
### Added
- Created complete engineering documentation suite under `docs/`.
- Added Zod validation on `POST /api/auth/resend-otp` (`resendOtpSchema`).

### Fixed
- **Backend (`src/server.js`)**: Moved `seedAdmin()` call to the cluster master process so initial admin seeding actually executes.
- **Backend (`src/app.js`)**: Removed redundant manual CORS header block and hardcoded fallback origin; consolidated onto `cors()` middleware.
- **Backend (`src/routes/submissionRoutes.js`)**: Reused shared `uploadLimiter` from `middleware/rateLimiter.js` instead of duplicating rate limiter configuration.
- **Frontend (`src/App.jsx`)**: Updated `/admin` route to preserve query parameters (`?tab=...`) when redirecting to `/dashboard` so mobile `BottomNav` admin tabs work; replaced `<Suspense fallback={null}>` with `<Loader fullScreen />`.
- **Frontend (`src/pages/AdminPage.jsx`)**: Fixed stuck `actionLoading` state on early returns in `handleReject` and `handleBulkApproveSubmissions`; fixed `taskForm` reset/edit to include `taskType` and `attachments`; removed duplicate `toast.error` calls already handled by `useApi`; removed unused imports and no-op statement.
- **Frontend (`src/pages/CheckoutPage.jsx`)**: Wired `variantId` and `billing` cycle (`monthly`/`yearly`) dynamically instead of hardcoding monthly text and checkout URL.
- **Frontend (`src/pages/WithdrawalPage.jsx`)**: Aligned `MIN_POINTS` with `WITHDRAWAL_RULES.minimumWithdrawal` (`$50` = `5000` points) from `src/config/pricing.js` and removed duplicate `toast.error` calls.
- **Frontend (`src/components/common/ErrorBoundary.jsx`, `ConfirmModal.jsx`)**: Removed unused imports (`useNavigate`, `X`).
