# Cruise Countdown

Mobile-first Next.js app that tracks progress toward a family cruise with a calm, premium presentation. The public page only shows percentage progress. The `/admin` page updates Firestore data behind a lightweight client-side password gate for V1.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Firebase Firestore client SDK
- Vercel deployment target

## Environment

Copy `.env.example` to `.env.local` and fill in the Firebase web config values for your project.

Required variables:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_ADMIN_PASSWORD=
```

`NEXT_PUBLIC_ADMIN_PASSWORD` is intentionally lightweight because the admin gate is client-side for V1. It should be treated as a convenience deterrent, not real security.

## Firestore

Create a document at `progress/current` with this shape:

```json
{
  "totalSaved": 0,
  "goal": 1,
  "lastUpdated": "2026-04-14T00:00:00.000Z",
  "message": "The journey is just getting started."
}
```

The frontend computes the displayed percentage as `totalSaved / goal`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the public page and `http://localhost:3000/admin` for updates.

## Verification

```bash
npm run lint
npm run build
```

Both commands should pass before deployment.

## Vercel

Add the same environment variables in the Vercel project settings, then deploy normally. No Firebase credentials are hardcoded in the application.
