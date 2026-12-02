# Security Audit

## 1. Security Controls Already in Place
- **Headers & Sanitization (`backend/src/app.js`)**: `helmet`, `express-mongo-sanitize`, `xss-clean`, `hpp`, `cookie-parser`, and production HTTPS redirect.
- **Password & Token Security**: `bcryptjs` password hashing, short-lived `accessToken` (15m), HTTP-only `refreshToken` cookie (7d), and `LoginLog` audit trail (90d TTL).
- **File Upload Security (`fileSecurityService.js`)**: Magic-byte verification, executable signature blocking (PE/ELF/Mach-O), and SHA-256 duplicate detection.
- **Field-Level Encryption (`utils/encryption.js`)**: `User.bankDetails` and `Withdrawal.bankDetails` encrypted with AES-256-GCM (`select: false`, masked in `toJSON`).
- **Webhook Verification (`webhookRoutes.js`)**: HMAC-SHA256 `X-Signature` verification for Lemon Squeezy webhooks.

## 2. Findings & Recommendations
| ID | Severity | Finding | Status / Recommendation |
| :--- | :--- | :--- | :--- |
| **SEC-001** | High | `verifyCaptcha` in `authController.js` and `executeCaptcha` in `frontend/src/utils/captcha.js` are stubbed to bypass. | **Open** — Wire `@google-cloud/recaptcha-enterprise` in `authController.js` and `VITE_RECAPTCHA_ENTERPRISE_SITE_KEY` on frontend before public launch. |
| **SEC-002** | Medium | `utils/encryption.js` derives the AES-256-GCM key from `JWT_ACCESS_SECRET`. Rotating `JWT_ACCESS_SECRET` will break decryption of stored bank details. | **Open** — Introduce a dedicated `ENCRYPTION_KEY` env var with key-rotation migration. |
| **SEC-003** | Medium | `verifyForgotPasswordOtp` signs `resetToken` with `JWT_ACCESS_SECRET` without a dedicated secret. | **Open** — Use a dedicated `JWT_RESET_SECRET` or enforce `purpose: 'password_reset'` claim. |
| **SEC-004** | Low | `POST /api/auth/resend-otp` lacked Zod schema validation. | **Fixed** — Added `validate(forgotPasswordSchema)`. |
