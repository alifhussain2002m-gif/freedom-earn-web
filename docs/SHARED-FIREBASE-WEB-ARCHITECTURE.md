# Shared Android + Web Firebase integration architecture

Status: design only — not connected to production.

## Product requirement

The Web app must use the same Firebase Authentication project and the same Firestore database as the existing Android app so an existing user can sign in with the same supported credentials and, when authorized by the existing rules, see the same profile, wallet, transactions, referrals, memberships, and task records.

A separate Firebase project would create separate identities and balances and therefore does not meet this requirement.

## Hard safety boundaries

- The Android repository remains read-only. Do not commit or push changes to it.
- Do not edit, deploy, or otherwise change the existing Firebase project's Firestore rules, database documents, indexes, Auth users, billing plan, or payment settings as part of Web work.
- Do not use production credentials, real user data, or production balances in local fixtures or test environments.
- Do not connect this preview to production until the owner gives a separate, explicit approval for the connection.
- Never put service-account keys, Admin SDK credentials, or privileged secrets in browser code or Vite environment variables.
- Do not enable payment, wallet credit/debit, task approval, referral approval, membership purchase, or withdrawal settlement from the browser.

## What sharing actually means

1. The Web app must be registered as a Web app inside the existing Firebase project. This is a Firebase Console action and has not been performed.
2. The Web app must initialize Firebase Auth against that same project. A user's UID is project-scoped; using the same project and sign-in provider lets the same account resolve to the same UID.
3. The Web app must use the existing default Firestore database and the exact collection/document paths used by Android. A shared project alone does not guarantee the same data if paths or IDs differ.
4. Firestore Security Rules remain the authority. A browser client does not get extra privileges; every operation must be allowed by the current deployed rules.
5. Wallet balances must be displayed from the canonical wallet document and ledger, never calculated from browser-submitted amounts. Any financial mutation requires an existing trusted, authorized backend flow and idempotency protections.

## Existing data areas identified by source-only audit

The Android rules/model audit identified these areas: users (including membershipPlanLocks, dailyTaskUsage, dailyFolderUsage subcollections), wallets, transactions, withdrawalRequests, referrals, referralCodes, memberships, membershipPlans, tasks, taskFolders, taskSubmissions, activationPayments, appConfig, adminUsers, supportMessages, notifications, auditLogs, socialLinks, and the associated lock/usage collections.

This list is not a substitute for an exact per-operation path/schema/rule matrix. That matrix must be checked against the current Android source and deployed rules before implementing each screen.

## Implementation gates

### Gate A — no-production design and preview work
- Keep all screens in preview mode and all live actions disabled.
- Build a path/schema/permission matrix from the Android source.
- Identify the Android-supported sign-in providers and account recovery behavior.
- Define read-only Web screens first: sign-in, profile, wallet history, membership status, task list, and referral summary.
- Prepare emulator tests using synthetic users and synthetic documents. Never copy production data.

### Gate B — owner-approved Firebase Console registration
- Ask for explicit approval before registering the Web app in the existing Firebase project or using its public Web config.
- Registration must not alter Android app registration, Firestore rules, data, or billing.
- Verify the exact Auth providers and authorized domains without changing provider settings unless separately approved.

### Gate C — controlled read-only connection
- After separate approval, connect the Web client to the same project and test only sign-in plus strictly read-only document reads permitted by the existing rules.
- First test with a designated test account. Do not test by editing a real wallet, referral, membership, or task.
- If the existing rules deny an operation, stop. Do not loosen rules to make the Web screen work.

### Gate D — separately reviewed workflows
- Each write workflow (task proof, referral application/approval, activation, membership, wallet, withdrawal, admin actions) needs a documented authorization and idempotency review.
- Prefer existing trusted backend operations. Never create a browser-side path that can directly set wallet totals or approve financial events.
- No rule changes, schema migrations, production writes, or money movement without a separate explicit approval and test evidence.

## Current state

The Web app remains a frontend preview. No Firebase SDK/config, authentication, production read, or write is connected. The most recent CI run passed TypeScript/Vite build and the preview-isolation safety check. This is not an end-to-end integration test.
