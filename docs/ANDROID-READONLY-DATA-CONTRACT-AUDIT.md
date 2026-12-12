# Read-only Android data-contract audit

Audit date: 2026-12-12

## Scope and safety

This document was prepared by reading source files in the Android repository only:
- `app/src/main/java/com/example/data/model/FreedomEarnModels.kt`
- `app/src/main/java/com/example/data/repository/UserRepository.kt`
- `app/src/main/java/com/example/data/repository/AdminRepository.kt`
- `firestore.rules`

No Android repository files were changed. No Firebase project, Firestore database, production document, user account, wallet, payment, referral, membership, or security rule was accessed or modified by this audit. This is a source-code review, not a live production database audit.

## Collections identified in the Android Firestore rules

The current Android rules define these top-level collections:
- `appConfig`
- `users` (with user subcollections including `membershipPlanLocks`, `dailyTaskUsage`, and `dailyFolderUsage`)
- `adminUsers`
- `activationPayments`
- `activationTxLock`
- `membershipPlans`
- `memberships`
- `membershipTxLock`
- `taskFolders`
- `tasks`
- `taskSubmissions`
- `wallets`
- `withdrawalLocks`
- `transactions`
- `withdrawalRequests`
- `referrals`
- `referralCodes`
- `supportMessages`
- `notifications`
- `auditLogs`
- `socialLinks`
- `dailyApprovedUsage`

The rules include a default-deny fallback. Access to each collection is separately constrained by authentication, ownership, admin status, and data validation. The rules must not be copied into a new project without a separate security review and emulator tests.

## Important data concepts found in the model

- User identity and activation: `UserAccount`, with `userId`, role, account status, activation status, referral code, and membership summary.
- Activation payments: `ActivationPayment`, with method, sender number, transaction ID, amount, and review status.
- Memberships: `MembershipPlan` and `Membership`, with price, per-task reward, duration, status, and expiry.
- Tasks: `TaskFolder`, `TaskItem`, and `TaskSubmission`, including task-specific reward, date key, proof, screenshot, and review status.
- Wallet: `Wallet` contains balance totals; `LedgerTransaction` records categorized credit/debit operations and an idempotency key.
- Withdrawals: `WithdrawalRequest` and a separate withdrawal lock; requests include whether funds are reserved.
- Referrals: `ReferralRecord` stores referrer, referred user, referral code, bonus amount, and approval/credit status.
- Admin and audit: `AdminUser` and `AuditLog`.
- Support and communication: `SupportMessage`, `NotificationItem`, and `SocialLink`.

## Integration risks that must be resolved before implementation

1. A separate Web Firebase project has different users and data. It will not automatically share Android logins, wallet balances, task history, referrals, or memberships.
2. Connecting the Web app directly to the existing Android production database would create a shared production client and is explicitly out of scope without a separately approved migration and security plan.
3. Wallet amounts must never be trusted from browser input. Any future wallet credit/debit must be server-authorized, atomic, idempotent, and auditable.
4. Referral approval, activation approval, membership approval, task approval, and withdrawal settlement must be protected against duplicate requests and unauthorized state transitions.
5. Firestore rules alone do not make a browser app safe if privileged credentials or admin secrets are exposed to the client.
6. The current Web project is still a UI preview. No authentication, Firebase SDK, live account data, payment gateway, or money movement is enabled.

## Safe next implementation stage

Use a newly created, isolated test backend with synthetic test users and fake balances only. Keep the Android project and production Firebase untouched. First implement and test authentication and read-only profile/configuration. Then add wallet ledger, tasks, referrals, memberships, and withdrawal workflows one at a time with automated authorization, duplicate-operation, and balance-integrity tests. Keep all live financial actions disabled until the owner explicitly approves a separately reviewed production plan.
