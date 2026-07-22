-- carecircle: care log table
-- Run this in the Supabase SQL editor (Project -> SQL Editor -> New query).

create extension if not exists pgcrypto;

create table if not exists care_log_entries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null,
  body text,
  mood text,                -- emoji shown on the entry card, e.g. 'good' | 'okay' | 'not_well'
  status text not null default 'pending'
    check (status in ('pending', 'seen', 'responded')),
  created_by text default 'Joanna J.',
  urgent boolean not null default false  -- Team_Alignment_MVP_Plan.md: hard/urgent nurse flag
);

-- Safe to re-run on a database created before the urgent flag existed.
alter table care_log_entries add column if not exists urgent boolean not null default false;

-- Demo-only access policy: this prototype has no auth system yet, so every
-- row is readable/writable by anyone with the anon key. Before using this
-- with real patient data, add Supabase Auth and scope these policies to
-- the signed-in caregiver/family (e.g. a household_id foreign key + auth.uid()).
alter table care_log_entries enable row level security;

create policy "Anyone can read care log entries"
  on care_log_entries for select
  using (true);

create policy "Anyone can insert care log entries"
  on care_log_entries for insert
  with check (true);

create policy "Anyone can update care log entries"
  on care_log_entries for update
  using (true);

-- Seed data so the Care Log screen isn't empty on first load.
insert into care_log_entries (title, body, mood, status, created_at) values
  ('Morning medication given', 'Gave all 3 tablets with breakfast. She ate well and was in a good mood. No complaints.', 'good', 'seen', now() - interval '1 hour'),
  ('Slight swelling in left ankle', 'Noticed puffiness around the ankle after dinner. She said it didn''t hurt. Elevated leg as instructed.', 'okay', 'responded', now() - interval '18 hours'),
  ('Doctor appointment', 'GP visit for quarterly check. Blood pressure 130/85 — slightly high. New blood pressure meds prescribed.', 'hospital', 'seen', now() - interval '3 days');

-- Messages: simple caregiver <-> nurse thread for the single demo family.
-- Modeled on the Message entity in the nurse-platform build spec, minus
-- multi-family/auth scoping (this prototype has one demo family, no auth).
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  sender_role text not null check (sender_role in ('caregiver', 'nurse')),
  sender_name text not null default 'Joanna J.',
  body text not null,
  read_at timestamptz
);

alter table messages enable row level security;

create policy "Anyone can read messages"
  on messages for select
  using (true);

create policy "Anyone can insert messages"
  on messages for insert
  with check (true);

create policy "Anyone can update messages"
  on messages for update
  using (true);

insert into messages (sender_role, sender_name, body, created_at) values
  ('nurse', 'Nurse Sandra R.', 'Hi Joanna — just following up on the ankle swelling from yesterday. How does it look this morning?', now() - interval '20 hours'),
  ('caregiver', 'Joanna J.', 'Much better, the puffiness is almost gone. Thank you for checking in!', now() - interval '19 hours');

-- Triage sessions: one row per completed symptom-triage decision-tree run,
-- from the offline triage engine (see src/data/decisionTrees.js). Kept
-- auditable per the spec: every verdict records which rule fired.
create table if not exists triage_sessions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  symptom_category text not null,
  symptom_label text not null,
  verdict text not null check (verdict in ('monitor', 'call_nurse', 'er')),
  triggered_rule_id text not null,
  reason text not null
);

alter table triage_sessions enable row level security;

create policy "Anyone can read triage sessions"
  on triage_sessions for select
  using (true);

create policy "Anyone can insert triage sessions"
  on triage_sessions for insert
  with check (true);

insert into triage_sessions (symptom_category, symptom_label, verdict, triggered_rule_id, reason, created_at) values
  ('fall', 'Fall or injury', 'call_nurse', 'cannot_bear_weight', 'She was unable to put weight on her leg normally after the fall, so a nurse should assess it the same day.', now() - interval '3 days');

-- Documents: eHR-lite attachment metadata (Team_Alignment_MVP_Plan.md
-- calls this out explicitly as metadata-only for the MVP — filename and
-- label, not a real ePA/FHIR integration or even real file bytes).
create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  label text not null,
  file_name text not null
);

alter table documents enable row level security;

create policy "Anyone can read documents"
  on documents for select
  using (true);

create policy "Anyone can insert documents"
  on documents for insert
  with check (true);

insert into documents (label, file_name, created_at) values
  ('GP discharge letter', 'discharge-summary-2026-06.pdf', now() - interval '6 weeks');
