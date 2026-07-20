import { useEffect, useRef, useState } from 'react'
import TopNav from '../components/TopNav'
import { useToast } from '../context/ToastContext'
import { SparkleDoodle } from '../components/Doodles'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'
import { demoMessages } from '../lib/demoData'

const STATS = [
  { num: '8', label: 'Years experience', accent: 'text-sage-dark' },
  { num: '<2h', label: 'Avg. reply time', accent: 'text-terracotta' },
  { num: '4.9★', label: 'Rating', accent: 'text-mustard' },
]

const HISTORY = [
  {
    icon: '🩺',
    iconBg: 'bg-coral-light',
    title: 'Sandra reviewed the triage report',
    sub: '3 days ago · Confirmed: monitor at home',
  },
  {
    icon: '📄',
    iconBg: 'bg-amber-light',
    title: 'Sandra acknowledged weekly summary',
    sub: 'Last week · "Great job, Joanna. Keep it up!"',
  },
]

function formatMessageTime(iso) {
  const date = new Date(iso)
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

export default function ProfessionalScreen() {
  const { showToast } = useToast()
  const [thread, setThread] = useState([])
  const [loading, setLoading] = useState(true)
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const threadRef = useRef(null)

  const loadThread = async () => {
    if (!isSupabaseConfigured) {
      setThread([...demoMessages])
      setLoading(false)
      return
    }
    const { data, error } = await supabase.from('messages').select('*').order('created_at', { ascending: true })
    if (!error) setThread(data)
    setLoading(false)
  }

  useEffect(() => {
    loadThread()
  }, [])

  useEffect(() => {
    if (threadRef.current) threadRef.current.scrollTop = threadRef.current.scrollHeight
  }, [thread])

  const handleSend = async () => {
    const text = input.trim()
    if (!text) return
    if (!isSupabaseConfigured) {
      setThread((prev) => [
        ...prev,
        { id: `local-${Date.now()}`, created_at: new Date().toISOString(), sender_role: 'caregiver', body: text },
      ])
      setInput('')
      showToast('Sent locally (connect Supabase to persist this)')
      return
    }
    setSending(true)
    const { data, error } = await supabase
      .from('messages')
      .insert({ sender_role: 'caregiver', body: text })
      .select()
      .single()
    setSending(false)
    if (error) {
      showToast('Could not send — try again')
      return
    }
    setThread((prev) => [...prev, data])
    setInput('')
    showToast('Message sent to Nurse Sandra ✓')
  }

  return (
    <>
      <TopNav eyebrow="Your professional" title="Nurse Sandra 👩‍⚕️" />
      <div className="screen-content flex-1 overflow-y-auto pb-[100px]">
        <div className="relative mx-5 mt-1 flex items-start gap-4 overflow-hidden rounded-card bg-gradient-to-br from-sky to-plum p-5 text-white">
          <SparkleDoodle className="pointer-events-none absolute right-4 top-4 h-6 w-6" color="#FFFFFF" />
          <div className="relative flex h-[72px] w-[72px] flex-shrink-0 items-center justify-center rounded-full border-[3px] border-white/40 bg-white/20 font-display text-[26px] font-semibold">
            SR
            <div className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold">Sandra R.</h2>
            <div className="mt-0.5 text-[13px] opacity-90">Registered Nurse · Geriatrics</div>
            <div className="mt-1.5 inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold">
              ✓ Identity verified
            </div>
          </div>
        </div>

        <div className="mx-5 mt-3.5 grid grid-cols-3 gap-2.5">
          {STATS.map((s) => (
            <div key={s.label} className="rounded-card-sm border border-hairline bg-white p-3.5 text-center shadow-card">
              <div className={`font-display text-xl font-semibold ${s.accent}`}>{s.num}</div>
              <div className="mt-0.5 text-[10px] text-ink-light">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 px-5">
          <div className="mb-3 rounded-card border border-hairline bg-white p-[18px] shadow-card">
            <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-light">About Sandra</div>
            <p className="text-[13px] leading-relaxed text-ink-mid">
              Specializes in elderly home care and post-discharge support. Has been following your mum's care for 3
              months. Fluent in German and English.
            </p>
          </div>

          <div className="rounded-card border border-hairline bg-white shadow-card">
            <div className="border-b border-hairline px-[18px] py-3 text-[11px] font-semibold uppercase tracking-wide text-ink-light">
              Messages
            </div>

            {!isSupabaseConfigured && (
              <p className="px-[18px] pt-3 text-xs text-ink-light">
                Showing local demo data — connect Supabase to send and receive real messages (see the README).
              </p>
            )}
            {loading && <p className="px-[18px] py-3 text-xs text-ink-light">Loading conversation…</p>}

            {!loading && (
              <div ref={threadRef} className="flex max-h-64 flex-col gap-2 overflow-y-auto px-[18px] py-3">
                {thread.length === 0 && <p className="text-xs text-ink-light">No messages yet — say hello below.</p>}
                {thread.map((m) => (
                  <div
                    key={m.id}
                    className={`flex flex-col ${m.sender_role === 'nurse' ? 'items-start' : 'items-end'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-relaxed ${
                        m.sender_role === 'nurse'
                          ? 'rounded-bl-sm bg-sage text-sage-dark'
                          : 'rounded-br-sm bg-sage-dark text-white'
                      }`}
                    >
                      {m.body}
                    </div>
                    <span className="mt-0.5 px-1 text-[10px] text-ink-light">
                      {m.sender_role === 'nurse' ? 'Sandra' : 'You'} · {formatMessageTime(m.created_at)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2 border-t border-hairline p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Message Sandra..."
                className="flex-1 rounded-full border-none bg-peach px-4 py-2.5 text-[13px] text-ink outline-none placeholder:text-ink-light"
              />
              <button
                onClick={handleSend}
                disabled={sending}
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-sage-dark text-base text-white transition-colors hover:bg-sage-mid disabled:opacity-60"
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 px-5">
          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wide text-ink-light">
            Recent activity with Sandra
          </div>
          {HISTORY.map((item) => (
            <div key={item.title} className="mb-2 flex items-start gap-3 rounded-card-sm border border-hairline bg-white p-3.5 shadow-card">
              <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-base ${item.iconBg}`}>
                {item.icon}
              </div>
              <div>
                <h5 className="text-[13px] font-semibold text-ink">{item.title}</h5>
                <p className="mt-0.5 text-[11px] text-ink-light">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
