# Freedom Earn Web

Independent Progressive Web App (PWA) for Freedom Earn.

## Current status
- Responsive Bengali/English interface and installable PWA.
- Uses the existing Firebase project `freedom-earn-f7833` for **Email/Password sign-in only**.
- Existing users can sign in; this app does not create accounts or change passwords.
- The dashboard remains preview-only: Firestore profile, wallet, tasks, referrals, memberships, payments and withdrawals are not connected.
- No Firestore reads or writes are implemented. No payment or wallet actions are enabled.
- The Android repository, Firestore rules, database documents and billing plan are not modified by this web project.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run check:safety
npm run build
```

The browser uses only the Firebase Web SDK. Never add service-account keys or Admin SDK credentials. Before implementing any Firestore screen, review the exact Android data paths and existing deployed rules; if rules deny a read, stop rather than changing rules.
