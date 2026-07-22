# carecircle

React + Tailwind rebuild of the CareConnect caregiver app prototype, rebranded to **carecircle**
per `CareCircle_Brand_Implementation_Guide.md`, with a Supabase backend. 5 caregiver screens
(Home, Symptom triage, Care log, Family sharing, Professional profile) plus a Nurse Dashboard,
switchable from within the same app (no separate link needed).

## 1. Install dependencies

From the `careconnect-app` folder:

```
npm install
```

## 2. Set up Supabase

1. Create a free project at https://supabase.com.
2. In the Supabase dashboard, go to **SQL Editor → New query**, paste the contents of
   [`supabase/schema.sql`](supabase/schema.sql), and run it. This creates four tables —
   `care_log_entries` (with an `urgent` flag), `messages` (caregiver ↔ nurse thread),
   `triage_sessions` (decision-tree verdict history), and `documents` (eHR-lite attachment
   metadata) — all with row-level security enabled, plus seed rows.
3. Go to **Project Settings → API** and copy the **Project URL** and **anon public** key.
4. Copy `.env.example` to `.env` and fill in those two values:

```
cp .env.example .env
```

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

Without this, the app still runs against realistic local demo data (see below) — every screen
shows a banner noting nothing will persist.

> Note: the RLS policies in `schema.sql` are wide open (anyone with the anon key can read/write)
> since this prototype has no login system. Before using it with real patient data, add
> Supabase Auth and scope the policies to the signed-in caregiver.

## 3. Run it locally

```
npm run dev
```

Open the printed `localhost` URL — the app renders as a phone-shaped card, centered on the page.

## 4. Deploy to Vercel

Easiest path — through GitHub:

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com/new, import the repo. Vercel auto-detects Vite; leave the default
   build command (`npm run build`) and output directory (`dist`).
3. In the Vercel project's **Environment Variables** settings, add `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY` with the same values as your `.env`.
4. Deploy. You'll get a shareable `*.vercel.app` link — both the caregiver app and the nurse
   dashboard live behind it (there's an in-app switcher, not a second URL).

Alternatively, with the Vercel CLI (`npm i -g vercel`, then `vercel` from this folder) — it will
prompt for the same environment variables on first deploy.

## 5. Brand system

Implements `CareCircle_Brand_Implementation_Guide.md` on top of `CareConnect_Design_System.md`:

- **Colors** (`tailwind.config.js`): Deep Teal, Medium Teal, Light Sage, Amber, Off-white — plus
  the three functional verdict colors (Moss Green / Amber Alert / Signal Red for
  Monitor / Call Nurse / ER), kept exactly as the design system specifies and never touched by
  the brand refresh. Every text/background pairing was checked against the brand guide's own
  contrast table — Medium Teal and Amber are decorative-only (icon fills, borders, large bold
  button labels), never used as small body text, since both fail contrast on Off-white.
- **Type**: single typeface, Poppins, replacing the earlier three-font system.
- **Logo** (`src/components/Logo.jsx`): a from-scratch SVG rebuild of the four-hands pinwheel
  mark (`icon` and `lockup` variants) — an approximation of the uploaded brand kit PNGs, not a
  pixel trace.
- **The Presence Ring** (`src/components/PresenceRing.jsx`): the signature trust signal — a soft
  amber ring forms around a nurse's avatar the instant she acknowledges something. Wired into
  Care Log entries and the Professional Profile / Nurse header.
- **56px minimum touch targets** and **8pt spacing grid** applied via `min-h-touch` and the
  existing Tailwind spacing scale.
- Home screen keeps the single `What's wrong?` primary CTA (Team_Alignment_MVP_Plan.md's
  explicit navigation decision) rather than the brand kit's own 2×2 shortcut-grid mockup — that
  was flagged in the brand guide as an open choice, not a settled spec.

## What's real vs. demo data

- **Care log**: fully wired to Supabase — entries persist, including the new `urgent` flag (a
  toggle in the add-entry form) which surfaces as a red badge on the entry and in the Nurse
  Dashboard queue.
- **Symptom triage**: a real deterministic decision-tree engine (`src/data/decisionTrees.js` +
  `src/lib/triageEngine.js`) — no AI, no diagnosis, branching questions with red-flag escalation.
  Every completed session writes a row to `triage_sessions` with the rule that fired.
- **Medication Alerts** (`src/components/MedicationStrip.jsx`): a slim status strip above the
  home screen's primary CTA (upcoming / due / overdue, computed client-side against seeded
  reminder times). `Done` writes a Care Log entry in the same second; `Snooze` just pushes the
  reminder 30 minutes locally.
- **Export for ER or doctor visit** (`src/components/ExportSummaryModal.jsx`): one tap, from the
  base of the Care Log timeline or the ER verdict card, compiles identifiers, allergies,
  medications, conditions, 90-day triage history, and a 14-day care log into a printable summary
  (`window.print()` — no PDF library dependency).
- **Documents on file**: a metadata-only "attach a document" field on the Professional screen —
  captures a file's name and a derived label, never the file's actual bytes.
- **Messaging**: the Professional screen's thread and the Nurse Dashboard's reply box read/write
  the same `messages` table — no realtime sync, refresh to see updates across two windows.
- **Nurse Dashboard**: one live family (Johnes — Joanna's) plus two static "preview" rows so the
  queue doesn't look single-purpose. No login — reachable via the in-app switcher, not a
  separate route or URL.
- **Family sharing**: still static/scripted demo behavior.

### Scope note

This app implements pieces from a much larger platform spec set (nurse dashboard, a
decision-tree triage engine, medication alerts, urgent flags, eHR-lite uploads, an ER export, and
a full brand refresh) as demo-quality features inside the existing Vite/React/Supabase app. It
does **not** implement: multi-role auth, a Partner Agency/Ops console, GDPR consent capture or
audit logging, an on-device offline LLM, voice notes, or real FHIR/ePA integration — those
require a real backend (Postgres/Prisma, Auth.js) and were out of scope for this prototype. See
the original spec files if picking this up as a bigger project later.

## Project structure

```
src/
  components/    PhoneShell, StatusBar, TopNav, BottomNav, Logo, PresenceRing,
                 MedicationStrip, ExportSummaryModal, Doodles (SVG illustrations)
  context/       ToastContext, TriageContext (triage session state)
  data/          decisionTrees.js — the triage decision trees
  lib/           supabaseClient.js, triageEngine.js, demoData.js, careProfile.js,
                 medicationReminders.js
  screens/       HomeScreen, TriageScreen, CareLogScreen, FamilyScreen, ProfessionalScreen
  nurse/         Nurse Dashboard (NurseApp, NurseHeader, QueueView, FamilyDetailView, ...)
  App.jsx        caregiver/nurse mode switch (in-app state, no router — one shared URL)
supabase/
  schema.sql     care_log_entries, messages, triage_sessions, documents tables + seed rows
```
