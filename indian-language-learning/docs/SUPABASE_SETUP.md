# Supabase setup for Bhasha

This repository contains the frontend authentication integration and SQL schema. A separate Supabase project is required; do not reuse a database that belongs to another app.

## 1. Create the project

1. Sign in to Supabase and create a new project named **Bhasha**.
2. Choose a strong database password and store it in your password manager.
3. Wait until the project is ready.

## 2. Create the database tables

1. Open the project's **SQL Editor**.
2. Open `supabase/schema.sql` from this repository.
3. Paste the complete SQL file into a new SQL query and run it.
4. Confirm that the tables under the `public` schema were created.

The schema enables Row Level Security. Learners can read only their own profile and progress records. Published course content is readable without an account. Course authoring permissions are deliberately not granted to browser users.

## 3. Enable email authentication

1. Open **Authentication → Providers**.
2. Enable the Email provider.
3. Keep email confirmation enabled for production.
4. Under **Authentication → URL Configuration**, add the local development URL `http://localhost:5173` to the allowed redirect URLs.
5. Add the final deployed app URL to the allowed list after hosting is configured.

## 4. Add the public browser credentials

Find the **Project URL** and the public **anon / publishable key** in the Supabase project's API settings.

For local development, copy `indian-language-learning/.env.example` to `indian-language-learning/.env.local` and fill in:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_OR_PUBLISHABLE_KEY
```

Restart the Vite development server after changing environment variables.

For Vercel, add the same two variables to the project's environment-variable settings for Preview and Production, then redeploy.

## 5. Security rules

- The browser may use only the public anon/publishable key.
- Never place the `service_role` key in a `VITE_*` variable, frontend source file, GitHub commit or browser bundle.
- Keep Row Level Security enabled on every learner-specific table.
- Do not add broad authenticated write policies to course content tables.
- Restrict production redirect URLs to the real app domains.

## Current integration boundary

After the project URL and public key are configured, the sign-in and sign-up panel can create accounts and listen for authentication sessions. The current app still stores lesson completion and XP in local browser storage. Cloud progress synchronisation is a separate implementation step and is not implied by successful sign-in.
