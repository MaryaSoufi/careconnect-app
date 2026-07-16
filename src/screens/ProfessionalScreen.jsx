import TopNav from '../components/TopNav'
import { useToast } from '../context/ToastContext'
import { SparkleDoodle } from '../components/Doodles'

const STATS = [
  { num: '8', label: 'Years experience', accent: 'text-sage-dark' },
  { num: '<2h', label: 'Avg. reply time', accent: 'text-terracotta' },
  { num: '4.9★', label: 'Rating', accent: 'text-mustard' },
]

const HISTORY = [
  {
    icon: '💬',
    iconBg: 'bg-sage',
    title: "Sandra replied to your ankle question",
    sub: 'Yesterday · "Monitor for 24h. If it spreads, call me."',
  },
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

export default function ProfessionalScreen({ onNavigate }) {
  const { showToast } = useToast()

  const handleContact = () => {
    onNavigate('triage')
    showToast('Connected to Nurse Sandra 💬')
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

          <button
            onClick={handleContact}
            className="flex w-full items-center justify-center gap-2 rounded-card bg-sage-dark py-4 text-[15px] font-bold text-white transition-colors hover:bg-sage-mid"
          >
            💬 Send a message to Sandra
          </button>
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
