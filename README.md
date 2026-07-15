# CareConnect

React + Tailwind rebuild of the CareConnect caregiver app prototype, with a Supabase-backed
care log. 5 screens: Home, Symptom triage, Care log, Family sharing, Professional profile.

This project was scaffolded without running `npm install` — Node.js isn't installed on the
machine it was built on. Follow the steps below in order; nothing has been build-tested yet.

## 1. Install Node.js

Install the LTS version from https://nodejs.org (this also installs `npm`). Restart your
terminal afterward, then confirm it worked:

```
node -v
npm -v
```

## 2. Install dependencies

From the `careconnect-app` folder:

```
npm install
```

## 3. Set up Supabase

1. Create a free project at https://supabase.com.
2. In the Supabase dashboard, go to **SQL Editor → New query**, paste the contents of
   [`supabase/schema.sql`](supabase/schema.sql), and run it. This creates the
   `care_log_entries` table (with row-level security enabled) and adds 3 seed entries.
3. Go to **Project Settings → API** and copy the **Project URL** and **anon public** key.
4. Copy `.env.example` to `.env` and fill in those two values:

```
cp .env.example .env
```

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

Without this, the app still runs, but the Care Log screen shows a banner saying it isn't
connected and new entries/mood check-ins won't be saved.

> Note: the RLS policies in `schema.sql` are wide open (anyone with the anon key can read/write)
> since this prototype has no login system. Before using it with real patient data, add
> Supabase Auth and scope the policies to the signed-in caregiver.

## 4. Run it locally

```
npm run dev
```

Open the printed `localhost` URL — the app renders as a phone-shaped card, centered on the
page, like the original HTML prototype.

## 5. Deploy to Vercel

Easiest path — through GitHub:

1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com/new, import the repo. Vercel auto-detects Vite; leave the default
   build command (`npm run build`) and output directory (`dist`).
3. In the Vercel project's **Environment Variables** settings, add `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY` with the same values as your `.env`.
4. Deploy. You'll get a shareable `*.vercel.app` link.

Alternatively, with the Vercel CLI (`npm i -g vercel`, then `vercel` from this folder) —
it will prompt for the same environment variables on first deploy.

## What's real vs. demo data

- **Care log**: fully wired to Supabase — entries you add are inserted into the
  `care_log_entries` table and persist. The mood check-in on the Home screen also saves a row.
- **Symptom triage, Family sharing, Professional profile**: same scripted/static demo
  behavior as the original HTML prototype (toasts, canned chat replies) — no backend calls,
  matching the original prototype's scope.

## Project structure

```
src/
  components/    shared UI: PhoneShell, StatusBar, TopNav, BottomNav
  context/       ToastContext (toast notifications), TriageContext (chat state)
  data/          triageData.js — symptom -> guidance mapping
  lib/           supabaseClient.js
  screens/       HomeScreen, TriageScreen, CareLogScreen, FamilyScreen, ProfessionalScreen
  App.jsx        screen router (phone-app style, no URL routing)
supabase/
  schema.sql     care_log_entries table + seed rows
```
