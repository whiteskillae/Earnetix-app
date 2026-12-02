# Earnetix (Anytex) — Project Documentation

> **Primary Technical Guide** | Version 1.0.0 | Last Updated: 2026-12-02

Welcome to the **Earnetix (Anytex)** engineering documentation. This guide explains the complete architecture, features, workflows, and maintenance procedures of the application for developers joining the team.

---

## Documentation Index

| Document | Description |
| :--- | :--- |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Client-side, server-side, database, and request lifecycle architecture with diagrams |
| [API_REFERENCE.md](./API_REFERENCE.md) | Complete REST API endpoint reference, auth requirements, and payloads |
| [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) | All 13 Mongoose models, fields, indexes, encryption, and relationships |
| [AUTHENTICATION_AND_OTP.md](./AUTHENTICATION_AND_OTP.md) | Registration, login, Google OAuth, JWT refresh, OTP, and password recovery |
| [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) | Frontend pages, shared components, admin components, hooks, and context |
| [MAINTENANCE_GUIDE.md](./MAINTENANCE_GUIDE.md) | Setup, adding features, troubleshooting, backups, and maintenance checklists |
| [BUG_REGISTER.md](./BUG_REGISTER.md) | Tracked bugs, severity, root causes, and resolution status |
| [SECURITY_AUDIT.md](./SECURITY_AUDIT.md) | Security posture, findings, and implemented remediations |
| [TEST_REPORT.md](./TEST_REPORT.md) | Backend (Jest) and Frontend (Vitest) test & build verification |
| [CHANGELOG.md](./CHANGELOG.md) | Summary of engineering changes and maintenance updates |
| [FINAL_ENGINEERING_REPORT.md](./FINAL_ENGINEERING_REPORT.md) | Final audit summary, metrics, and recommendations |

---

## Chapter 1: Project Introduction

### What is Earnetix (Anytex)?
**Earnetix** is a full-stack, task-based earning and micro-work platform. Users register, subscribe to a membership plan, complete onboarding and KYC verification, and earn points by completing public tasks or admin-assigned tasks. Earned points can be redeemed for USD withdrawals.

### Intended Users
1. **Workers / Members (`role: 'user'`)**: Browse tasks, accept assigned tasks, submit proof (text, links, files), track points/missions/leaderboard, complete KYC, and request withdrawals.
2. **Administrators (`role: 'admin'`)**: Manage tasks, assign tasks by skill/country, review submissions, verify KYC, process withdrawals, manage announcements, review user reports, view analytics, and audit admin logs.

### Major Implemented Features
- **Authentication & Onboarding**: Email/password registration with 6-digit OTP verification, Google OAuth, JWT access/refresh tokens, forgot/reset password flow, and multi-step onboarding (profile, skills, qualifications, KYC).
- **Membership & Billing**: Subscription plans (`pricing.js`) integrated with Lemon Squeezy checkout and HMAC-SHA256 webhook verification (`/api/webhooks/lemonsqueezy`).
- **Task & Assignment System**: Public tasks (`/api/tasks`) and skill-targeted assigned tasks (`/api/assigned-tasks`) with daily submission limits (8/day), file uploads to Cloudinary, and SHA-256 duplicate file detection.
- **Points & Withdrawals**: Atomic point awards/deductions (`pointService.js`), point history ledger, encrypted bank/UPI details (`AES-256-GCM`), and admin-reviewed withdrawal requests.
- **Admin Dashboard & Analytics**: Real-time metrics, Recharts visualizations, user management (temporary/permanent blocks), bulk approvals/rejections, gallery management, and immutable `AdminLog` auditing.

---

## Chapter 2: Technology Stack

### Frontend (`frontend/package.json`)
| Technology | Version | Responsibility |
| :--- | :--- | :--- |
| **React** | `^18.3.1` | Component-based UI rendering |
| **Vite** | `^5.4.10` | Dev server (`/api` proxy to `:5000`) and production bundler |
| **React Router DOM** | `^6.27.0` | Client-side routing, `ProtectedRoute`, `GuestRoute` |
| **Axios** | `^1.7.7` | HTTP client with JWT attach, 401 refresh queue, and error toast debounce |
| **Lucide React** | `^0.453.0` | UI icon library |
| **Recharts** | `^3.8.1` | Admin analytics charts |
| **React Hot Toast** | `^2.4.1` | Toast notifications |
| **@react-oauth/google** | `^0.13.5` | Google Sign-In integration |
| **Vitest & Testing Library** | `^4.1.7` | Unit/component testing (`jsdom`) |

### Backend (`backend/package.json`)
| Technology | Version | Responsibility |
| :--- | :--- | :--- |
| **Node.js & Express** | `^4.21.0` | Clustered HTTP server and REST API framework |
| **MongoDB & Mongoose** | `^8.7.0` | Primary NoSQL database and ODM schemas |
| **Zod** | `^3.23.8` | Environment (`env.js`) and request payload validation |
| **JSON Web Token** | `^9.0.2` | Access (15m) and Refresh (7d) token signing/verification |
| **bcryptjs** | `^2.4.3` | Password hashing |
| **Cloudinary & Multer** | `^1.41.3` / `1.4.5-lts.1` | File upload handling and cloud media storage |
| **Brevo & Nodemailer** | `^5.0.4` / `^6.9.15` | Transactional OTP and notification emails (queue-backed) |
| **Helmet, HPP, XSS-Clean, Mongo-Sanitize** | Various | Security headers, parameter pollution, XSS, and NoSQL injection protection |
| **Node-Cache** | `^5.1.2` | In-memory caching for tasks, announcements, dashboard, and rate/OTP state |
| **Winston** | `^3.14.2` | Structured application logging |
| **Jest & Supertest** | `^30.4.2` | Backend unit/integration testing |

---

## Chapter 3: Project Folder Structure

```text
Earnetix-app/
├── package.json                 # Monorepo root build script
├── vercel.json                  # Vercel deployment configuration
├── docs/                        # Complete engineering & maintenance documentation
├── backend/
│   ├── .env.example             # Environment variable template
│   ├── jest.config.js           # Jest test configuration
│   ├── package.json             # Backend dependencies & scripts
│   └── src/
│       ├── server.js            # Cluster master/worker entry point
│       ├── app.js               # Express app, security middleware, route mounting
│       ├── config/              # env.js (Zod), db.js (Mongo), cloudinary.js
│       ├── controllers/         # Request handlers (auth, admin, task, submission, etc.)
│       ├── middleware/          # auth, adminGuard, rateLimiter, validate, errorHandler, upload
│       ├── models/              # 13 Mongoose schemas
│       ├── routes/              # 13 Express routers
│       ├── services/            # Business logic (auth, otp, token, point, task, emailQueue, etc.)
│       ├── utils/               # encryption, logger, magicBytes, hashFile, seedAdmin
│       ├── validators/          # Zod schemas (authSchema, taskSchema, submissionSchema)
│       └── scripts/             # seedAdmin.js CLI script
└── frontend/
    ├── index.html               # HTML entry point
    ├── vite.config.js           # Vite + Vitest configuration
    ├── package.json             # Frontend dependencies & scripts
    └── src/
        ├── main.jsx             # ReactDOM root
        ├── App.jsx              # Router, lazy pages, ProtectedRoute, GuestRoute
        ├── config/pricing.js    # Subscription plans & withdrawal rules
        ├── context/AuthContext.jsx # Global auth & profile state
        ├── hooks/               # useAuth.js, useApi.js
        ├── services/api.js      # Axios instance + interceptors
        ├── utils/               # captcha.js, cloudinaryHelper.js, countries.js, fingerprint.js
        ├── components/
        │   ├── common/          # Sidebar, BottomNav, MobileHeader, Modal, ConfirmModal, Loader, ErrorBoundary
        │   └── admin/           # 13 admin management & analytics components
        └── pages/               # 20 route pages
```
