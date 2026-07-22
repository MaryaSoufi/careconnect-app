import { useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'
import { demoCareLog, demoTriageSessions } from '../lib/demoData'
import { careProfile } from '../lib/careProfile'

const VERDICT_LABEL = { monitor: 'Monitor at home', call_nurse: 'Call your nurse', er: 'Go to the ER' }

function formatDate(iso) {
  return new Date(iso).toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' })
}

export default function ExportSummaryModal({ open, onClose }) {
  const [careLog, setCareLog] = useState([])
  const [triageSessions, setTriageSessions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!open) return
    setLoading(true)
    async function load() {
      if (!isSupabaseConfigured) {
        setCareLog(demoCareLog)
        setTriageSessions(demoTriageSessions)
        setLoading(false)
        return
      }
      const fourteenDaysAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString()
      const ninetyDaysAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString()
      const [logRes, triageRes] = await Promise.all([
        supabase.from('care_log_entries').select('*').gte('created_at', fourteenDaysAgo).order('created_at', { ascending: false }),
        supabase.from('triage_sessions').select('*').gte('created_at', ninetyDaysAgo).order('created_at', { ascending: false }),
      ])
      setCareLog(logRes.data ?? [])
      setTriageSessions(triageRes.data ?? [])
      setLoading(false)
    }
    load()
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[300] flex items-end justify-center bg-teal/40 backdrop-blur-sm sm:items-center">
      <div className="no-print flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-t-[28px] bg-offwhite shadow-phone sm:rounded-[24px]">
        <div className="flex flex-shrink-0 items-center justify-between border-b border-hairline px-5 py-3">
          <span className="text-sm font-semibold text-teal">Export for ER or doctor visit</span>
          <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full text-teal hover:bg-sage-tint">
            ✕
          </button>
        </div>

        <div className="print-area overflow-y-auto">
          <div className="bg-teal px-6 py-5 text-white">
            <div className="text-base font-semibold">carecircle</div>
            <div className="mt-0.5 text-[11px] tracking-wide opacity-75">Care summary · generated {formatDate(new Date().toISOString())}</div>
          </div>

          <div className="px-6 py-4">
            <Section title="Patient identifiers">
              <p className="text-[13px] text-teal">{careProfile.recipientLabel}</p>
              <p className="text-[11px] text-teal">{careProfile.dateOfBirth}</p>
            </Section>
            <Section title="Allergies">
              <p className="text-[13px] text-teal">{careProfile.allergies.join(', ') || 'None on file'}</p>
            </Section>
            <Section title="Current medications">
              <p className="text-[13px] text-teal">{careProfile.medications.join(', ')}</p>
            </Section>
            <Section title="Chronic conditions on file">
              <p className="text-[13px] text-teal">{careProfile.conditions.join(', ')}</p>
            </Section>
            <Section title="Recent triage history (90 days)">
              {loading && <p className="text-xs text-teal">Loading…</p>}
              {!loading && triageSessions.length === 0 && <p className="text-xs text-teal">None recorded.</p>}
              {triageSessions.map((s) => (
                <p key={s.id} className="text-[13px] text-teal">
                  {formatDate(s.created_at)} — {s.symptom_label}:{' '}
                  <span className="font-medium">{VERDICT_LABEL[s.verdict] ?? s.verdict}</span>
                </p>
              ))}
            </Section>
            <Section title="Recent care log (14 days)" last>
              {loading && <p className="text-xs text-teal">Loading…</p>}
              {!loading && careLog.length === 0 && <p className="text-xs text-teal">None recorded.</p>}
              {careLog.map((e) => (
                <p key={e.id} className="text-[13px] text-teal">
                  {formatDate(e.created_at)} — {e.title}
                  {e.urgent ? ' (flagged urgent)' : ''}
                </p>
              ))}
            </Section>
          </div>

          <div className="bg-sage-tint px-6 py-3 text-[11px] italic text-teal">
            Compiled by a family caregiver via CareCircle — not a clinical document. Verify all details with the
            patient's regular care team.
          </div>
        </div>

        <div className="no-print flex flex-shrink-0 gap-2 border-t border-hairline p-4">
          <button
            onClick={onClose}
            className="min-h-touch flex-1 rounded-card-sm border border-hairline text-sm font-semibold text-teal"
          >
            Close
          </button>
          <button
            onClick={() => window.print()}
            className="min-h-touch flex-1 rounded-card-sm bg-teal text-sm font-semibold text-white"
          >
            Print / Share
          </button>
        </div>
      </div>
    </div>
  )
}

function Section({ title, children, last = false }) {
  return (
    <div className={`py-2.5 ${last ? '' : 'border-b border-dashed border-hairline'}`}>
      <div className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-teal">{title}</div>
      {children}
    </div>
  )
}
