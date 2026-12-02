# API Reference

Base URL: `/api` (proxied to `http://localhost:5000/api` in Vite dev). All protected endpoints require `Authorization: Bearer <accessToken>`.

## 1. Health & Webhooks
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Server & DB health check |
| `POST` | `/api/webhooks/lemonsqueezy` | HMAC `X-Signature` | Activates `user.membership` on `subscription_created` / `subscription_updated` |

## 2. Authentication (`/api/auth`)
| Method | Endpoint | Auth / Middleware | Controller |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | `authLimiter`, `validate(registerSchema)` | `authController.register` |
| `POST` | `/api/auth/verify-otp` | `authLimiter`, `validate(verifyOtpSchema)` | `authController.verifyOtp` |
| `POST` | `/api/auth/resend-otp` | `authLimiter`, `validate` | `authController.resendOtp` |
| `POST` | `/api/auth/login` | `authLimiter`, `validate(loginSchema)` | `authController.login` |
| `POST` | `/api/auth/google` | `authLimiter`, `validate(googleAuthSchema)` | `authController.googleAuth` |
| `POST` | `/api/auth/refresh` | Cookie / Body | `authController.refresh` |
| `POST` | `/api/auth/logout` | `auth` | `authController.logout` |
| `POST` | `/api/auth/complete-profile` | `auth` | `authController.completeProfile` |
| `POST` | `/api/auth/forgot-password` | `authLimiter`, `validate(forgotPasswordSchema)` | `authController.forgotPassword` |
| `POST` | `/api/auth/verify-forgot-password-otp` | `authLimiter`, `validate(verifyForgotPasswordSchema)` | `authController.verifyForgotPasswordOtp` |
| `POST` | `/api/auth/reset-password` | `authLimiter`, `validate(resetPasswordSchema)` | `authController.resetPassword` |

## 3. Users (`/api/users`)
- `GET /api/users/profile` (`auth`) -> `userController.getProfile`
- `PUT /api/users/profile` (`auth`) -> `userController.updateProfile`
- `GET /api/users/leaderboard` (`auth`) -> `userController.getLeaderboard`

## 4. Tasks & Submissions (`/api/tasks`, `/api/submissions`, `/api/assigned-tasks`)
- **Tasks**: `GET /`, `GET /:id` (`auth`); `POST /`, `PUT /:id`, `DELETE /:id`, `POST /bulk-archive` (`auth`, `adminGuard`)
- **Submissions**: `POST /`, `GET /my`, `PUT /:id/resubmit` (`auth`, `uploadLimiter`, `submissionUpload`)
- **Assigned Tasks**: `GET /my`, `POST /:id/submit`, `PATCH /:id/status` (`auth`); `GET /`, `POST /`, `PUT /:id`, `DELETE /:id` (`auth`, `adminGuard`)

## 5. KYC, Withdrawals, Announcements, Reports, Skills
- **KYC (`/api/kyc`)**: `POST /submit`, `GET /status` (`auth`); `GET /admin/list`, `PUT /admin/:id/verify`, `PUT /admin/:id/reject`, `PUT /admin/:id/block`, `GET /admin/:id/full` (`auth`, `adminGuard`)
- **Withdrawals (`/api/withdrawals`)**: `POST /bank-details`, `POST /request`, `GET /my` (`auth`); `GET /admin/all`, `PUT /admin/:id/complete`, `PUT /admin/:id/reject`, `PUT /admin/:id/block-user`, `DELETE /admin/:id` (`auth`, `adminGuard`)
- **Announcements (`/api/announcements`)**: `GET /` (`auth`); `POST /`, `PATCH /:id/toggle`, `DELETE /:id` (`auth`, `adminGuard`)
- **Reports (`/api/reports`)**: `POST /` (`auth`); `GET /admin/all`, `PUT /admin/:id` (`auth`, `adminGuard`)
- **Skill Categories (`/api/skill-categories`)**: `GET /` (`auth`); `GET /users`, `POST /`, `PUT /:id`, `DELETE /:id` (`auth`, `adminGuard`)

## 6. Admin (`/api/admin` & `/api/admin/gallery`)
All protected by `auth`, `adminGuard`, `adminLimiter`:
- `GET /dashboard`, `GET /analytics`, `GET /users`, `GET /submissions`, `GET /tasks`, `GET /assigned-tasks/pending`, `GET /users/blocked`, `GET /logs`
- `PUT /submissions/:id/approve`, `PUT /submissions/:id/reject`, `PUT /assigned-tasks/:id/approve`, `PUT /assigned-tasks/:id/reject`
- `POST /submissions/bulk-approve`, `POST /submissions/bulk-reject`, `POST /users/bulk-block`
- `PATCH /users/:id/toggle-block`, `PATCH /users/:id/block-temporary`, `POST /users/:id/adjust-points`, `POST /users/:id/unblock`, `DELETE /users/:id`
- **Gallery**: `GET /api/admin/gallery`, `POST /api/admin/gallery/bulk-delete`, `DELETE /api/admin/gallery/:submissionId/:fileField`
