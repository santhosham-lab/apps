# Bhasha — Indian Language Learning

A mobile-first learning platform for Indian languages, taught through clear English explanations. This project lives in the `indian-language-learning/` folder of the `santhosham-lab/apps` monorepo.

## Current preview

- Responsive React + TypeScript + Vite application.
- Catalogue for 11 Indian languages: Telugu, Hindi, Tamil, Kannada, Malayalam, Marathi, Assamese, Odia, Punjabi, Gujarati and Bengali.
- Language selection and course-path screens.
- Four beginner lessons for each of the 11 languages (44 lessons total), with three multiple-choice exercises per lesson (132 exercises total).
- Native script, a Latin-script pronunciation guide and English meaning for each taught phrase.
- Course-specific lesson progress and shared XP saved locally in browser storage.
- Lesson completion and XP saved locally in browser storage.
- Mobile navigation and responsive layouts.
- No account, backend or database required.

The 44 lessons form an initial beginner curriculum draft, not a complete language course. All 11 languages now have interactive content. Native-speaker and language-expert review is required before release, particularly for natural phrasing, regional usage, transliteration and grammar.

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

- `src/App.tsx` — application shell, language catalogue, lesson flow and progress.
- `src/data/courses.ts` — structured beginner lesson content for all 11 languages.
- `src/styles.css` — responsive visual system.
- `docs/PRODUCT_PLAN.md` — product scope, milestones and acceptance criteria.

## Current limitations

- Each of the 11 languages currently has four beginner lessons. This is a small starter curriculum, not a full course.
- Lesson content is a first draft and has not yet completed native-speaker review.
- No production audio assets, speech recognition or pronunciation scoring.
- Progress is device/browser specific.
- No accounts, cloud sync, subscriptions or analytics.
- Lesson content requires native-speaker review before public release.

## Deployment

The preview is published from GitHub Pages by the repository's Pages workflow. The app is built with Vite and copied into the `/bhasha/` path.
