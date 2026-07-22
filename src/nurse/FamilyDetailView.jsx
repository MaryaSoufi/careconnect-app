import { useEffect, useRef, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'
import { demoCareLog, demoMessages, demoTriageSessions } from '../lib/demoData'
import { careProfile } from '../lib/careProfile'
import { useToast } from '../context/ToastContext'

const VERDICT_BADGE = {
  monitor: { label: 'Monitor', className: 'bg-verdict-monitor-tint text-verdict-monitor' },
  call_nurse: { label: 'Call nurse', className: 'bg-verdict-call-tint text-verdict-call' },
  er: { label: 'ER', className: 'bg-verdict-er-tint text-verdict-er' },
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

  const sortedCareLog = [...careLog].sort((a, b) => {
    if (a.urgent !== b.urgent) return a.urgent ? -1 : 1
    return new Date(b.created_at) - new Date(a.created_at)
  })

  return (
    <div className="mx-auto max-w-3xl px-8 py-8">
      {!isSupabaseConfigured && (
        <div className="mb-5 rounded-card-sm border border-amber bg-amber-tint p-3 text-xs text-teal">
          Supabase isn't connected — showing local demo data. Actions here (acknowledging, replying) won't be saved.
          See the README to connect a real database.
        </div>
      )}
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-teal text-lg font-semibold text-white">
          JJ
        </div>
        <div>
          <h1 className="text-xl font-semibold text-teal">Johnes Family</h1>
          <p className="text-xs text-teal">Joanna J. (caregiver) · caring for her mother · Berlin</p>
        </div>
      </div>

      {/* Care profile */}
      <section className="mb-5 rounded-card border border-hairline bg-white p-5 shadow-card">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-teal">Care profile</div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[13px] text-teal">
          <div>
            <span className="font-semibold">Chronic conditions:</span> {careProfile.conditions.join(', ')}
          </div>
          <div>
            <span className="font-semibold">Medications:</span> {careProfile.medications.join(', ')}
          </div>
          <div>
            <span className="font-semibold">Allergies:</span> {careProfile.allergies.join(', ')}
          </div>
          <div>
            <span className="font-semibold">Assigned since:</span> 3 months ago
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-5">
        {/* Left column: triage history + care log */}
        <div>
          <section className="mb-5 rounded-card border border-hairline bg-white p-5 shadow-card">
            <div className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-teal">Triage history</div>
            {loading && <p className="text-xs text-teal">Loading…</p>}
            {!loading && triageSessions.length === 0 && <p className="text-xs text-teal">No triage sessions yet.</p>}
            <div className="flex flex-col gap-2.5">
              {triageSessions.map((s) => {
                const badge = VERDICT_BADGE[s.verdict] ?? VERDICT_BADGE.call_nurse
                return (
                  <div key={s.id} className="rounded-card-sm border border-hairline p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-semibold text-teal">{s.symptom_label}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badge.className}`}>
                        {badge.label}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-teal">{formatDateTime(s.created_at)}</p>
                    <p className="mt-1 text-xs leading-relaxed text-teal">{s.reason}</p>
                    <p className="mt-1 text-[10px] tracking-tight text-teal">rule: {s.triggered_rule_id}</p>
                  </div>
                )
              })}
            </div>
          </section>

          <section className="rounded-card border border-hairline bg-white p-5 shadow-card">
            <div className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-teal">Care log timeline</div>
            {loading && <p className="text-xs text-teal">Loading…</p>}
            <div className="flex flex-col gap-2.5">
              {sortedCareLog.map((entry) => (
                <div
                  key={entry.id}
                  className={`rounded-card-sm border p-3 ${entry.urgent ? 'border-verdict-er border-l-4' : 'border-hairline'}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <div className="text-[13px] font-semibold text-teal">{entry.title}</div>
                        {entry.urgent && (
                          <span className="rounded-full bg-verdict-er px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                            Urgent
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-teal">{formatDateTime(entry.created_at)}</div>
                    </div>
                    {entry.status === 'pending' ? (
                      <button
                        onClick={() => acknowledge(entry)}
                        className="min-h-touch flex-shrink-0 rounded-full bg-teal px-3 text-[11px] font-semibold text-white transition-colors hover:bg-teal/90"
                      >
                        Acknowledge
                      </button>
                    ) : (
                      <span className="flex-shrink-0 rounded-full bg-sage-tint px-2.5 py-1 text-[10px] font-semibold text-teal">
                        ✓ {entry.status === 'responded' ? 'Responded' : 'Seen'}
                      </span>
                    )}
                  </div>
                  {entry.body && <p className="mt-1.5 text-xs leading-relaxed text-teal">{entry.body}</p>}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right column: message thread */}
        <section className="flex h-fit flex-col rounded-card border border-hairline bg-white shadow-card">
          <div className="border-b border-hairline px-5 py-3 text-[11px] font-semibold uppercase tracking-wide text-teal">
            Messages
          </div>
          <div ref={threadRef} className="flex max-h-96 min-h-[200px] flex-col gap-2 overflow-y-auto px-5 py-3">
            {thread.map((m) => (
              <div key={m.id} className={`flex flex-col ${m.sender_role === 'nurse' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-relaxed ${
                    m.sender_role === 'nurse' ? 'rounded-br-sm bg-teal text-white' : 'rounded-bl-sm bg-sage-tint text-teal'
                  }`}
                >
                  {m.body}
                </div>
                <span className="mt-0.5 px-1 text-[10px] text-teal">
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
              className="min-h-touch flex-1 rounded-full border-none bg-offwhite px-4 text-[13px] text-teal outline-none placeholder:text-teal"
            />
            <button
              onClick={sendReply}
              disabled={sending}
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-teal text-base text-white transition-colors hover:bg-teal/90 disabled:opacity-60"
            >
              →
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
