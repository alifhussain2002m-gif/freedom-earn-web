# Safe integration plan

## Non-negotiable isolation rules
- The Android repository alifhussain2002m-gif/freedom-earn is read-only during Web work.
- Do not edit, deploy, migrate, or change the existing Android app's Firebase project, Firestore rules, collections, balances, referrals, memberships, user accounts or billing plan.
- No production writes, payments or money movement from the Web app.

## Current Web status
The Web app uses Firebase Google Authentication in the existing Firebase project. It requires an existing users/{uid} profile and then reads the user's profile, wallet, enabled plans/tasks/folders, referrals, submissions, transactions and withdrawal requests. It performs no Firestore writes. All financial and administrative actions remain disabled.

## Remaining release gates
1. Confirm Google provider is enabled in Firebase Authentication.
2. Add the actual deployed Web host to Firebase Authentication Authorized domains.
3. Run the build and safety checks in GitHub Actions.
4. Verify login and read-only queries with an existing account; a permission-denied response must be fixed by narrowing the Web query or left unavailable, never by weakening production Rules.
5. Configure and verify hosting separately. A successful CI build does not publish the site.
6. Any future write workflow needs separate design, emulator/security tests and explicit owner approval. Do not enable wallet, referrals, task submissions, membership purchases, withdrawals or admin controls in this phase.
