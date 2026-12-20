# Wagon Wheel

A two-window cricket shot-analysis tool. The analyst records deliveries and their landing locations on a 2D wagon wheel; a controller window receives updates from Cloud Firestore and displays the innings feed plus a 3D ground replay.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Firebase Authentication (anonymous sign-in) + Cloud Firestore
- Three.js for the 3D ground view

## Run locally

1. Install Node.js 20.9+.
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env.local` and fill in the Firebase web app configuration.
4. In Firebase Console, create a Cloud Firestore database.
5. In Firebase Authentication → Sign-in method, enable **Anonymous**.
6. Publish the rules in `firestore.rules` in Firestore → Rules.
7. Start the app: `npm run dev`
8. Open `/analyst` in one browser window and `/controller` in another. Both windows must use the same `NEXT_PUBLIC_DEFAULT_MATCH_ID`.

## Firebase environment

See [.env.example](.env.example). Values beginning with `NEXT_PUBLIC_` are intentionally exposed to the browser; they are Firebase client configuration, not service-account credentials. Never add a Firebase Admin private key or service-account JSON to this app's public environment.

## Firestore data model

- `matches/{matchId}`: match format, teams, innings, batter and bowler details.
- `matches/{matchId}/deliveries/{deliveryId}`: runs, shot type, wicket flag and normalized field coordinates.

The 2D field stores coordinates on a 0–1000 scale. The 3D view maps that same coordinate pair to the ground plane, keeping the shot position consistent across both views.

## Important security note

The included Firestore rules require an authenticated Firebase user. The app signs users in anonymously. This is a starter access model, not a complete production authorization system: before a public match, add match-specific access control so only the scorer can write and only authorized controller devices can read. Do not deploy permissive test-mode rules.

## Current scope

The initial scaffold includes match setup, manual player fields, run/shot/wicket entry, 2D landing-point selection, Firestore live sync, scoreboard and 3D ball travel visualization. Player names are placeholders in `src/data/players.json`; replace them with your verified squad data. Ball-by-ball editing, innings transitions and full 3D stadium assets are follow-up work.
