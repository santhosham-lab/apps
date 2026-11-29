# Bhasha — Product Plan

## 1. Product intent

Help people learn to understand, speak, read and gradually write Indian languages through short, structured, practical lessons. English is the initial teaching language.

## 2. Initial language catalogue

Telugu, Hindi, Tamil, Kannada, Malayalam, Marathi, Assamese, Odia, Punjabi, Gujarati and Bengali.

The data model supports a teaching-language/target-language pair rather than assuming English must always be the source language. The first release will teach through English. Course priority beyond the initial demonstration content remains a product decision and must be confirmed before full curriculum production.

## 3. Learning principles

- Lessons should take approximately 3–5 minutes.
- Teach useful spoken language before overloading beginners with grammar terminology.
- Show native script, consistent transliteration and concise English meaning together.
- Introduce script recognition and writing progressively.
- Include natural everyday dialogues, listening and recall practice.
- Use regional variants only when clearly labelled.
- Have native speakers review vocabulary, grammar, transliteration, register and audio before publishing.

## 4. MVP scope

### Learner experience
- Account creation and sign-in.
- Choose a target language and learning goal.
- Course levels, units and short lessons.
- Exercise types: multiple choice, matching, word order, translation, listening, fill-in-the-blank and reading.
- Immediate answer feedback and short explanations.
- Lesson completion, XP, daily goal, streak and progress view.
- Native script, transliteration, English meaning and audio playback.

### Content operations
- Structured course/unit/lesson/exercise records.
- Draft, review and published states.
- Content editing workflow for authorised editors.
- Ability to correct content without shipping a new frontend build.

### Backend and platform
- Supabase Auth and PostgreSQL.
- Row Level Security for learner-specific records.
- GitHub as source control and change history.
- Vercel deployment from this project directory.

## 5. Explicitly out of scope for the first MVP

- Open-ended AI tutor and live voice conversations.
- Automated accent or pronunciation scoring.
- Multiplayer, leaderboards and social feeds.
- Offline lesson downloads.
- Payments and subscriptions.
- Unreviewed AI-generated curriculum.

## 6. Data model direction

- `profiles`: learner preferences and display profile.
- `courses`: teaching language, target language, title and publication state.
- `units`: ordered course sections.
- `lessons`: ordered short learning sessions.
- `exercises`: prompt, type, choices, answer and explanation.
- `lesson_progress`: learner completion and score.
- `daily_activity`: date-based practice and XP totals.

Content records should allow script text, transliteration, English gloss, audio URL and regional/register notes. Do not hard-code language-specific assumptions into the exercise engine.

## 7. Delivery milestones

1. **Foundation** — repository structure, responsive app shell, language catalogue and lesson interaction preview.
2. **Learning engine** — reusable exercise renderer, lesson sequencing, validation and content schema.
3. **Backend** — Supabase project, schema, Auth, RLS and learner progress sync.
4. **Content pilot** — agree first full courses; native-speaker review and audio production.
5. **Motivation and progress** — XP, daily goals, streaks, achievements and analytics.
6. **Beta and quality** — accessibility, device testing, content QA, error monitoring and feedback loop.
7. **Mobile expansion** — evaluate PWA packaging and native Android/iOS delivery.

## 8. Release gates

Do not call a language course complete until:
- Every published lesson has native-speaker review.
- Transliteration and script rendering are checked on Android, iOS and desktop.
- Audio is human-reviewed and aligned to the displayed phrase.
- Exercise answers and explanations are tested.
- Course progression and learner progress survive sign-in on another device.
- Privacy, accessibility and security checks pass.

## 9. Current build

The current 0.1.0 frontend includes a responsive interface and interactive beginner-course drafts for all 11 catalogue languages. Each language has four short lessons (greetings, introductions, polite expressions and everyday needs), with three multiple-choice exercises per lesson. Phrases are presented in native script with a Latin-script pronunciation guide and English meaning. Lesson progress is stored per language in browser localStorage; XP is shared across courses on that device.

This is an initial content pass, not a complete course or a reviewed language curriculum. Native-speaker review of vocabulary, grammar, register, regional variation and transliteration remains a release requirement. Audio, listening exercises, richer exercise types, content review workflows, authentication and cloud sync are not included in this frontend-only build.
