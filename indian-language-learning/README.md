# Bhasha — Indian Language Learning

A mobile-first learning platform for Indian languages, taught through clear English explanations. This project lives in the `indian-language-learning/` folder of the `santhosham-lab/apps` monorepo so the existing apps remain untouched.

## Current status

**Foundation preview (0.1.0)**

- Responsive React + TypeScript + Vite application.
- Catalogue for 11 Indian languages: Telugu, Hindi, Tamil, Kannada, Malayalam, Marathi, Assamese, Odia, Punjabi, Gujarati and Bengali.
- Language selection and course-path screens.
- Interactive starter lessons for Telugu and Hindi, with multiple-choice and word-order exercises.
- Local-device lesson and XP progress.
- Mobile navigation and responsive layouts.

The Telugu and Hindi lesson content is starter demonstration material, not a reviewed complete curriculum. The other nine languages are listed in the catalogue but their course content is not yet published. Native-speaker and language-expert review is required before release.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
cd indian-language-learning
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Project structure

- `src/App.tsx` — application shell, language catalogue, demo lesson flow and progress.
- `src/styles.css` — responsive visual system.
- `supabase/schema.sql` — proposed database foundation for the backend phase.
- `docs/PRODUCT_PLAN.md` — product scope, milestones and acceptance criteria.

## Architecture direction

- Frontend: React, TypeScript, Vite and Tailwind-compatible component architecture (current preview uses a lightweight custom stylesheet).
- Backend: Supabase PostgreSQL and Supabase Auth, to be connected in a later milestone.
- Hosting: Vercel connected to this GitHub repository, with the project root set to `indian-language-learning`.
- Future mobile apps: preserve a reusable API and content model so the learning experience can later be packaged or rebuilt for Android and iOS.

## Important current limitations

- Supabase email/password authentication is wired into the frontend, but it remains disabled until this app has its own Supabase project credentials.\n- Cloud progress sync is not implemented yet; lesson progress remains local.
- Progress is stored in browser localStorage and is device/browser specific.
- No production audio assets, speech recognition or pronunciation scoring.
- The sample lesson content is intentionally small and must be validated by native speakers.
- No subscription, payment or analytics integration.

## Deployment

For Vercel, import this repository and set **Root Directory** to `indian-language-learning`. Vercel should detect Vite automatically.\n\nWhen connecting Supabase, copy `.env.example` to `.env.local` and fill in the project URL and public anon/publishable key. Add the same two values to Vercel project environment variables. Never expose a Supabase service-role key in browser code.

Do not add service-role keys or private API secrets to frontend environment variables. When Supabase is connected, only the public anon/publishable key may be exposed in the browser, with Row Level Security enabled.
