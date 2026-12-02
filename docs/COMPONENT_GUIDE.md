# Frontend Component Guide

## 1. Context & Hooks
- **`AuthContext.jsx`** (`frontend/src/context/AuthContext.jsx`): Manages `user`, `loading`, `fetchProfile()`, `login()`, `logout()`, `isAdmin`, `isProfileComplete`, `kycStatus`, `isKycVerified`.
- **`useAuth.js`** (`frontend/src/hooks/useAuth.js`): Consumer hook for `AuthContext`.
- **`useApi.js`** (`frontend/src/hooks/useApi.js`): Wraps `api` (`axios`), manages `loading` state, normalizes error messages, and fires `toast.error` automatically on failures.

## 2. Shared Components (`frontend/src/components/common/`)
| Component | Purpose |
| :--- | :--- |
| `Sidebar.jsx` | Desktop navigation, user points/badge summary, and 60s task/mission polling |
| `BottomNav.jsx` | Mobile bottom navigation bar (user & admin tabs) |
| `MobileHeader.jsx` | Mobile top header with menu/profile actions |
| `Modal.jsx` | Reusable accessible modal dialog |
| `ConfirmModal.jsx` | Confirmation dialog for destructive/important actions |
| `Loader.jsx` | Full-screen or inline loading spinner |
| `ErrorBoundary.jsx` | React error boundary catching render crashes |
| `KeepAlive.jsx` | Preserves component state across tab switches |

## 3. Admin Components (`frontend/src/components/admin/`)
- `AdminLayout.jsx`, `AdminDashboard.jsx`, `AnalyticsDashboard.jsx` (Recharts), `TaskManagement.jsx`, `AssignmentManagement.jsx`, `SubmissionReview.jsx`, `UserManagement.jsx`, `BlockManagement.jsx`, `KycReview.jsx`, `WithdrawalManagement.jsx`, `SkillManagement.jsx`, `GalleryManagement.jsx`, `ReportsView.jsx`, `AdminLogs.jsx`.

## 4. Pages (`frontend/src/pages/`)
- **Auth & Onboarding**: `LoginPage`, `RegisterPage`, `ForgotPasswordPage`, `ResetPasswordPage`, `OnboardingPage`, `AdminLoginPage`
- **Core User**: `DashboardPage`, `TasksPage`, `MissionsPage`, `LeaderboardPage`, `WithdrawalPage`, `ProfilePage`, `AnnouncementsPage`, `ReportPage`, `RulesPage`, `PatchNotesPage`, `MorePage`
- **Billing**: `PricingPage`, `CheckoutPage`
- **Admin**: `AdminPage` (tabbed container for all admin modules)
