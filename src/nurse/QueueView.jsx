import { useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'
import { demoCareLog, demoMessages } from '../lib/demoData'
import { mockFamilies } from './mockFamilies'
import { computeSlaDeadline, formatSlaCountdown } from './slaUtils'

export default function QueueView({ onOpenFamily }) {
  const [pendingLog, setPendingLog] = useState(0)
  const [unreadMessages, setUnreadMessages] = useState(0)
  const [urgentCount, setUrgentCount] = useState(0)
  const [slaDeadline, setSlaDeadline] = useState(null)
  const [loading, setLoading] = useState(true)
  const [, forceTick] = useState(0)

  useEffect(() => {
    if (!isSupabaseConfigured) {
      const pending = demoCareLog.filter((e) => e.status === 'pending')
      const unread = demoMessages.filter((m) => m.sender_role === 'caregiver' && !m.read_at)
      setPendingLog(pending.length)
      setUnreadMessages(unread.length)
      setUrgentCount(pending.filter((e) => e.urgent).length)
      const oldest = [...pending, ...unread].sort((a, b) => new Date(a.created_at) - new Date(b.created_at))[0]
      setSlaDeadline(computeSlaDeadline(oldest?.created_at))
      setLoading(false)
      return
    }
    let cancelled = false
    async function load() {
      const [logRes, msgRes] = await Promise.all([
        supabase.from('care_log_entries').select('created_at, urgent').eq('status', 'pending').order('created_at', { ascending: true }),
        supabase.from('messages').select('created_at').eq('sender_role', 'caregiver').is('read_at', null).order('created_at', { ascending: true }),
      ])
      if (cancelled) return
      const logEntries = logRes.data ?? []
      const msgEntries = msgRes.data ?? []
      setPendingLog(logEntries.length)
      setUnreadMessages(msgEntries.length)
      setUrgentCount(logEntries.filter((e) => e.urgent).length)
      const oldest = [...logEntries, ...msgEntries].sort((a, b) => new Date(a.created_at) - new Date(b.created_at))[0]
      setSlaDeadline(computeSlaDeadline(oldest?.created_at))
      setLoading(false)
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const id = setInterval(() => forceTick((n) => n + 1), 30000)
    return () => clearInterval(id)
  }, [])

  const sla = formatSlaCountdown(slaDeadline)
  const needsAttention = pendingLog > 0 || unreadMessages > 0

  return (
    <div className="mx-auto max-w-3xl px-8 py-8">
      <h1 className="mb-1 text-2xl font-semibold text-teal">Good afternoon, Sandra 👋</h1>
      <p className="mb-6 text-sm text-teal">Here's your family queue, sorted by what needs you most.</p>

      <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-teal">Your families</div>

      {!isSupabaseConfigured && (
        <div className="mb-4 rounded-card-sm border border-amber bg-amber-tint p-3 text-xs text-teal">
          Supabase isn't connected — showing local demo data. See the README to connect a real database.
        </div>
      )}

      <button
        onClick={() => onOpenFamily('johnes')}
        className="mb-3 flex w-full items-center gap-4 rounded-card border border-hairline bg-white p-5 text-left shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-md"
      >
        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-teal text-lg font-semibold text-white">
          JJ
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold text-teal">Johnes Family</h3>
            {urgentCount > 0 && !loading && (
              <span className="rounded-full bg-verdict-er px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                Urgent
              </span>
            )}
            {urgentCount === 0 && needsAttention && !loading && (
              <span className="rounded-full bg-amber-tint px-2 py-0.5 text-[10px] font-semibold text-teal">
                Needs attention
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-teal">Joanna J. · caring for her mother</p>
          <div className="mt-2 flex gap-4 text-xs text-teal">
            <span>📋 {loading ? '…' : pendingLog} unacknowledged</span>
            <span>💬 {loading ? '…' : unreadMessages} unread</span>
          </div>
        </div>
        {sla && (
          <span
            className={`flex-shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold ${
              sla.overdue ? 'bg-verdict-er-tint text-verdict-er' : 'bg-amber-tint text-teal'
            }`}
          >
            ⏱ {sla.label}
          </span>
        )}
      </button>

      <div className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wide text-teal">
        Rest of your roster · preview
      </div>
      {mockFamilies.map((f) => (
        <div
          key={f.id}
          className="mb-2.5 flex items-center gap-4 rounded-card border border-hairline bg-white/60 p-4 opacity-70"
        >
          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-teal-mid text-sm font-semibold text-white">
            {f.initials}
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-teal">{f.name}</h4>
            <p className="text-xs text-teal">{f.recipient}</p>
          </div>
          <div className="flex gap-3 text-xs text-teal">
            <span>📋 {f.pendingLog}</span>
            <span>💬 {f.unreadMessages}</span>
          </div>
          <span className="text-[11px] text-teal">{f.lastActivity}</span>
        </div>
      ))}
    </div>
  )
}
