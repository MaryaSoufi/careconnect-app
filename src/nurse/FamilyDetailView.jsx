import { useEffect, useRef, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'
import { demoCareLog, demoMessages, demoTriageSessions } from '../lib/demoData'
import { useToast } from '../context/ToastContext'

const VERDICT_BADGE = {
  monitor: { label: 'Monitor', className: 'bg-sage text-sage-dark' },
  call_nurse: { label: 'Call nurse', className: 'bg-amber-light text-amber' },
  er: { label: 'ER', className: 'bg-coral-light text-coral' },
}

function formatDateTime(iso) {
  return new Date(iso).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
}

export default function FamilyDetailView() {
  const { showToast } = useToast()
  const [careLog, setCareLog] = useState([])
  const [triageSessions, setTriageSessions] = useState([])
  const [thread, setThread] = useState([])
  const [loading, setLoading] = useState(true)
  const [reply, setReply] = useState('')
  const [sending, setSending] = useState(false)
  const threadRef = useRef(null)

  const loadAll = async () => {
    if (!isSupabaseConfigured) {
      setCareLog([...demoCareLog])
      setTriageSessions([...demoTriageSessions])
      setThread([...demoMessages])
      setLoading(false)
      return
    }
    const [logRes, triageRes, msgRes] = await Promise.all([
      supabase.from('care_log_entries').select('*').order('created_at', { ascending: false }),
      supabase.from('triage_sessions').select('*').order('created_at', { ascending: false }),
      supabase.from('messages').select('*').order('created_at', { ascending: true }),
    ])
    setCareLog(logRes.data ?? [])
    setTriageSessions(triageRes.data ?? [])
    setThread(msgRes.data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    loadAll()
  }, [])

  useEffect(() => {
    if (threadRef.current) threadRef.current.scrollTop = threadRef.current.scrollHeight
  }, [thread])

  const acknowledge = async (entry) => {
    if (!isSupabaseConfigured) {
      setCareLog((prev) => prev.map((e) => (e.id === entry.id ? { ...e, status: 'seen' } : e)))
      showToast('Marked as seen (connect Supabase to persist this) ✓')
      return
    }
    const { error } = await supabase.from('care_log_entries').update({ status: 'seen' }).eq('id', entry.id)
    if (error) {
      showToast('Could not acknowledge — try again')
      return
    }
    setCareLog((prev) => prev.map((e) => (e.id === entry.id ? { ...e, status: 'seen' } : e)))
    showToast('Marked as seen ✓')
  }

  const sendReply = async () => {
    const text = reply.trim()
    if (!text) return

    if (!isSupabaseConfigured) {
      setThread((prev) => [
        ...prev,
        { id: `local-${Date.now()}`, created_at: new Date().toISOString(), sender_role: 'nurse', sender_name: 'Nurse Sandra R.', body: text },
      ])
      setReply('')
      showToast('Sent locally (connect Supabase to persist this)')
      return
    }

    setSending(true)
    const { data, error } = await supabase
      .from('messages')
      .insert({ sender_role: 'nurse', sender_name: 'Nurse Sandra R.', body: text })
      .select()
      .single()
    setSending(false)
    if (error) {
      showToast('Could not send — try again')
      return
    }
    setThread((prev) => [...prev, data])
    setReply('')
  }

  return (
    <div className="mx-auto max-w-3xl px-8 py-8">
      {!isSupabaseConfigured && (
        <div className="mb-5 rounded-card-sm border border-amber bg-amber-light p-3 text-xs text-ink-mid">
          Supabase isn't connected — showing local demo data. Actions here (acknowledging, replying) won't be saved.
          See the README to connect a real database.
        </div>
      )}
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sage-mid to-sage-dark font-display text-lg font-semibold text-white">
          JJ
        </div>
        <div>
          <h1 className="font-display text-xl font-semibold text-ink">Johnes Family</h1>
          <p className="text-xs text-ink-light">Joanna J. (caregiver) · caring for her mother · Berlin</p>
        </div>
      </div>

      {/* Care profile */}
      <section className="mb-5 rounded-card border border-hairline bg-white p-5 shadow-card">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-light">Care profile</div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[13px] text-ink-mid">
          <div>
            <span className="font-semibold text-ink">Chronic conditions:</span> Hypertension, mild osteoarthritis
          </div>
          <div>
            <span className="font-semibold text-ink">Medications:</span> Lisinopril 10mg daily, Ibuprofen as needed
          </div>
          <div>
            <span className="font-semibold text-ink">Allergies:</span> Penicillin
          </div>
          <div>
            <span className="font-semibold text-ink">Assigned since:</span> 3 months ago
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-5">
        {/* Left column: triage history + care log */}
        <div>
          <section className="mb-5 rounded-card border border-hairline bg-white p-5 shadow-card">
            <div className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-ink-light">
              Triage history
            </div>
            {loading && <p className="text-xs text-ink-light">Loading…</p>}
            {!loading && triageSessions.length === 0 && (
              <p className="text-xs text-ink-light">No triage sessions yet.</p>
            )}
            <div className="flex flex-col gap-2.5">
              {triageSessions.map((s) => {
                const badge = VERDICT_BADGE[s.verdict] ?? VERDICT_BADGE.call_nurse
                return (
                  <div key={s.id} className="rounded-card-sm border border-hairline p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-semibold text-ink">{s.symptom_label}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badge.className}`}>
                        {badge.label}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-ink-light">{formatDateTime(s.created_at)}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-mid">{s.reason}</p>
                    <p className="mt-1 font-mono text-[10px] text-ink-light">rule: {s.triggered_rule_id}</p>
                  </div>
                )
              })}
            </div>
          </section>

          <section className="rounded-card border border-hairline bg-white p-5 shadow-card">
            <div className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-ink-light">
              Care log timeline
            </div>
            {loading && <p className="text-xs text-ink-light">Loading…</p>}
            <div className="flex flex-col gap-2.5">
              {careLog.map((entry) => (
                <div key={entry.id} className="rounded-card-sm border border-hairline p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[13px] font-semibold text-ink">{entry.title}</div>
                      <div className="text-[11px] text-ink-light">{formatDateTime(entry.created_at)}</div>
                    </div>
                    {entry.status === 'pending' ? (
                      <button
                        onClick={() => acknowledge(entry)}
                        className="flex-shrink-0 rounded-full bg-sage-dark px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-sage-mid"
                      >
                        Acknowledge
                      </button>
                    ) : (
                      <span className="flex-shrink-0 rounded-full bg-sage px-2.5 py-1 text-[10px] font-semibold text-sage-dark">
                        ✓ {entry.status === 'responded' ? 'Responded' : 'Seen'}
                      </span>
                    )}
                  </div>
                  {entry.body && <p className="mt-1.5 text-xs leading-relaxed text-ink-mid">{entry.body}</p>}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right column: message thread */}
        <section className="flex h-fit flex-col rounded-card border border-hairline bg-white shadow-card">
          <div className="border-b border-hairline px-5 py-3 text-[11px] font-semibold uppercase tracking-wide text-ink-light">
            Messages
          </div>
          <div ref={threadRef} className="flex max-h-96 min-h-[200px] flex-col gap-2 overflow-y-auto px-5 py-3">
            {thread.map((m) => (
              <div key={m.id} className={`flex flex-col ${m.sender_role === 'nurse' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-relaxed ${
                    m.sender_role === 'nurse' ? 'rounded-br-sm bg-sage-dark text-white' : 'rounded-bl-sm bg-sage text-sage-dark'
                  }`}
                >
                  {m.body}
                </div>
                <span className="mt-0.5 px-1 text-[10px] text-ink-light">
                  {m.sender_role === 'nurse' ? 'You' : 'Joanna'} · {formatDateTime(m.created_at)}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 border-t border-hairline p-3">
            <input
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendReply()}
              placeholder="Reply to Joanna..."
              className="flex-1 rounded-full border-none bg-peach px-4 py-2.5 text-[13px] text-ink outline-none placeholder:text-ink-light"
            />
            <button
              onClick={sendReply}
              disabled={sending}
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-sage-dark text-base text-white transition-colors hover:bg-sage-mid disabled:opacity-60"
            >
              →
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
