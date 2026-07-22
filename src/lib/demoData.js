// Local, non-persisted fallback content shown when Supabase isn't
// connected, so the app (both the caregiver side and the Nurse Dashboard)
// is fully browsable and demoable without a database. Shape mirrors the
// real Supabase rows (see supabase/schema.sql) so switching to a real
// connection later doesn't change how any screen renders.

const hoursAgo = (h) => new Date(Date.now() - h * 60 * 60 * 1000).toISOString()
const daysAgo = (d) => hoursAgo(d * 24)

export const demoCareLog = [
  {
    id: 'demo-log-0',
    created_at: hoursAgo(0.5),
    title: 'Fever spike, 38.9°C',
    body: 'Woke up from her nap feeling very warm. Gave a fever reducer and re-checked 30 min later — still elevated.',
    mood: 'not_well',
    status: 'pending',
    urgent: true,
  },
  {
    id: 'demo-log-1',
    created_at: hoursAgo(1),
    title: 'Morning medication given',
    body: 'Gave all 3 tablets with breakfast. She ate well and was in a good mood. No complaints.',
    mood: 'good',
    status: 'seen',
    urgent: false,
  },
  {
    id: 'demo-log-2',
    created_at: hoursAgo(3),
    title: 'Afternoon check-in',
    body: "A little more tired than usual, napped longer than normal. Nothing else out of the ordinary.",
    mood: 'okay',
    status: 'pending',
    urgent: false,
  },
  {
    id: 'demo-log-3',
    created_at: hoursAgo(18),
    title: 'Slight swelling in left ankle',
    body: "Noticed puffiness around the ankle after dinner. She said it didn't hurt. Elevated leg as instructed.",
    mood: 'okay',
    status: 'responded',
    urgent: false,
  },
  {
    id: 'demo-log-4',
    created_at: daysAgo(3),
    title: 'Doctor appointment',
    body: 'GP visit for quarterly check. Blood pressure 130/85 — slightly high. New blood pressure meds prescribed.',
    mood: 'hospital',
    status: 'seen',
    urgent: false,
  },
]

export const demoDocuments = [
  { id: 'demo-doc-1', created_at: daysAgo(42), label: 'GP discharge letter', file_name: 'discharge-summary-2026-06.pdf' },
]

export const demoMessages = [
  {
    id: 'demo-msg-1',
    created_at: hoursAgo(20),
    sender_role: 'nurse',
    sender_name: 'Nurse Sandra R.',
    body: 'Hi Joanna — just following up on the ankle swelling from yesterday. How does it look this morning?',
    read_at: hoursAgo(19),
  },
  {
    id: 'demo-msg-2',
    created_at: hoursAgo(19),
    sender_role: 'caregiver',
    sender_name: 'Joanna J.',
    body: 'Much better, the puffiness is almost gone. Thank you for checking in!',
    read_at: null,
  },
]

export const demoTriageSessions = [
  {
    id: 'demo-triage-1',
    created_at: daysAgo(3),
    symptom_category: 'fall',
    symptom_label: 'Fall or injury',
    verdict: 'call_nurse',
    triggered_rule_id: 'cannot_bear_weight',
    reason: 'She was unable to put weight on her leg normally after the fall, so a nurse should assess it the same day.',
  },
  {
    id: 'demo-triage-2',
    created_at: daysAgo(6),
    symptom_category: 'confusion',
    symptom_label: 'Confusion or disorientation',
    verdict: 'monitor',
    triggered_rule_id: 'known_pattern_resolved',
    reason: 'Log this episode and keep watching over the next few hours. Call your nurse if it happens again or gets worse.',
  },
]
