// Medication Alerts — CareConnect_Design_System.md §8.
// A status the caregiver glances at; a single tap turns it into a
// Care Log record. Demo reminders are seeded relative to "now" so the
// strip always shows a realistic mix of states on load.

const now = Date.now()

export const initialReminders = [
  {
    id: 'med-1',
    name: 'Lisinopril',
    dose: '10mg',
    scheduledAt: new Date(now - 12 * 60 * 1000), // ~12 min ago -> overdue
    doneAt: null,
  },
  {
    id: 'med-2',
    name: 'Vitamin D',
    dose: '1000 IU',
    scheduledAt: new Date(now + 3 * 60 * 60 * 1000), // in 3h -> upcoming
    doneAt: null,
  },
]

function formatDuration(ms) {
  const totalMinutes = Math.max(0, Math.round(ms / 60000))
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  if (h === 0) return `${m}min`
  return `${h}h ${m}min`
}

function formatClock(date) {
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

// States per §8: upcoming / due / overdue / done — status stays a small
// signal (dot + label), never a full-color card.
export function getReminderState(reminder) {
  if (reminder.doneAt) {
    return { state: 'done', label: `Logged at ${formatClock(reminder.doneAt)}` }
  }
  const diffMs = reminder.scheduledAt.getTime() - Date.now()
  if (diffMs > 15 * 60 * 1000) {
    return { state: 'upcoming', label: `Due in ${formatDuration(diffMs)}` }
  }
  if (diffMs > -15 * 60 * 1000) {
    return { state: 'due', label: 'Due now' }
  }
  return { state: 'overdue', label: `Overdue by ${formatDuration(-diffMs)}` }
}
