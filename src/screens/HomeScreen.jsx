import { useState } from 'react'
import TopNav from '../components/TopNav'
import PresenceRing from '../components/PresenceRing'
import MedicationStrip from '../components/MedicationStrip'
import { useToast } from '../context/ToastContext'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'
import { HugDoodle } from '../components/Doodles'
import { initialReminders } from '../lib/medicationReminders'

const TAPS = [
  { icon: '📋', label: 'Care Log', target: 'log' },
  { icon: '👨‍👩‍👧', label: 'Family', target: 'family' },
  { icon: '👩‍⚕️', label: 'My Nurse', target: 'pro' },
]

const MOODS = [
  { key: 'good', label: '😊', word: 'Good' },
  { key: 'okay', label: '😐', word: 'Okay' },
  { key: 'not_well', label: '😟', word: 'Not well' },
]

const TODAY_LABEL = new Date().toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })

export default function HomeScreen({ onNavigate }) {
  const { showToast } = useToast()
  const [selectedMood, setSelectedMood] = useState(null)
  const [saving, setSaving] = useState(false)
  const [reminders, setReminders] = useState(initialReminders)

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
      <TopNav eyebrow={`Good morning · ${TODAY_LABEL}`} title="Joanna 👋" showAvatar />
      <div className="screen-content flex-1 overflow-y-auto pb-[100px]">
        <MedicationStrip reminders={reminders} onChange={setReminders} />

        <div className="mx-5 mb-5">
          <button
            onClick={() => onNavigate('triage')}
            className="flex min-h-[168px] w-full flex-col items-center justify-center gap-2 rounded-card bg-gradient-to-br from-[#3A5F5F] via-teal to-[#1F3838] px-5 py-6 text-white shadow-card-md transition-transform active:scale-[0.98]"
          >
            <HugDoodle className="mb-1 h-14 w-14" />
            <span className="text-xl font-semibold">What's wrong?</span>
            <span className="text-xs opacity-75">tap to start · one question at a time</span>
          </button>
        </div>

        <div className="mx-5 mb-5 flex justify-around">
          {TAPS.map((tap) => (
            <button
              key={tap.target}
              onClick={() => onNavigate(tap.target)}
              className="flex min-h-touch flex-col items-center gap-1 px-3"
            >
              <span className="text-xl">{tap.icon}</span>
              <span className="text-[11px] font-medium text-teal">{tap.label}</span>
            </button>
          ))}
        </div>

        <div className="mb-5 px-5">
          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wide text-teal">
            Your assigned professional
          </div>
          <div className="flex items-center gap-3.5 rounded-card border border-hairline bg-white p-4 shadow-card">
            <PresenceRing active size={52}>
              <div className="flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-full bg-teal text-lg font-semibold text-white">
                SR
              </div>
            </PresenceRing>
            <div>
              <h4 className="text-sm font-semibold text-teal">Nurse Sandra R.</h4>
              <p className="mt-0.5 text-xs text-teal">Registered Nurse · 8 yrs exp.</p>
              <span className="mt-1 inline-block rounded-full bg-sage-tint px-2 py-0.5 text-[10px] font-semibold text-teal">
                ● Online now
              </span>
            </div>
            <button
              onClick={() => onNavigate('pro')}
              className="ml-auto min-h-touch flex-shrink-0 rounded-card-sm bg-teal px-4 text-xs font-semibold text-white transition-colors hover:bg-teal/90"
            >
              Message
            </button>
          </div>
        </div>

        <div className="mb-5 px-5">
          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wide text-teal">
            How is your mum feeling today?
          </div>
          <div className="rounded-card border border-hairline bg-white p-[18px] shadow-card">
            <div className="mb-3 flex gap-2">
              {MOODS.map((mood) => (
                <button
                  key={mood.key}
                  disabled={saving}
                  onClick={() => handleMood(mood)}
                  className={`flex min-h-touch flex-1 flex-col items-center justify-center gap-1 rounded-card-sm border-2 py-2.5 transition-all disabled:opacity-60 ${
                    selectedMood === mood.key ? 'border-teal bg-sage-tint' : 'border-transparent bg-offwhite hover:border-hairline'
                  }`}
                >
                  <span className="text-2xl">{mood.label}</span>
                  <span className="text-[11px] font-medium text-teal">{mood.word}</span>
                </button>
              ))}
            </div>
            <p className="text-xs text-teal">This gets added to the care log automatically.</p>
          </div>
        </div>
      </div>
    </>
  )
}
