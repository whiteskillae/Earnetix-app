# Authentication & OTP System

## 1. Registration & OTP Flow
1. User submits `name`, `email`, `password` to `POST /api/auth/register` (`authLimiter`, `validate(registerSchema)`).
2. `authController.register` checks for existing email, hashes password with `bcryptjs`, generates a 6-digit OTP via `crypto.randomInt(100000, 999999)` (`otpService.js`, 10-minute expiry), and stores the pending registration in `NodeCache` (`pending_reg:<email>`, 15m TTL).
3. `emailQueue.enqueue(email, otp)` queues an `EmailJob` in MongoDB, processed every 5s via Brevo (primary) or Nodemailer SMTP (fallback).
4. User submits `email` and `otp` to `POST /api/auth/verify-otp`.
5. On match, `User` is created in MongoDB with `isVerified: true`, and `accessToken` (15m) + `refreshToken` (7d, stored in `User.refreshToken` and HTTP-only cookie) are returned.

## 2. Login, Refresh & Logout
- **Login (`POST /api/auth/login`)**: Validates credentials against `passwordHash`, tracks failed attempts in `cacheService` (`login_attempts:<ip>:<email>`, 15 attempts/min -> 30m block), logs to `LoginLog`, and returns `accessToken` + `refreshToken` cookie.
- **Google OAuth (`POST /api/auth/google`)**: Verifies Google ID token (with userinfo fallback) via `authService.verifyGoogleToken`.
- **Token Refresh (`POST /api/auth/refresh`)**: Reads `refreshToken` from cookie/body, verifies via `tokenService.verifyRefreshToken`, and issues a new `accessToken`.
- **Logout (`POST /api/auth/logout`)**: Clears `User.refreshToken` and the `refreshToken` cookie.

## 3. Password Recovery
1. `POST /api/auth/forgot-password`: Checks DB-backed `checkOtpRateLimit(user)` (30s cooldown, 20/day), generates OTP, and queues email.
2. `POST /api/auth/verify-forgot-password-otp`: Verifies OTP and issues a short-lived `resetToken`.
3. `POST /api/auth/reset-password`: Verifies `resetToken`, hashes new password, and clears `refreshToken` to invalidate existing sessions.

## 4. Security Notes
- Never log raw OTPs, passwords, or JWT secrets.
- `auth.js` middleware checks `User.isBlocked` and `User.blockedUntil` on every authenticated request.
