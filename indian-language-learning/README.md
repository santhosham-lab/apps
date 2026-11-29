# Bhasha — Indian Language Learning

A mobile-first learning platform for Indian languages, taught through clear English explanations. This project lives in the `indian-language-learning/` folder of the `santhosham-lab/apps` monorepo.

## Current preview

- Responsive React + TypeScript + Vite application.
- Catalogue for 11 Indian languages: Telugu, Hindi, Tamil, Kannada, Malayalam, Marathi, Assamese, Odia, Punjabi, Gujarati and Bengali.
- Language selection and course-path screens.
- Interactive starter lessons for Telugu and Hindi, with multiple-choice and word-order exercises.
- Lesson completion and XP saved locally in browser storage.
- Mobile navigation and responsive layouts.
- No account, backend or database required.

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

## Storage and privacy

Bhasha currently uses browser `localStorage` for the selected language, completed lesson count and XP. Data stays in the browser profile on the device being used. It is not uploaded to a server and will not automatically follow a learner to another browser or device. Clearing browser site data can erase this progress.

A future cloud-sync option can be added without changing the lesson content model. It is intentionally out of scope for this preview.

## Project structure

- `src/App.tsx` — application shell, language catalogue, demo lesson flow and progress.
- `src/styles.css` — responsive visual system.
- `docs/PRODUCT_PLAN.md` — product scope, milestones and acceptance criteria.

## Current limitations

- Only Telugu and Hindi have starter demo lessons; these are not complete courses.
- The other nine languages are catalogue entries with course content planned.
- No production audio assets, speech recognition or pronunciation scoring.
- Progress is device/browser specific.
- No accounts, cloud sync, subscriptions or analytics.
- Lesson content requires native-speaker review before public release.

## Deployment

The preview is published from GitHub Pages by the repository's Pages workflow. The app is built with Vite and copied into the `/bhasha/` path.
