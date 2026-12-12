# Safe integration plan

## Non-negotiable isolation rules

- The Android repository `alifhussain2002m-gif/freedom-earn` is read-only during Web work.
- Do not edit, deploy, migrate, or change the existing Android app's Firebase project, Firestore rules, collections, balances, referrals, memberships, or user accounts.
- Do not connect this preview to production Firebase or payment services.
- Do not publish a live service until the owner explicitly approves the integration and launch plan.

## Current Web status

This repository is a standalone PWA preview. It has no authentication, Firestore, wallet, payment, task submission, referral approval, withdrawal, or admin backend. All displayed balances and tasks are illustrative UI only.

## Safe implementation sequence

1. Finish and review the Web UI without production credentials.
2. Document the exact existing Android data contracts from read-only source inspection; do not infer Firestore paths or permissions.
3. Decide whether the Web product will use a separate backend or a strictly compatible client integration. A separate backend does not automatically share Android accounts, balances, or history.
4. Create an isolated test Firebase project on the no-billing plan, with test-only accounts and synthetic data. Never copy production credentials or user records into it.
5. Implement and test authentication, authorization, wallet ledger, referral eligibility, task proof and approvals, membership expiry, withdrawal requests, and admin roles against synthetic data.
6. Perform security-rule tests, duplicate-request tests, permission tests, and balance-integrity tests.
7. Only after explicit owner approval, plan any production connection. Prefer read-only validation first; no production writes or schema/rule changes without separate approval.

## Release gate

A successful frontend build is not proof that financial or account workflows are safe. Keep the preview banner and all live actions disabled until backend security review and end-to-end tests pass.
