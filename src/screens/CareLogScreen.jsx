import { useEffect, useState } from 'react'
import TopNav from '../components/TopNav'
import PresenceRing from '../components/PresenceRing'
import ExportSummaryModal from '../components/ExportSummaryModal'
import { useToast } from '../context/ToastContext'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'
import { demoCareLog } from '../lib/demoData'
import { HeartDoodle } from '../components/Doodles'

const MOOD_ICON = {
  good: '😊',
  okay: '😐',
  not_well: '😟',
  hospital: '🏥',
}

const STATUS_BADGE = {
  pending: { text: 'Waiting for nurse to see' },
  seen: { text: '✓ Seen by Nurse Sandra' },
  responded: { text: '✓ Nurse responded' },
}

function formatEntryTime(iso) {
  const date = new Date(iso)
  const now = new Date()
  const isToday = date.toDateString() === now.toDateString()
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  const isYesterday = date.toDateString() === yesterday.toDateString()

  const time = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  if (isToday) return `Today · ${time}`
  if (isYesterday) return `Yesterday · ${time}`
  return `${date.toLocaleDateString([], { weekday: 'short' })} · ${time}`
}

export default function CareLogScreen() {
  const { showToast } = useToast()
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setEntries([...demoCareLog])
      setLoading(false)
      return
    }
    let cancelled = false
    supabase
      .from('care_log_entries')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (cancelled) return
        if (error) setLoadError(true)
        else setEntries(data)
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const resetForm = () => {
    setTitle('')
    setBody('')
    setUrgent(false)
    setFormOpen(false)
  }

  const handleSubmit = async () => {
    if (!title.trim()) {
      showToast('Please add a title ✏️')
      return
    }
    if (!isSupabaseConfigured) {
      setEntries((prev) => [
        {
          id: `local-${Date.now()}`,
          created_at: new Date().toISOString(),
          title: title.trim(),
          body: body.trim() || null,
          status: 'pending',
          mood: null,
          urgent,
        },
        ...prev,
      ])
      resetForm()
      showToast('Entry saved locally (connect Supabase to persist it) ✓')
      return
    }
    setSubmitting(true)
    const { data, error } = await supabase
      .from('care_log_entries')
      .insert({ title: title.trim(), body: body.trim() || null, status: 'pending', urgent })
      .select()
      .single()
    setSubmitting(false)

    if (error) {
      showToast('Could not save entry — try again')
      return
    }
    setEntries((prev) => [data, ...prev])
    resetForm()
    showToast(urgent ? 'Entry flagged urgent — Nurse Sandra will be notified ✓' : 'Entry saved! Nurse Sandra will see this ✓')
  }

  return (
    <>
      <TopNav eyebrow="Keeping track" title="Care log 📋" />
      <div className="screen-content flex-1 overflow-y-auto pb-[100px]">
        <div className="px-5 pt-1">
          {formOpen && (
            <div className="mb-3 rounded-card border-[1.5px] border-teal-mid bg-white p-4">
              <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-wide text-teal">Add new entry</div>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title (e.g. Morning medication)"
                className="mb-2.5 w-full min-h-touch rounded-card-sm border border-hairline bg-offwhite px-3.5 text-[13px] text-teal outline-none focus:border-teal-mid"
              />
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={3}
                placeholder="What happened? How was she feeling?"
                className="mb-2.5 w-full resize-none rounded-card-sm border border-hairline bg-offwhite px-3.5 py-3 text-[13px] text-teal outline-none focus:border-teal-mid"
              />
              <label className="mb-3 flex min-h-touch cursor-pointer items-center gap-2.5 rounded-card-sm border border-hairline px-3.5">
                <input
                  type="checkbox"
                  checked={urgent}
                  onChange={(e) => setUrgent(e.target.checked)}
                  className="h-4 w-4 accent-verdict-er"
                />
                <span className="text-[13px] text-teal">Mark as urgent — notify nurse right away</span>
              </label>
              <div className="flex gap-2">
                <button
                  onClick={resetForm}
                  className="min-h-touch rounded-card-sm bg-sage-tint px-4 text-[13px] text-teal"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="min-h-touch flex-1 rounded-card-sm bg-teal px-3 text-[13px] font-bold text-white disabled:opacity-60"
                >
                  {submitting ? 'Saving…' : 'Save entry ✓'}
                </button>
              </div>
            </div>
          )}
          {!formOpen && (
            <button
              onClick={() => setFormOpen(true)}
              className="flex min-h-touch w-full items-center justify-center gap-2 rounded-card bg-teal py-4 text-sm font-bold text-white transition-colors hover:bg-teal/90"
            >
              <span>+</span> Add today's update
            </button>
          )}
        </div>

        <div className="mt-5 px-5">
          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wide text-teal">This week</div>

          {!isSupabaseConfigured && (
            <div className="mb-3 rounded-card-sm border border-amber bg-amber-tint p-3 text-xs text-teal">
              Supabase isn't connected — showing local demo data. New entries won't persist. Add{' '}
              <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to your <code>.env</code> file
              to connect a real database — see the README.
            </div>
          )}
          {loading && <p className="text-xs text-teal">Loading care log…</p>}
          {loadError && <p className="text-xs text-verdict-er">Couldn't load entries. Check your Supabase connection.</p>}
          {!loading && !loadError && entries.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-10 text-center">
              <HeartDoodle className="h-12 w-12 opacity-80" />
              <p className="text-sm text-teal">No entries yet — add today's update above.</p>
            </div>
          )}

          {entries.map((entry) => {
            const badge = STATUS_BADGE[entry.status] ?? STATUS_BADGE.pending
            const acknowledged = entry.status !== 'pending'
            return (
              <div
                key={entry.id}
                className={`mb-2.5 flex gap-3 rounded-card border bg-white p-4 shadow-card ${
                  entry.urgent ? 'border-verdict-er border-l-4' : 'border-hairline'
                }`}
              >
                <PresenceRing active={acknowledged} size={28}>
                  <div
                    className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                      acknowledged ? 'bg-teal text-white' : 'border-2 border-teal-mid text-teal'
                    }`}
                  >
                    SR
                  </div>
                </PresenceRing>
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex items-center gap-2 text-[11px] font-semibold text-teal">
                    {formatEntryTime(entry.created_at)}
                    {entry.urgent && (
                      <span className="rounded-full bg-verdict-er px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                        Urgent
                      </span>
                    )}
                  </div>
                  <div className="mb-1 text-sm font-semibold text-teal">{entry.title}</div>
                  {entry.body && <div className="text-xs leading-relaxed text-teal">{entry.body}</div>}
                  <div className="mt-2.5 flex items-center justify-between">
                    <span
                      className={`text-[11px] font-semibold ${
                        acknowledged ? 'rounded-full bg-sage-tint px-2.5 py-1 text-teal' : 'text-teal'
                      }`}
                    >
                      {badge.text}
                    </span>
                    <span className="text-xl">{MOOD_ICON[entry.mood] ?? '📝'}</span>
                  </div>
                </div>
              </div>
            )
          })}

          {entries.length > 0 && (
            <button
              onClick={() => setExportOpen(true)}
              className="mt-2 min-h-touch w-full rounded-card-sm border border-hairline text-[13px] font-medium text-teal"
            >
              Export for ER or doctor visit
            </button>
          )}
        </div>
      </div>

      <ExportSummaryModal open={exportOpen} onClose={() => setExportOpen(false)} />
    </>
  )
}
