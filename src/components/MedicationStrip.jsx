import { useState } from 'react'
import { getReminderState } from '../lib/medicationReminders'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'
import { useToast } from '../context/ToastContext'

const DOT_CLASS = {
  upcoming: 'bg-teal-mid',
  due: 'bg-amber animate-ringpulse',
  overdue: 'bg-verdict-er',
}

export default function MedicationStrip({ reminders, onChange }) {
  const { showToast } = useToast()
  const [busyId, setBusyId] = useState(null)
  const pending = reminders.filter((r) => !r.doneAt)

  if (pending.length === 0) return null

  const markDone = async (reminder) => {
    setBusyId(reminder.id)
    const doneAt = new Date()
    if (isSupabaseConfigured) {
      await supabase.from('care_log_entries').insert({
        title: `${reminder.name} ${reminder.dose} given`,
        body: 'Logged from a medication reminder.',
        status: 'pending',
      })
    }
    setBusyId(null)
    onChange(reminders.map((r) => (r.id === reminder.id ? { ...r, doneAt } : r)))
    showToast(
      isSupabaseConfigured
        ? `${reminder.name} logged to Care Log ✓`
        : `${reminder.name} logged locally (connect Supabase to persist) ✓`,
    )
  }

  const snooze = (reminder) => {
    const scheduledAt = new Date(reminder.scheduledAt.getTime() + 30 * 60 * 1000)
    onChange(reminders.map((r) => (r.id === reminder.id ? { ...r, scheduledAt } : r)))
    showToast(`${reminder.name} snoozed 30 min`)
  }

  return (
    <div className="mx-5 mb-3 flex flex-col gap-2">
      {pending.map((reminder) => {
        const { state, label } = getReminderState(reminder)
        return (
          <div
            key={reminder.id}
            className="flex min-h-touch items-center gap-2.5 rounded-card-sm border border-amber/40 bg-white px-3 py-2.5 shadow-card"
          >
            <span className={`h-2.5 w-2.5 flex-shrink-0 rounded-full ${DOT_CLASS[state]}`} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-semibold text-teal">
                {reminder.name} · {reminder.dose}
              </div>
              <div className="text-[11px] text-teal">{label}</div>
            </div>
            <button
              onClick={() => snooze(reminder)}
              className="flex-shrink-0 text-[11px] font-medium text-teal underline-offset-2 hover:underline"
            >
              Snooze
            </button>
            <button
              onClick={() => markDone(reminder)}
              disabled={busyId === reminder.id}
              className="flex-shrink-0 rounded-full bg-teal px-3 py-1.5 text-[11px] font-semibold text-white disabled:opacity-60"
            >
              Done
            </button>
          </div>
        )
      })}
    </div>
  )
}
