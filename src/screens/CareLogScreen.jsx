import { useEffect, useState } from 'react'
import TopNav from '../components/TopNav'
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

const MOOD_BORDER = {
  good: 'border-l-sage-dark',
  okay: 'border-l-mustard',
  not_well: 'border-l-coral',
  hospital: 'border-l-sky',
}

const STATUS_BADGE = {
  pending: { text: '⏳ Waiting for nurse to see', className: 'text-ink-light' },
  seen: { text: '✓ Seen by Nurse Sandra', className: 'bg-sage text-sage-dark' },
  responded: { text: '✓ Nurse responded', className: 'bg-sage text-sage-dark' },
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
  const [submitting, setSubmitting] = useState(false)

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

  const handleSubmit = async () => {
    if (!title.trim()) {
      showToast('Please add a title ✏️')
      return
    }
    if (!isSupabaseConfigured) {
      setEntries((prev) => [
        { id: `local-${Date.now()}`, created_at: new Date().toISOString(), title: title.trim(), body: body.trim() || null, status: 'pending', mood: null },
        ...prev,
      ])
      setTitle('')
      setBody('')
      setFormOpen(false)
      showToast('Entry saved locally (connect Supabase to persist it) ✓')
      return
    }
    setSubmitting(true)
    const { data, error } = await supabase
      .from('care_log_entries')
      .insert({ title: title.trim(), body: body.trim() || null, status: 'pending' })
      .select()
      .single()
    setSubmitting(false)

    if (error) {
      showToast('Could not save entry — try again')
      return
    }
    setEntries((prev) => [data, ...prev])
    setTitle('')
    setBody('')
    setFormOpen(false)
    showToast('Entry saved! Nurse Sandra will see this ✓')
  }

  return (
    <>
      <TopNav eyebrow="Keeping track" title="Care log 📋" />
      <div className="screen-content flex-1 overflow-y-auto pb-[100px]">
        <div className="px-5 pt-1">
          {formOpen && (
            <div className="mb-3 rounded-card border-[1.5px] border-sage-mid bg-white p-4">
              <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-light">
                Add new entry
              </div>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title (e.g. Morning medication)"
                className="mb-2.5 w-full rounded-card-sm border border-hairline bg-cream px-3.5 py-3 text-[13px] text-ink outline-none focus:border-sage-mid"
              />
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={3}
                placeholder="What happened? How was she feeling?"
                className="mb-2.5 w-full resize-none rounded-card-sm border border-hairline bg-cream px-3.5 py-3 text-[13px] text-ink outline-none focus:border-sage-mid"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => setFormOpen(false)}
                  className="rounded-card-sm bg-peach px-4 py-3 text-[13px] text-ink-mid"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="flex-1 rounded-card-sm bg-sage-dark px-3 py-3 text-[13px] font-bold text-white disabled:opacity-60"
                >
                  {submitting ? 'Saving…' : 'Save entry ✓'}
                </button>
              </div>
            </div>
          )}
          {!formOpen && (
            <button
              onClick={() => setFormOpen(true)}
              className="flex w-full items-center justify-center gap-2 rounded-card bg-sage-dark py-4 text-sm font-bold text-white transition-colors hover:bg-sage-mid"
            >
              <span>+</span> Add today's update
            </button>
          )}
        </div>

        <div className="mt-5 px-5">
          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wide text-ink-light">This week</div>

          {!isSupabaseConfigured && (
            <div className="mb-3 rounded-card-sm border border-amber bg-amber-light p-3 text-xs text-ink-mid">
              Supabase isn't connected — showing local demo data. New entries won't persist. Add{' '}
              <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to your <code>.env</code> file
              to connect a real database — see the README.
            </div>
          )}
          {loading && <p className="text-xs text-ink-light">Loading care log…</p>}
          {loadError && <p className="text-xs text-coral">Couldn't load entries. Check your Supabase connection.</p>}
          {!loading && !loadError && entries.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-10 text-center">
              <HeartDoodle className="h-12 w-12 opacity-80" />
              <p className="font-hand text-lg text-ink-mid">No entries yet — add today's update above.</p>
            </div>
          )}

          {entries.map((entry) => {
            const badge = STATUS_BADGE[entry.status] ?? STATUS_BADGE.pending
            const borderColor = MOOD_BORDER[entry.mood] ?? 'border-l-hairline'
            return (
              <div
                key={entry.id}
                className={`mb-2.5 rounded-card border border-hairline border-l-4 ${borderColor} bg-white p-4 shadow-card`}
              >
                <div className="mb-1.5 text-[11px] font-semibold text-ink-light">
                  {formatEntryTime(entry.created_at)}
                </div>
                <div className="font-display mb-1 text-sm font-semibold text-ink">{entry.title}</div>
                {entry.body && <div className="text-xs leading-relaxed text-ink-mid">{entry.body}</div>}
                <div className="mt-2.5 flex items-center justify-between">
                  <span
                    className={
                      entry.status === 'pending'
                        ? 'text-[11px] text-ink-light'
                        : `inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${badge.className}`
                    }
                  >
                    {badge.text}
                  </span>
                  <span className="text-xl">{MOOD_ICON[entry.mood] ?? '📝'}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
