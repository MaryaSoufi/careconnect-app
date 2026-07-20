# CareConnect

React + Tailwind rebuild of the CareConnect caregiver app prototype, with a Supabase backend.
5 caregiver screens (Home, Symptom triage, Care log, Family sharing, Professional profile) plus
a standalone Nurse Dashboard at `/nurse`.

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
   [`supabase/schema.sql`](supabase/schema.sql), and run it. This creates three tables —
   `care_log_entries`, `messages` (caregiver ↔ nurse thread), and `triage_sessions`
   (decision-tree verdict history) — all with row-level security enabled, plus seed rows.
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

- **Care log**: fully wired to Supabase — entries you add insert into `care_log_entries` and
  persist. The mood check-in on Home also saves a row.
- **Symptom triage**: a real deterministic decision-tree engine (`src/data/decisionTrees.js` +
  `src/lib/triageEngine.js`) — no AI, no diagnosis, just branching questions with red-flag
  escalation, modeled on the structure described in the offline-triage build spec (originally
  written question text, not copied from any licensed instrument). Every completed session
  writes a row to `triage_sessions` with the rule that fired, for auditability.
- **Messaging**: the Professional screen's message thread and the Nurse Dashboard's reply box
  both read/write the same `messages` table — a message sent from one shows up on the other on
  next load (no realtime websocket sync — refresh/reopen to see the update, which is enough for
  a live demo across two browser windows).
- **Nurse Dashboard** (`/nurse`): shows one live family (Johnes — Joanna's, backed by the same
  Supabase tables as the caregiver app) plus two static "preview" rows so the queue doesn't look
  single-purpose. There's no login — this is a demo route, not a real multi-tenant/auth system.
  Acknowledging a care log entry here sets its status to `seen`, which the caregiver's Care Log
  screen will reflect.
- **Family sharing**: still static/scripted demo behavior, unchanged from the original prototype.

### Scope note

This app implements two pieces from a much larger platform spec (nurse dashboard + a
decision-tree triage engine) as demo-quality features inside the existing Vite/React/Supabase
app. It does **not** implement: multi-role auth, a Partner Agency/Ops console, GDPR consent
capture or audit logging, an on-device offline LLM, or FHIR/ePA export — those require a real
backend (Postgres/Prisma, Auth.js) and were out of scope for this prototype. See the spec files
this was built from if picking this up as a bigger project later.

## Project structure

```
src/
  components/    shared UI: PhoneShell, StatusBar, TopNav, BottomNav, Doodles (SVG illustrations)
  context/       ToastContext (toast notifications), TriageContext (triage session state)
  data/          decisionTrees.js — the triage decision trees
  lib/           supabaseClient.js, triageEngine.js (tree-walking logic)
  screens/       HomeScreen, TriageScreen, CareLogScreen, FamilyScreen, ProfessionalScreen
  nurse/         standalone Nurse Dashboard (NurseApp, QueueView, FamilyDetailView, ...)
  App.jsx        caregiver screen router + /nurse path split (phone-app style, no router lib)
supabase/
  schema.sql     care_log_entries, messages, triage_sessions tables + seed rows
```
