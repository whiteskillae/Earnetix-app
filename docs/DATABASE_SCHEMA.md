# Database Architecture & Schema

Earnetix uses **MongoDB** with **Mongoose** (`backend/src/models/`). All 13 models are documented below.

## Entity Relationship Overview

```mermaid
erDiagram
    User ||--o{ Submission : submits
    User ||--o{ AssignedTask : assigned_to
    User ||--o{ Withdrawal : requests
    User ||--o{ PointHistory : earns_spends
    User ||--o{ Report : files
    User ||--o{ LoginLog : logs
    User ||--o{ AdminLog : performs_or_targets
    Task ||--o{ Submission : receives
    User ||--o{ Announcement : targets
```

## Models Summary

| Model | File | Purpose & Key Fields | Key Indexes |
| :--- | :--- | :--- | :--- |
| **User** | `User.js` | Accounts, auth (`email`, `passwordHash`, `authProvider`, `otp`), `membership`, `points`, `frozenPoints`, `kycStatus`, encrypted `bankDetails` (`select: false`) | `email` (unique), `username` (sparse), `uid` (sparse), `kycDocumentNumber` (sparse), `{ role: 1, points: -1 }`, `{ deviceFingerprint: 1 }`, `{ registrationIp: 1 }` |
| **Task** | `Task.js` | Public tasks (`title`, `description`, `rewardPoints` 1–10000, `taskType`, `submissionConfig`, `maxSubmissionsPerUser`, `isActive`, `attachments`, `createdBy`) | `{ isActive: 1 }`, `{ createdAt: -1 }` |
| **Submission** | `Submission.js` | Proof for public tasks (`userId`, `taskId`, `textContent`, `attachments`, `fileHash`, `linkUrl`, `status`, `rejectionReason`, `canResubmit`, `reviewedBy`) | `{ userId: 1, taskId: 1 }`, `{ fileHash: 1 }`, `{ status: 1 }`, `{ userId: 1, createdAt: -1 }`, `{ status: 1, createdAt: -1 }`, `{ taskId: 1, status: 1 }` |
| **AssignedTask** | `AssignedTask.js` | Admin-assigned tasks (`title`, `priority`, `deadline`, `rewardPoints`, `status`, `assignedUsers`, `requiredSkills`, `submissions[]`) | `{ status: 1 }`, `{ assignedUsers: 1 }`, `{ deadline: 1 }`, `{ status: 1, createdAt: -1 }`, `{ assignedUsers: 1, status: 1 }`, `{ 'submissions.userId': 1 }` |
| **Withdrawal** | `Withdrawal.js` | Payout requests (`userId`, `pointsUsed` min 3000, `amountUSD` min 30, encrypted `bankDetails`, `status`, `processedBy`) | `{ userId: 1, status: 1 }`, `{ status: 1, createdAt: -1 }` |
| **PointHistory** | `PointHistory.js` | Ledger of `earned`, `spent`, `deducted` points (`userId`, `amount`, `type`, `reason`, `referenceId`, `referenceModel`) | `{ userId: 1, createdAt: -1 }` |
| **AdminLog** | `AdminLog.js` | Audit trail (`adminId`, `userId`, `action`, `targetId`, `targetType`, `details`, `ip`) | `{ adminId: 1 }`, `{ createdAt: -1 }`, `{ action: 1, createdAt: -1 }`, `{ targetType: 1, createdAt: -1 }` |
| **Analytics** | `Analytics.js` | Daily metrics (`dateString` unique, `apiHits`, `pageViews`, `uniqueVisitors`, `activeUsers`) | `{ dateString: -1 }` |
| **Announcement** | `Announcement.js` | Targeted or global notices (`title`, `content`, `priority`, `isActive`, `targetUsers`) | — |
| **EmailJob** | `EmailJob.js` | Persistent OTP email queue (`email`, `otpCode`, `status`, `attempts`, `nextAttemptAt`) | `{ status: 1, nextAttemptAt: 1 }` |
| **LoginLog** | `LoginLog.js` | Auth audit (`userId`, `ip`, `userAgent`, `status`, `timestamp`) | `{ timestamp: 1 }` (90d TTL), `{ userId: 1, timestamp: -1 }` |
| **Report** | `Report.js` | User issue reports (`userId`, `subject`, `description`, `type`, `status`, `adminNotes`, `deviceInfo`) | `{ userId: 1, createdAt: -1 }` |
| **SkillCategory** | `SkillCategory.js` | Skill taxonomy (`name` unique, `skills[]`) | `name` (unique) |

## Data Protection & Integrity
- **Field-Level Encryption (`utils/encryption.js`)**: `User.bankDetails` and `Withdrawal.bankDetails` (`accountNumber`, `ifscCode`, `upiId`) use AES-256-GCM encryption via Mongoose getters/setters and `select: false`. `toJSON` masks `accountNumber` and `upiId`.
- **Atomic Point Operations (`services/pointService.js`)**: All point awards, freezes, unfreezes, and withdrawal deductions use MongoDB `$inc` with balance conditions to prevent race conditions.
