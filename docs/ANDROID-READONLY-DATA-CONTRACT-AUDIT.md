# Read-only Android data-contract audit

Audit date: 2026-12-12

## Scope and safety
This audit was prepared by reading Android source files only: FreedomEarnModels.kt, UserRepository.kt, AdminRepository.kt and firestore.rules. No Android repository file, Firebase rule, production document, user account, wallet, payment, referral, membership or billing setting was changed. This is not a live audit of production data or deployed rules.

## Data paths used by Android
Top-level collections include appConfig, users, adminUsers, activationPayments, activationTxLock, membershipPlans, memberships, membershipTxLock, taskFolders, tasks, taskSubmissions, wallets, withdrawalLocks, transactions, withdrawalRequests, referrals, referralCodes, supportMessages, notifications, auditLogs and socialLinks. Users also have membershipPlanLocks, dailyTaskUsage, dailyFolderUsage and dailyApprovedUsage subcollections.

The Android rules use default-deny and separate authentication, ownership, admin and validation checks. They have not been copied, loosened or redeployed for this Web app.

## Current Web integration
The Web app uses Firebase Google Authentication in the existing project. After authentication it requires an existing users/{uid} document and reads:
- users/{uid} and wallets/{uid}
- enabled membershipPlans, tasks and taskFolders
- referrals filtered by referrerUserId == uid
- taskSubmissions, transactions and withdrawalRequests filtered by userId == uid

No Firestore write methods are implemented in this phase. No live data has been inspected or verified by this source audit. A Firestore permission error is surfaced without modifying Rules.

## Disabled operations
Activation payments, referral code application, task proof submission, task approval, membership purchase, wallet updates, withdrawal requests/settlement, support messaging and all admin actions remain disabled. Browser input is never treated as authoritative financial data.

## Release gates
Google provider enablement, Authorized Domains, successful authenticated read tests and hosting configuration still require verification in Firebase Console/host environment. CI build success alone does not mean the website is deployed or production-ready.
