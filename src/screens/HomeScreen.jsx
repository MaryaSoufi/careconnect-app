import { useState } from 'react'
import TopNav from '../components/TopNav'
import { useToast } from '../context/ToastContext'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'

const QUICK_ACTIONS = [
  { icon: '🩺', title: 'Check a symptom', sub: 'Get guided in seconds', target: 'triage' },
  { icon: '📋', title: 'Add to care log', sub: "Record today's update", target: 'log' },
  { icon: '👨‍👩‍👧', title: 'Family update', sub: 'Share with siblings', target: 'family' },
  { icon: '💬', title: 'Message nurse', sub: 'Replies within 2 hrs', target: 'pro' },
]

const MOODS = [
  { key: 'good', label: '😊 Good' },
  { key: 'okay', label: '😐 Okay' },
  { key: 'not_well', label: '😟 Not well' },
]

export default function HomeScreen({ onNavigate }) {
  const { showToast } = useToast()
  const [selectedMood, setSelectedMood] = useState(null)
  const [saving, setSaving] = useState(false)

  const handleMood = async (mood) => {
    setSelectedMood(mood.key)
    if (!isSupabaseConfigured) {
      showToast('Mood saved locally (connect Supabase to persist it)')
      return
    }
    setSaving(true)
    const { error } = await supabase.from('care_log_entries').insert({
      title: `Mood check-in: ${mood.label.replace(/^\S+\s/, '')}`,
      mood: mood.key,
      status: 'pending',
    })
    setSaving(false)
    showToast(error ? 'Could not save mood — try again' : 'Mood saved to care log ✓')
  }

  return (
    <>
      <TopNav eyebrow="Good morning," title="Joanna 👋" showAvatar />
      <div className="screen-content flex-1 overflow-y-auto pb-[100px]">
        <div className="relative mx-5 my-3 overflow-hidden rounded-card bg-gradient-to-br from-sage-dark to-sage-mid p-5 text-white">
          <div className="pointer-events-none absolute -bottom-1 right-4 text-6xl opacity-20">🌿</div>
          <div className="mb-1 text-xs opacity-80">Today's status</div>
          <h2 className="mb-2.5 text-xl font-bold leading-snug">Your mum's care is up to date</h2>
          <button
            onClick={() => onNavigate('log')}
            className="rounded-full bg-white px-5 py-2.5 text-[13px] font-bold text-sage-dark transition-transform hover:scale-[1.03]"
          >
            View care log →
          </button>
        </div>

        <div className="mb-5 px-5">
          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wide text-ink-light">Quick actions</div>
          <div className="grid grid-cols-2 gap-3">
            {QUICK_ACTIONS.map((qc) => (
              <div
                key={qc.title}
                onClick={() => onNavigate(qc.target)}
                className="cursor-pointer rounded-card border border-hairline bg-white p-4 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-md"
              >
                <div className="mb-2 text-[28px]">{qc.icon}</div>
                <div className="text-[13px] font-semibold text-ink">{qc.title}</div>
                <div className="mt-0.5 text-[11px] text-ink-light">{qc.sub}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-5 px-5">
          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wide text-ink-light">
            Your assigned professional
          </div>
          <div className="flex items-center gap-3.5 rounded-card border border-hairline bg-white p-4 shadow-card">
            <div className="relative flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B5D5C5] to-sage-dark text-xl font-bold text-white">
              SR
              <div className="absolute bottom-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-ink">Nurse Sandra R.</h4>
              <p className="mt-0.5 text-xs text-ink-light">Registered Nurse · 8 yrs exp.</p>
              <span className="mt-1 inline-block rounded-full bg-sage px-2 py-0.5 text-[10px] font-semibold text-sage-dark">
                ● Online now
              </span>
            </div>
            <button
              onClick={() => onNavigate('triage')}
              className="ml-auto flex-shrink-0 rounded-card-sm bg-sage-dark px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-sage-mid"
            >
              Message
            </button>
          </div>
        </div>

        <div className="mb-5 px-5">
          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wide text-ink-light">
            How is your mum feeling today?
          </div>
          <div className="rounded-card border border-hairline bg-white p-[18px] shadow-card">
            <div className="mb-2 flex gap-1.5">
              {MOODS.map((mood) => (
                <button
                  key={mood.key}
                  disabled={saving}
                  onClick={() => handleMood(mood)}
                  className={`rounded-full border-[1.5px] bg-peach px-3 py-1.5 text-[13px] transition-all disabled:opacity-60 ${
                    selectedMood === mood.key ? 'border-sage-dark bg-sage' : 'border-transparent hover:border-sage-dark hover:bg-sage'
                  }`}
                >
                  {mood.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-ink-light">This gets added to the care log automatically.</p>
          </div>
        </div>
      </div>
    </>
  )
}
