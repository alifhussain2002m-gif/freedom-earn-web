# Freedom Earn Web

Independent Progressive Web App (PWA) for Freedom Earn.

## Current status
- Responsive Bengali/English PWA with Google Firebase Authentication.
- Uses the same Firebase project and requires an existing Android users/{uid} profile before showing the dashboard.
- Google sign-in may create a Firebase Auth identity for a Google account not previously registered in this project; a new identity without an existing Firestore user profile is blocked from the dashboard.
- After login, the app reads the signed-in user's profile, wallet, plans, tasks, folders, referrals, submissions, transactions and withdrawal requests from the existing Firestore database.
- All Firestore access in this release is read-only. No profile, wallet, ledger, referral, task, membership, payment, withdrawal or admin data is written.
- No payment processing, task submission, membership purchase, referral application/approval, withdrawal request/settlement, or admin action is enabled.
- No Firebase rules, production documents, billing settings, or Android source files are modified by this Web app.

## Run locally
npm install
npm run dev

## Build and safety check
npm run check:safety
npm run build

The browser uses only the Firebase Web SDK. Never add service-account keys or Admin SDK credentials. If Firestore Rules deny a read, the app displays a safe error and does not request broader rules.
