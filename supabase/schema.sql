-- CareConnect: care log table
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
  created_by text default 'Joanna J.'
);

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

-- Seed data so the Care Log screen isn't empty on first load.
insert into care_log_entries (title, body, mood, status, created_at) values
  ('Morning medication given', 'Gave all 3 tablets with breakfast. She ate well and was in a good mood. No complaints.', 'good', 'seen', now() - interval '1 hour'),
  ('Slight swelling in left ankle', 'Noticed puffiness around the ankle after dinner. She said it didn''t hurt. Elevated leg as instructed.', 'okay', 'responded', now() - interval '18 hours'),
  ('Doctor appointment', 'GP visit for quarterly check. Blood pressure 130/85 — slightly high. New blood pressure meds prescribed.', 'hospital', 'seen', now() - interval '3 days');
