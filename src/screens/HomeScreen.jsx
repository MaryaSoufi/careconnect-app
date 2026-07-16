import { useState } from 'react'
import TopNav from '../components/TopNav'
import { useToast } from '../context/ToastContext'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'
import { HugDoodle, SparkleDoodle, WaveUnderline } from '../components/Doodles'

const QUICK_ACTIONS = [
  { icon: '🩺', title: 'Check a symptom', sub: 'Get guided in seconds', target: 'triage', bg: 'bg-coral-light', tilt: '-rotate-1' },
  { icon: '📋', title: 'Add to care log', sub: "Record today's update", target: 'log', bg: 'bg-mustard-light', tilt: 'rotate-1' },
  { icon: '👨‍👩‍👧', title: 'Family update', sub: 'Share with siblings', target: 'family', bg: 'bg-sky-light', tilt: 'rotate-1' },
  { icon: '💬', title: 'Message nurse', sub: 'Replies within 2 hrs', target: 'pro', bg: 'bg-plum-light', tilt: '-rotate-1' },
]

const MOODS = [
  { key: 'good', label: '😊', word: 'Good', bg: 'bg-sage-light', ring: 'border-sage-dark' },
  { key: 'okay', label: '😐', word: 'Okay', bg: 'bg-mustard-light', ring: 'border-mustard' },
  { key: 'not_well', label: '😟', word: 'Not well', bg: 'bg-coral-light', ring: 'border-coral' },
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
      title: `Mood check-in: ${mood.word}`,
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
        <div className="relative mx-5 my-3 overflow-hidden rounded-card bg-gradient-to-br from-sage-dark to-sage-mid p-5 pr-28 text-white">
          <HugDoodle className="pointer-events-none absolute -bottom-2 -right-3 h-32 w-32 rotate-3" />
          <div className="mb-1 font-hand text-lg leading-none opacity-90">Today's status</div>
          <h2 className="mb-2.5 font-display text-xl font-semibold leading-snug">Your mum's care is up to date</h2>
          <button
            onClick={() => onNavigate('log')}
            className="rounded-full bg-white px-5 py-2.5 text-[13px] font-bold text-sage-dark transition-transform hover:scale-[1.03]"
          >
            View care log →
          </button>
        </div>

        <div className="mb-5 px-5">
          <div className="mb-2.5 flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-wide text-ink-light">
            Quick actions
          </div>
          <div className="grid grid-cols-2 gap-3">
            {QUICK_ACTIONS.map((qc) => (
              <div
                key={qc.title}
                onClick={() => onNavigate(qc.target)}
                className={`${qc.bg} ${qc.tilt} cursor-pointer rounded-card border border-white/60 p-4 shadow-card transition-all hover:-translate-y-0.5 hover:rotate-0 hover:shadow-card-md`}
              >
                <div className="mb-2 text-[28px]">{qc.icon}</div>
                <div className="font-display text-[13px] font-semibold text-ink">{qc.title}</div>
                <div className="mt-0.5 text-[11px] text-ink-mid">{qc.sub}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-5 px-5">
          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wide text-ink-light">
            Your assigned professional
          </div>
          <div className="flex items-center gap-3.5 rounded-card border border-hairline bg-white p-4 shadow-card">
            <div className="relative flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#B5D5C5] to-sage-dark font-display text-lg font-semibold text-white">
              SR
              <div className="absolute bottom-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-ink">Nurse Sandra R.</h4>
              <p className="mt-0.5 text-xs text-ink-light">Registered Nurse · 8 yrs exp.</p>
              <span className="mt-1 inline-block -rotate-2 rounded-full bg-sage px-2 py-0.5 text-[10px] font-semibold text-sage-dark">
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
          <div className="relative mb-2.5 inline-block">
            <span className="font-hand text-xl text-ink">How is your mum feeling today?</span>
            <WaveUnderline className="absolute -bottom-1.5 left-0 h-2 w-full" color="#D9A441" />
          </div>
          <div className="rounded-card border border-hairline bg-white p-[18px] shadow-card">
            <div className="mb-3 flex gap-2">
              {MOODS.map((mood) => (
                <button
                  key={mood.key}
                  disabled={saving}
                  onClick={() => handleMood(mood)}
                  className={`flex flex-1 flex-col items-center gap-1 rounded-card-sm border-2 py-2.5 transition-all disabled:opacity-60 ${
                    selectedMood === mood.key ? `${mood.ring} ${mood.bg}` : 'border-transparent bg-peach hover:border-hairline'
                  }`}
                >
                  <span className="text-2xl">{mood.label}</span>
                  <span className="text-[11px] font-medium text-ink-mid">{mood.word}</span>
                </button>
              ))}
            </div>
            <p className="flex items-center gap-1 text-xs text-ink-light">
              <SparkleDoodle className="h-3.5 w-3.5" color="#8A8A8A" />
              This gets added to the care log automatically.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
